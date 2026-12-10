import { Container } from "@/components/ui";

export default function SearchLoading() {
  return (
    <section className="py-12 md:py-16" aria-busy="true" aria-label="Loading search catalog">
      <Container className="space-y-8">
        <div className="h-44 w-full animate-pulse rounded-2xl bg-surface" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
          <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
          <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
        </div>
      </Container>
    </section>
  );
}
