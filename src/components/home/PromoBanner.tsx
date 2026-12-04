import { ButtonLink, Container } from "@/components/ui";

export function PromoBanner() {
  return (
    <section aria-labelledby="promo-title" className="py-14 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-surface via-charcoal-alt to-charcoal px-6 py-10 sm:px-10 md:flex md:items-center md:justify-between md:gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Everyday Value Promise
            </p>
            <h2
              id="promo-title"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
            >
              Thoughtful Daily Wear Under &#8377;1,499
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-secondary sm:text-base">
              Build a dependable wardrobe without overpaying. Browse breathable
              shirts, kurtis, trousers, and layering essentials designed for
              regular rotation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 md:mt-0 md:shrink-0">
            <ButtonLink href="/men">Explore Men</ButtonLink>
            <ButtonLink href="/women" variant="outline">
              Explore Women
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
