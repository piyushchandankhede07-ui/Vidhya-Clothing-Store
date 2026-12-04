const DEFAULT_SITE_URL = "http://localhost:3000";
const DEFAULT_STORE_NAME = "Vidhya Clothing Store";

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const candidate = rawUrl?.trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }

  try {
    return new URL(candidate).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const env = {
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  storeName: process.env.NEXT_PUBLIC_STORE_NAME?.trim() || DEFAULT_STORE_NAME,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
  storeAddress: process.env.NEXT_PUBLIC_STORE_ADDRESS?.trim() || "",
} as const;
