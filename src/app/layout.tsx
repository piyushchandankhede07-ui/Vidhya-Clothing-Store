import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/layout";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Ethnic & Festive Boutique`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.name }],
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Ethnic & Festive Boutique`,
    description:
      "Handcrafted heritage textiles, festive silhouettes, and bespoke tailoring curated for modern celebrations.",
    url: SITE_CONFIG.url,
    locale: SITE_CONFIG.locale,
  },
  twitter: {
    card: "summary",
    title: `${SITE_CONFIG.name} | Ethnic & Festive Boutique`,
    description:
      "Handcrafted heritage textiles, festive silhouettes, and bespoke tailoring curated for modern celebrations.",
  },
  icons: {
    icon: [
      {
        url: "/icons/brand-mark.svg",
        type: "image/svg+xml",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#141417",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-charcoal text-ivory antialiased">
        <a
          href="#main-content"
          className="fixed left-4 -top-24 z-50 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-charcoal transition-all focus:top-4"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
