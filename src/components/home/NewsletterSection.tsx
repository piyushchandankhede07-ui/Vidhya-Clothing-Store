"use client";

import { useState, type FormEvent } from "react";
import { Button, Container } from "@/components/ui";
import { SITE_CONFIG } from "@/config/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();

    if (!cleaned || !EMAIL_REGEX.test(cleaned)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address to subscribe.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: `Thank you! ${cleaned} has been noted for upcoming ${SITE_CONFIG.name} updates (storefront preview mode).`,
    });
    setEmail("");
  };

  return (
    <section aria-labelledby="newsletter-title" className="py-16 md:py-20">
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-surface px-6 py-10 text-center sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            Stay In The Loop
          </p>
          <h2
            id="newsletter-title"
            className="mt-2 font-display text-3xl font-semibold text-ivory sm:text-4xl"
          >
            New Arrivals &amp; Seasonal Drops
          </h2>
          <p className="mt-3 text-sm text-ivory-secondary sm:text-base">
            Join our mailing list for early previews of fresh everyday styles for
            men and women.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              aria-describedby="newsletter-status"
              className="w-full flex-1 rounded-md border border-ivory/15 bg-charcoal px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted focus:border-gold focus:outline-none"
            />
            <Button type="submit" size="md" className="shrink-0">
              Subscribe
            </Button>
          </form>

          <p
            id="newsletter-status"
            role="status"
            aria-live="polite"
            className={`mt-3 min-h-[1.25rem] text-xs ${
              status.type === "error"
                ? "text-[#f08a8a]"
                : status.type === "success"
                  ? "text-[#79c99e]"
                  : "text-ivory-muted"
            }`}
          >
            {status.message}
          </p>
        </div>
      </Container>
    </section>
  );
}
