import { ButtonLink, Container } from "@/components/ui";
import { SITE_CONFIG, STORE_PILLARS } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative overflow-hidden py-16 md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_18%,rgba(212,175,55,0.14),transparent_46%),radial-gradient(circle_at_12%_78%,rgba(212,175,55,0.07),transparent_42%)]"
        />

        <Container className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Ethnic &amp; Festive Boutique
            </p>
            <h1
              id="hero-title"
              className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.015em] text-ivory sm:text-5xl lg:text-[4rem]"
            >
              Timeless Heritage, Tailored for{" "}
              <em className="italic text-gold-light">Modern Celebrations</em>
            </h1>
            <p className="mt-5 max-w-2xl text-base text-ivory-secondary sm:text-lg">
              Discover curated handloom sarees, artisanal lehengas, and refined
              festive ensembles at {SITE_CONFIG.name}. Every silhouette is
              thoughtfully finished with bespoke tailoring and personal styling.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink href="/#contact" size="lg">
                Book a Styling Session
              </ButtonLink>
              <ButtonLink href="/#services" variant="outline" size="lg">
                Explore Services
              </ButtonLink>
            </div>

            <ul
              aria-label="Boutique highlights"
              className="mt-10 grid gap-6 border-t border-ivory/10 pt-7 sm:grid-cols-3"
            >
              <li>
                <span className="block font-display text-2xl font-semibold text-gold-light">
                  100%
                </span>
                <span className="text-sm text-ivory-muted">
                  Artisanal &amp; Handloom Weaves
                </span>
              </li>
              <li>
                <span className="block font-display text-2xl font-semibold text-gold-light">
                  Bespoke
                </span>
                <span className="text-sm text-ivory-muted">
                  Custom Fit &amp; Alterations
                </span>
              </li>
              <li>
                <span className="block font-display text-2xl font-semibold text-gold-light">
                  1-on-1
                </span>
                <span className="text-sm text-ivory-muted">
                  Private Bridal &amp; Festive Styling
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-[20px] border border-gold/28 bg-surface p-6 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col items-center justify-center rounded-xl border border-gold/30 bg-charcoal/80 px-6 py-14 text-center">
              <span className="mb-3 inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-light">
                Next.js Foundation
              </span>
              <h2 className="font-display text-2xl font-semibold tracking-wide text-ivory">
                THE FESTIVE EDIT
              </h2>
              <p className="mt-2 max-w-xs text-sm text-ivory-secondary">
                Phase 1 storefront foundation ready for collections, product
                pages, and interactive booking workflows.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="services"
        aria-labelledby="services-title"
        className="border-y border-ivory/10 bg-charcoal-alt py-16 md:py-24"
      >
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Curated Craft &amp; Care
            </p>
            <h2
              id="services-title"
              className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
            >
              Boutique Services
            </h2>
            <p className="mt-3 text-ivory-secondary">
              From heirloom bridal trousseau curation to precision custom
              tailoring, every service is designed around your celebration
              calendar and personal style.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {STORE_PILLARS.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-ivory/10 bg-surface p-6 transition-colors duration-200 hover:border-gold/35 hover:bg-surface-hover"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ivory">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-secondary">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-ivory/10 pt-4 text-xs text-ivory-muted">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" aria-labelledby="about-title" className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Our Story
            </p>
            <h2
              id="about-title"
              className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
            >
              Rooted in Craft, Styled for Today
            </h2>
            <p className="mt-4 text-ivory-secondary">
              <strong className="font-semibold text-ivory">
                {SITE_CONFIG.name}
              </strong>{" "}
              brings authentic regional craftsmanship and contemporary elegance
              together under one roof—partnering directly with artisan clusters
              and textile ateliers for limited-run festive and bridal couture.
            </p>
          </div>

          <div className="rounded-xl border border-gold/25 bg-surface p-7">
            <p className="font-display text-xl italic leading-relaxed text-ivory">
              &ldquo;Every weave carries a story; our craft ensures it fits
              yours.&rdquo;
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-gold">
              {SITE_CONFIG.name} Atelier
            </p>
          </div>
        </Container>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="border-t border-ivory/10 bg-charcoal-alt py-16 md:py-24"
      >
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Visit or Write to Us
            </p>
            <h2
              id="contact-title"
              className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
            >
              Plan Your Boutique Visit
            </h2>
            <p className="mt-3 text-ivory-secondary">
              Reserve a private styling appointment, ask about garment
              availability, or discuss custom festive orders with our team.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/#services" variant="outline">
              View Services
            </ButtonLink>
            <ButtonLink href="/#hero">Back to Overview</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
