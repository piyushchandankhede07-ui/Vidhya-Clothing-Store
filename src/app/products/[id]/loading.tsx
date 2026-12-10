import { Container } from "@/components/ui";

export default function ProductDetailLoading() {
  return (
    <section className="py-12 md:py-16" aria-busy="true" aria-label="Loading product details">
      <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="space-y-4">
          <div className="aspect-[4/5] w-full animate-pulse rounded-2xl bg-surface" />
          <div className="grid grid-cols-3 gap-3">
            <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
            <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
            <div className="aspect-[4/5] animate-pulse rounded-xl bg-surface" />
          </div>
        </div>

        <div className="space-y-5">
          <div className="h-6 w-36 animate-pulse rounded-full bg-surface" />
          <div className="h-12 w-3/4 animate-pulse rounded-lg bg-surface" />
          <div className="h-8 w-28 animate-pulse rounded-lg bg-surface" />
          <div className="h-20 w-full animate-pulse rounded-lg bg-surface" />
          <div className="h-32 w-full animate-pulse rounded-xl bg-surface" />
        </div>
      </Container>
    </section>
  );
}
