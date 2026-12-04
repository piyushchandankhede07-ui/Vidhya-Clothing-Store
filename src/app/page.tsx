import type { Metadata } from "next";
import {
  AboutPreviewSection,
  FeaturedCollectionsSection,
  HeroSection,
  NewsletterSection,
  ProductShowcaseSection,
  PromoBanner,
} from "@/components/home";
import { SITE_CONFIG } from "@/config/site";
import { getFeaturedProducts, getNewArrivals } from "@/data/products";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  description: SITE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  const newArrivals = getNewArrivals().slice(0, 6);
  const featuredProducts = getFeaturedProducts().slice(0, 6);

  return (
    <>
      <HeroSection />

      <FeaturedCollectionsSection />

      <ProductShowcaseSection
        id="new-arrivals"
        eyebrow="Just Landed"
        title="New Arrivals"
        description="Fresh everyday styles across men's and women's essentials, crafted in comfortable fabrics and honest INR pricing."
        products={newArrivals}
        actionHref="/women"
        actionLabel="Browse Women's"
      />

      <PromoBanner />

      <ProductShowcaseSection
        id="featured-products"
        eyebrow="Customer Favorites"
        title="Featured Products"
        description="Versatile daily staples chosen for easy layering, breathable comfort, and enduring value."
        products={featuredProducts}
        actionHref="/men"
        actionLabel="Browse Men's"
        variant="alt"
      />

      <AboutPreviewSection />

      <NewsletterSection />
    </>
  );
}
