import type { CollectionHighlight } from "@/types";

export const FEATURED_COLLECTIONS: CollectionHighlight[] = [
  {
    id: "men-collection",
    title: "Men's Collection",
    subtitle: "Smart Casuals & Daily Staples",
    description:
      "Breathable cotton shirts, combed piqué polos, relaxed kurtas, and stretch chinos priced for everyday rotation.",
    href: "/men",
    ctaLabel: "Shop Men's Collection",
    image: "/images/products/men-cotton-shirt.jpg",
    imageAlt: "Men's everyday shirts, polos, and chinos curated by Vidhya Clothing Store",
    gender: "men",
  },
  {
    id: "women-collection",
    title: "Women's Collection",
    subtitle: "Effortless Daily Silhouettes",
    description:
      "Soft cotton kurtis, fluid midi dresses, crisp poplin tops, and wide-leg trousers crafted for comfort and value.",
    href: "/women",
    ctaLabel: "Shop Women's Collection",
    image: "/images/products/women-cotton-kurti.jpg",
    imageAlt: "Women's everyday kurtis, dresses, and tops curated by Vidhya Clothing Store",
    gender: "women",
  },
];
