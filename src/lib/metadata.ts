import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

interface CreateMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: CreateMetadataOptions = {}): Metadata {
  const resolvedTitle = title ?? `${SITE_CONFIG.name} | ${SITE_CONFIG.positioning}`;
  const openGraphTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} | ${SITE_CONFIG.positioning}`;
  const resolvedDescription = description ?? SITE_CONFIG.description;
  const canonicalUrl = new URL(path, SITE_CONFIG.url).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      title: openGraphTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      locale: SITE_CONFIG.locale,
    },
    twitter: {
      card: "summary",
      title: openGraphTitle,
      description: resolvedDescription,
    },
  };
}
