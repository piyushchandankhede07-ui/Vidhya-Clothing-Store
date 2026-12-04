import type { Metadata } from "next";
import { Badge, ButtonLink, Container } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Vidhya Clothing Store and our focus on affordable everyday fashion for men and women.",
  path: "/about",
});

const STORE_VALUES = [
  {
    title: "Affordable Everyday Fashion",
    description:
      "We curate reliable daily clothing for both men and women at fair, transparent INR price points without compromising on wearability.",
  },
  {
    title: "Breathable, Practical Fabrics",
    description:
      "From crisp cotton shirts and kurtis to soft viscose dresses and stretch chinos, every garment is chosen for all-day comfort.",
  },
  {
    title: "Wardrobes Built for Rotation",
    description:
      "Clean, versatile cuts and balanced color palettes make it simple to mix, match, and re-wear pieces across workdays and weekends.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-14 md:py-20">
        <Container className="max-w-4xl">
          <Badge variant="gold" className="mb-3">
            About Our Store
          </Badge>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            Dressing Everyday Moments With Simplicity &amp; Value
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-secondary sm:text-lg">
            {SITE_CONFIG.name} is a modern everyday apparel destination offering
            thoughtfully curated clothing for both men and women.
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="space-y-5 text-base leading-relaxed text-ivory-secondary">
            <h2 className="font-display text-3xl font-semibold text-ivory">
              What We Stand For
            </h2>
            <p>
              Great everyday clothing shouldn&apos;t require guesswork or inflated
              price tags. At{" "}
              <strong className="font-semibold text-ivory">
                {SITE_CONFIG.name}
              </strong>
              , our focus is simple: bring together dependable fits, comfortable
              fabrics, and understated style that works effortlessly from morning
              errands to evening plans.
            </p>
            <p>
              Whether you are refreshing your weekday shirts and trousers,
              picking out breathable cotton kurtis, or adding versatile layering
              pieces, our men&apos;s and women&apos;s collections are organized to
              make everyday shopping straightforward and approachable.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              <ButtonLink href="/men">Shop Men&apos;s Collection</ButtonLink>
              <ButtonLink href="/women" variant="outline">
                Shop Women&apos;s Collection
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-4">
            {STORE_VALUES.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-ivory/10 bg-surface p-6"
              >
                <h3 className="font-display text-2xl font-semibold text-gold-light">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
