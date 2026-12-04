export type Gender = "men" | "women";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  gender: Gender;
  image: string;
  description: string;
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface CollectionHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  gender: Gender;
}
