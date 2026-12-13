import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionCatalog } from "@/components/products";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { getProductsByGender } from "@/data/products";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Women's Collection",
  description:
    "Shop affordable everyday women's clothing at Vidhya Clothing Store — breathable cotton kurtis, tiered midi dresses, poplin tops, wide-leg trousers, and knitwear in INR.",
  path: "/women",
});

export default function WomenCollectionPage() {
  const womenProducts = getProductsByGender("women");

  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-12 md:py-16">
        <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="gold" className="mb-3">
              Women&apos;s Everyday Edit
            </Badge>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
              Women&apos;s Collection
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory-secondary sm:text-base">
              Easygoing silhouettes designed for everyday comfort — airy cotton
              kurtis, fluid dresses, crisp workwear tops, and versatile layers.
            </p>
          </div>

          <ButtonLink href="/men" variant="outline" size="sm">
            Explore Men&apos;s Collection &rarr;
          </ButtonLink>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-2xl bg-surface" />
            }
          >
            <CollectionCatalog products={womenProducts} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
