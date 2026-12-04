"use client";

import { useEffect } from "react";
import { Button, ButtonLink, Container } from "@/components/ui";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <section className="grid min-h-[calc(100vh-var(--header-height)-180px)] place-items-center py-16 text-center">
      <Container>
        <div className="mx-auto max-w-lg rounded-[20px] border border-gold/30 bg-surface px-7 py-10 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
          <p className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            Something Went Wrong
          </p>
          <h1 className="font-display text-3xl font-semibold text-ivory sm:text-4xl">
            Unable to Load Page
          </h1>
          <p className="mt-3 text-sm text-ivory-secondary sm:text-base">
            An unexpected error occurred while rendering this view. You can
            retry or return to the homepage.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>Try Again</Button>
            <ButtonLink href="/" variant="outline">
              Back to Home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
