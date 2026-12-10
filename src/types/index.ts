export type {
  CollectionHighlight,
  Gender,
  Product,
  ProductColor,
  ProductImage,
} from "./product";

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SiteContactConfig {
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  positioning: string;
  description: string;
  url: string;
  locale: string;
  keywords: string[];
  contact: SiteContactConfig;
}
