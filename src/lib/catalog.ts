import type { Gender, Product } from "@/types";

export type PriceRangeId = "all" | "under-800" | "800-1199" | "1200-plus";
export type SortOptionId = "newest" | "price-asc" | "price-desc";
export type GenderFilterId = "all" | Gender;

export interface PriceRangeOption {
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

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilterState
): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();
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

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.category,
        product.description,
        product.gender,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (filters.sortBy === "price-desc") {
      return b.price - a.price;
    }
    const newA = a.isNewArrival ? 1 : 0;
    const newB = b.isNewArrival ? 1 : 0;
    if (newB !== newA) {
      return newB - newA;
    }
    return b.releaseOrder - a.releaseOrder;
  });
}
