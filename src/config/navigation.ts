import type { NavItem } from "@/types";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SHOP_LINKS: NavItem[] = [
  { label: "Men's Collection", href: "/men" },
  { label: "Women's Collection", href: "/women" },
  { label: "Search All Products", href: "/search" },
  { label: "New Arrivals", href: "/#new-arrivals" },
  { label: "Featured Picks", href: "/#featured-products" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
