import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Page Not Found",
  description: "The requested page could not be found.",
  noIndex: true,
});

export default function NotFoundPage() {
  return (
    <section className="grid min-h-[calc(100vh-var(--header-height)-180px)] place-items-center py-16 text-center">
      <Container>
        <div className="mx-auto max-w-lg rounded-[20px] border border-gold/30 bg-surface px-7 py-10 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
          <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            404 Error
          </p>
          <h1 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-ivory-secondary sm:text-base">
            The page you are looking for may have moved or does not exist.
            Return to the main boutique page to explore our services.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to Home</ButtonLink>
            <ButtonLink href="/#contact" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
