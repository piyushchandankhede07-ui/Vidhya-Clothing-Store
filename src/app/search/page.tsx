import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionCatalog } from "@/components/products";
import { Badge, Container } from "@/components/ui";
import { PRODUCTS } from "@/data/products";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Search & Browse All Products",
  description:
    "Search, filter, and sort across Vidhya Clothing Store's men's and women's everyday fashion collections.",
  path: "/search",
});

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q : "";

  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-12 md:py-16">
        <Container className="max-w-3xl">
          <Badge variant="gold" className="mb-3">
            Catalog Discovery
          </Badge>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            Search &amp; Filter All Products
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ivory-secondary sm:text-base">
            Explore everyday fashion across both men&apos;s and women&apos;s
            collections by product name, category, price range, and size.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-2xl bg-surface" />
            }
          >
            <CollectionCatalog
              products={PRODUCTS}
              showGenderFilter
              showSearchInput
              initialQuery={initialQuery}
            />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
