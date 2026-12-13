import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionCatalog } from "@/components/products";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { getProductsByGender } from "@/data/products";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Men's Collection",
  description:
    "Shop affordable everyday men's clothing at Vidhya Clothing Store — cotton shirts, combed piqué polos, stretch chinos, relaxed kurtas, and layering essentials in INR.",
  path: "/men",
});

export default function MenCollectionPage() {
  const menProducts = getProductsByGender("men");

  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-12 md:py-16">
        <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="gold" className="mb-3">
              Men&apos;s Everyday Edit
            </Badge>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
              Men&apos;s Collection
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ivory-secondary sm:text-base">
              Comfortable daily staples built for work, travel, and relaxed
              weekends — breathable cotton shirts, piqué polos, tailored chinos,
              and straight kurtas.
            </p>
          </div>

          <ButtonLink href="/women" variant="outline" size="sm">
            Explore Women&apos;s Collection &rarr;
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
            <CollectionCatalog products={menProducts} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
