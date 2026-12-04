import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { FEATURED_COLLECTIONS } from "@/data/collections";

export function FeaturedCollectionsSection() {
  return (
    <section
      aria-labelledby="collections-title"
      className="border-y border-ivory/10 bg-charcoal-alt py-16 md:py-20"
    >
      <Container>
        <SectionHeading
          id="collections-title"
          eyebrow="Curated For Every Day"
          title="Shop By Collection"
          description="Explore versatile wardrobe essentials tailored separately for men and women."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_COLLECTIONS.map((collection) => (
            <article
              key={collection.id}
              className="group grid overflow-hidden rounded-2xl border border-ivory/10 bg-surface transition-colors duration-200 hover:border-gold/35 sm:grid-cols-[0.9fr_1.1fr]"
            >
              <Link
                href={collection.href}
                className="relative aspect-[4/3] overflow-hidden bg-charcoal sm:aspect-auto sm:min-h-[260px]"
              >
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-col justify-between gap-5 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                    {collection.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
                    {collection.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-secondary">
                    {collection.description}
                  </p>
                </div>

                <div>
                  <ButtonLink href={collection.href} variant="outline" size="sm">
                    {collection.ctaLabel} &rarr;
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
