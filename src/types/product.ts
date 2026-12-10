export type Gender = "men" | "women";

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  gender: Gender;
  image: string;
  images: ProductImage[];
  description: string;
  sizes: string[];
  colors: ProductColor[];
  fabric: string;
  fit: string;
  care: string;
  releaseOrder: number;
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
