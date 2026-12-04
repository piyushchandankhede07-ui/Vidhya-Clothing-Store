import Image from "next/image";
import Link from "next/link";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden py-14 md:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(212,175,55,0.14),transparent_48%),radial-gradient(circle_at_12%_80%,rgba(212,175,55,0.08),transparent_42%)]"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Badge variant="gold" className="mb-4">
            {SITE_CONFIG.positioning}
          </Badge>

          <h1
            id="hero-title"
            className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.015em] text-ivory sm:text-5xl lg:text-[4.1rem]"
          >
            Everyday Style Made{" "}
            <em className="italic text-gold-light">Effortless &amp; Accessible</em>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-secondary sm:text-lg">
            Discover comfortable daily wear for men and women at{" "}
            {SITE_CONFIG.name}. Breathable cotton shirts, versatile kurtis,
            tailored chinos, and relaxed dresses priced honestly in INR.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <ButtonLink href="/men" size="lg">
              Shop Men&apos;s Collection
            </ButtonLink>
            <ButtonLink href="/women" variant="outline" size="lg">
              Shop Women&apos;s Collection
            </ButtonLink>
          </div>

          <ul
            aria-label="Store highlights"
            className="mt-10 grid gap-5 border-t border-ivory/10 pt-7 sm:grid-cols-3"
          >
            <li>
              <span className="block font-display text-2xl font-semibold text-gold-light">
                From &#8377;499
              </span>
              <span className="text-xs text-ivory-muted sm:text-sm">
                Honest Everyday Pricing
              </span>
            </li>
            <li>
              <span className="block font-display text-2xl font-semibold text-gold-light">
                Men &amp; Women
              </span>
              <span className="text-xs text-ivory-muted sm:text-sm">
                Curated Daily Wardrobes
              </span>
            </li>
            <li>
              <span className="block font-display text-2xl font-semibold text-gold-light">
                All-Day Comfort
              </span>
              <span className="text-xs text-ivory-muted sm:text-sm">
                Breathable Natural Fabrics
              </span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link
            href="/men"
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/25 bg-surface shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
          >
            <Image
              src="/images/products/men-cotton-shirt.jpg"
              alt="Men's Everyday Oxford Cotton Shirt"
              fill
              priority
              sizes="(max-width: 1024px) 45vw, 22vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent p-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
                Men&apos;s Edit
              </p>
              <p className="font-display text-lg font-semibold text-ivory">
                Shirts &amp; Staples
              </p>
            </div>
          </Link>

          <Link
            href="/women"
            className="group relative mt-6 aspect-[3/4] overflow-hidden rounded-2xl border border-gold/25 bg-surface shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
          >
            <Image
              src="/images/products/women-cotton-kurti.jpg"
              alt="Women's Handblock Everyday Cotton Kurti"
              fill
              priority
              sizes="(max-width: 1024px) 45vw, 22vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent p-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
                Women&apos;s Edit
              </p>
              <p className="font-display text-lg font-semibold text-ivory">
                Kurtis &amp; Dresses
              </p>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
