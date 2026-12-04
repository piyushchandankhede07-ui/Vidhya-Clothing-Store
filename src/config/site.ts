import { env } from "@/config/env";
import type { SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: env.storeName,
  shortName: "Vidhya",
  tagline: "Clothing Store",
  positioning: "Affordable Everyday Fashion",
  description:
    "Vidhya Clothing Store brings affordable everyday fashion for men and women — thoughtfully crafted shirts, kurtis, dresses, trousers, and daily essentials in INR.",
  url: env.siteUrl,
  locale: "en_IN",
  keywords: [
    "Vidhya Clothing Store",
    "affordable everyday fashion",
    "men clothing India",
    "women clothing India",
    "everyday shirts and kurtis",
    "casual fashion store",
  ],
  contact: {
    email: env.contactEmail,
    phone: env.contactPhone,
    whatsappNumber: env.whatsappNumber,
    address: env.storeAddress,
  },
};
