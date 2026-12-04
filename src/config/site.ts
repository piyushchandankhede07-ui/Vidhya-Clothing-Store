import { env } from "@/config/env";
import type { ServiceOverview, SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: env.storeName,
  shortName: "Vidhya",
  tagline: "Clothing Store",
  description:
    "Vidhya Clothing Store is an ethnic and festive boutique offering handloom sarees, bridal lehengas, bespoke tailoring, and personal trousseau styling.",
  url: env.siteUrl,
  locale: "en_US",
  keywords: [
    "Vidhya Clothing Store",
    "ethnic wear boutique",
    "festive clothing",
    "bridal lehenga",
    "handloom sarees",
    "bespoke tailoring",
    "trousseau styling",
  ],
  contact: {
    email: env.contactEmail,
    phone: env.contactPhone,
    whatsappNumber: env.whatsappNumber,
  },
};

export const STORE_PILLARS: ServiceOverview[] = [
  {
    id: "collections",
    title: "Festive & Bridal Collections",
    description:
      "Handpicked silk sarees, embroidered lehengas, anarkali suits, and coordinated festive attire sourced from master weavers and ateliers.",
    highlights: ["Ready-to-wear & made-to-order", "Artisanal handloom weaves"],
  },
  {
    id: "tailoring",
    title: "Bespoke Tailoring & Fit",
    description:
      "In-house master tailors craft custom-fitted blouses, structured kurtas, and delicate alterations so every drape moves effortlessly.",
    highlights: ["Personal measurements & trials", "Precision studio finishing"],
  },
  {
    id: "styling",
    title: "Personal Trousseau Styling",
    description:
      "Private in-boutique or virtual consultations to coordinate wedding outfits, family color palettes, dupattas, and finishing touches.",
    highlights: ["1-on-1 private appointments", "In-store & video consultations"],
  },
  {
    id: "craft",
    title: "Custom Dyeing & Embroidery",
    description:
      "Bespoke color matching, zari border additions, and hand-embellished motifs to refresh treasured textiles or personalize ensembles.",
    highlights: ["Zardozi, gota & mirror work", "Custom swatch approval"],
  },
];
