import type { Metadata } from "next";
import { Badge, Container } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";
import { normalizeWhatsAppDigits } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Reach Vidhya Clothing Store for product enquiries, sizing guidance, and store information.",
  path: "/contact",
});

export default function ContactPage() {
  const { email, phone, whatsappNumber, address } = SITE_CONFIG.contact;
  const whatsappDigits = normalizeWhatsAppDigits(whatsappNumber);

  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-14 md:py-20">
        <Container className="max-w-4xl">
          <Badge variant="gold" className="mb-3">
            Get In Touch
          </Badge>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
            Contact {SITE_CONFIG.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-secondary sm:text-lg">
            Have a question about sizing, fabric care, or our men&apos;s and
            women&apos;s collections? Connect with us using the channels below.
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ivory">
                Store Contact Details
              </h2>
              <p className="mt-2 text-sm text-ivory-secondary">
                Configure these values in{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-gold-light">
                  .env.local
                </code>{" "}
                before publishing live.
              </p>
            </div>

            <dl className="space-y-4">
              <div className="rounded-xl border border-ivory/10 bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  Business Email
                </dt>
                <dd className="mt-1.5 text-sm text-ivory-secondary">
                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      className="text-ivory underline decoration-gold/50 underline-offset-4 hover:text-gold-light"
                    >
                      {email}
                    </a>
                  ) : (
                    <span className="text-ivory-muted">
                      [Placeholder: Set NEXT_PUBLIC_CONTACT_EMAIL]
                    </span>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-ivory/10 bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  Phone
                </dt>
                <dd className="mt-1.5 text-sm text-ivory-secondary">
                  {phone ? (
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="text-ivory underline decoration-gold/50 underline-offset-4 hover:text-gold-light"
                    >
                      {phone}
                    </a>
                  ) : (
                    <span className="text-ivory-muted">
                      [Placeholder: Set NEXT_PUBLIC_CONTACT_PHONE]
                    </span>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-ivory/10 bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  WhatsApp
                </dt>
                <dd className="mt-1.5 text-sm text-ivory-secondary">
                  {whatsappDigits ? (
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory underline decoration-gold/50 underline-offset-4 hover:text-gold-light"
                    >
                      Chat on WhatsApp &rarr;
                    </a>
                  ) : (
                    <span className="text-ivory-muted">
                      [Placeholder: Set NEXT_PUBLIC_WHATSAPP_NUMBER]
                    </span>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-ivory/10 bg-surface p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  Store Address
                </dt>
                <dd className="mt-1.5 text-sm text-ivory-secondary">
                  {address ? (
                    <address className="not-italic text-ivory">{address}</address>
                  ) : (
                    <span className="text-ivory-muted">
                      [Placeholder: Set NEXT_PUBLIC_STORE_ADDRESS]
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
