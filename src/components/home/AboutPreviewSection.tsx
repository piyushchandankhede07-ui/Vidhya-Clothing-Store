import { ButtonLink, Container } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";

export function AboutPreviewSection() {
  return (
    <section
      aria-labelledby="about-preview-title"
      className="border-y border-ivory/10 bg-charcoal-alt py-16 md:py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            About {SITE_CONFIG.name}
          </p>
          <h2
            id="about-preview-title"
            className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
          >
            Practical Craftsmanship for Everyday Dressing
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory-secondary">
            {SITE_CONFIG.name} focuses on well-fitted, comfortable everyday
            fashion for both men and women. We prioritize easy-care natural
            blends, clean silhouettes, and accessible INR pricing so you can
            dress well every day with confidence.
          </p>
          <div className="mt-6">
            <ButtonLink href="/about" variant="outline">
              Learn More About Us &rarr;
            </ButtonLink>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-xl border border-ivory/10 bg-surface p-5">
            <dt className="font-display text-xl font-semibold text-gold-light">
              Comfort-First Fabrics
            </dt>
            <dd className="mt-1.5 text-sm text-ivory-secondary">
              Soft cotton, linen blends, and breathable viscose selected for
              long workdays and warm climates.
            </dd>
          </div>
          <div className="rounded-xl border border-ivory/10 bg-surface p-5">
            <dt className="font-display text-xl font-semibold text-gold-light">
              Transparent INR Pricing
            </dt>
            <dd className="mt-1.5 text-sm text-ivory-secondary">
              Consistent, everyday value across men&apos;s and women&apos;s
              wardrobe staples.
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
