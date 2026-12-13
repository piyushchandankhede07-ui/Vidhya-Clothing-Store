import type { Gender, Product } from "@/types";

export type PriceRangeId = "all" | "under-800" | "800-1199" | "1200-plus";
export type SortOptionId = "newest" | "price-asc" | "price-desc";
export type GenderFilterId = "all" | Gender;

interface PriceRangeOption {
  id: PriceRangeId;
  label: string;
  matches: (price: number) => boolean;
}

export const PRICE_RANGE_OPTIONS: PriceRangeOption[] = [
  { id: "all", label: "All Prices", matches: () => true },
  { id: "under-800", label: "Under \u20B9800", matches: (price) => price < 800 },
  {
    id: "800-1199",
    label: "\u20B9800 \u2013 \u20B91,199",
    matches: (price) => price >= 800 && price <= 1199,
  },
  { id: "1200-plus", label: "\u20B91,200+", matches: (price) => price >= 1200 },
];

export const SORT_OPTIONS: Array<{ id: SortOptionId; label: string }> = [
  { id: "newest", label: "Newest Arrivals" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

export interface CatalogFilterState {
  query: string;
  gender: GenderFilterId;
  category: string;
  priceRange: PriceRangeId;
  size: string;
  sortBy: SortOptionId;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterState = {
  query: "",
  gender: "all",
  category: "All",
  priceRange: "all",
  size: "All",
  sortBy: "newest",
};

export function getAvailableCategories(products: Product[]): string[] {
  const unique = Array.from(new Set(products.map((item) => item.category)));
  return ["All", ...unique];
}

export function getAvailableSizes(products: Product[]): string[] {
  const ordered = ["XS", "S", "M", "L", "XL", "XXL"];
  const present = new Set(products.flatMap((item) => item.sizes));
  const sorted = ordered.filter((size) => present.has(size));
  const extras = Array.from(present).filter((size) => !ordered.includes(size));
  return ["All", ...sorted, ...extras];
}

function matchesGenderToken(gender: Gender, token: string): boolean {
  if (gender.startsWith(token)) {
    return true;
  }
  if (gender === "men" && (token === "mens" || token === "men's")) {
    return true;
  }
  if (gender === "women" && (token === "womens" || token === "women's")) {
    return true;
  }
  return false;
}

export function matchesProductQuery(product: Product, rawQuery: string): boolean {
  const normalizedQuery = rawQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return true;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const searchableFields = [
    product.name,
    product.category,
    product.description,
    product.fabric,
    ...product.colors.map((color) => color.name),
  ]
    .join(" ")
    .toLowerCase();

  return tokens.every(
    (token) =>
      searchableFields.includes(token) ||
      matchesGenderToken(product.gender, token)
  );
}

interface SearchParamReader {
  get(name: string): string | null;
}

export function parseCatalogFilters(
  searchParams: SearchParamReader,
  products: Product[],
  options: { showGenderFilter?: boolean; fallbackQuery?: string } = {}
): CatalogFilterState {
  const { showGenderFilter = false, fallbackQuery = "" } = options;

  const rawQuery = searchParams.get("q");
  const query = rawQuery !== null ? rawQuery : fallbackQuery;

  const rawGender = searchParams.get("gender");
  const gender: GenderFilterId =
    showGenderFilter && (rawGender === "men" || rawGender === "women")
      ? rawGender
      : "all";

  const genderScoped =
    showGenderFilter && gender !== "all"
      ? products.filter((item) => item.gender === gender)
      : products;

  const availableCategories = getAvailableCategories(genderScoped);
  const rawCategory = searchParams.get("category");
  const category =
    rawCategory && availableCategories.includes(rawCategory)
      ? rawCategory
      : DEFAULT_CATALOG_FILTERS.category;

  const rawPrice = searchParams.get("price");
  const priceRange: PriceRangeId = PRICE_RANGE_OPTIONS.some(
    (option) => option.id === rawPrice
  )
    ? (rawPrice as PriceRangeId)
    : DEFAULT_CATALOG_FILTERS.priceRange;

  const availableSizes = getAvailableSizes(genderScoped);
  const rawSize = searchParams.get("size");
  const size =
    rawSize && availableSizes.includes(rawSize)
      ? rawSize
      : DEFAULT_CATALOG_FILTERS.size;

  const rawSort = searchParams.get("sort");
  const sortBy: SortOptionId = SORT_OPTIONS.some(
    (option) => option.id === rawSort
  )
    ? (rawSort as SortOptionId)
    : DEFAULT_CATALOG_FILTERS.sortBy;

  return {
    query,
    gender,
    category,
    priceRange,
    size,
    sortBy,
  };
}

export function buildCatalogSearchParams(
  filters: CatalogFilterState,
  options: { showGenderFilter?: boolean } = {}
): URLSearchParams {
  const params = new URLSearchParams();
  const trimmedQuery = filters.query.trim();

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
  }

  if (options.showGenderFilter && filters.gender !== "all") {
    params.set("gender", filters.gender);
  }

  if (filters.category !== DEFAULT_CATALOG_FILTERS.category) {
    params.set("category", filters.category);
  }

  if (filters.priceRange !== DEFAULT_CATALOG_FILTERS.priceRange) {
    params.set("price", filters.priceRange);
  }

  if (filters.size !== DEFAULT_CATALOG_FILTERS.size) {
    params.set("size", filters.size);
  }

  if (filters.sortBy !== DEFAULT_CATALOG_FILTERS.sortBy) {
    params.set("sort", filters.sortBy);
  }

  return params;
}

function compareByNewest(a: Product, b: Product): number {
  const newA = a.isNewArrival ? 1 : 0;
  const newB = b.isNewArrival ? 1 : 0;
  if (newB !== newA) {
    return newB - newA;
  }
  if (b.releaseOrder !== a.releaseOrder) {
    return b.releaseOrder - a.releaseOrder;
  }
  return a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
}

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilterState
): Product[] {
  const priceMatcher =
    PRICE_RANGE_OPTIONS.find((option) => option.id === filters.priceRange)
      ?.matches ?? (() => true);

  const filtered = products.filter((product) => {
    if (filters.gender !== "all" && product.gender !== filters.gender) {
      return false;
    }

    if (filters.category !== "All" && product.category !== filters.category) {
      return false;
    }

    if (filters.size !== "All" && !product.sizes.includes(filters.size)) {
      return false;
    }

    if (!priceMatcher(product.price)) {
      return false;
    }

    if (!matchesProductQuery(product, filters.query)) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === "price-asc") {
      if (a.price !== b.price) {
        return a.price - b.price;
      }
      return compareByNewest(a, b);
    }

    if (filters.sortBy === "price-desc") {
      if (a.price !== b.price) {
        return b.price - a.price;
      }
      return compareByNewest(a, b);
    }

    return compareByNewest(a, b);
  });
}
