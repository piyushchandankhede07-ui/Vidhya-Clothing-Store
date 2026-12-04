import { ProductGrid } from "@/components/products";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";

interface ProductShowcaseSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  actionHref?: string;
  actionLabel?: string;
  variant?: "default" | "alt";
}

export function ProductShowcaseSection({
  id,
  eyebrow,
  title,
  description,
  products,
  actionHref,
  actionLabel,
  variant = "default",
}: ProductShowcaseSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "py-16 md:py-20",
        variant === "alt" && "border-y border-ivory/10 bg-charcoal-alt"
      )}
    >
      <Container>
        <SectionHeading
          id={`${id}-heading`}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={
            actionHref && actionLabel ? (
              <ButtonLink href={actionHref} variant="outline" size="sm">
                {actionLabel}
              </ButtonLink>
            ) : undefined
          }
        />

        <ProductGrid products={products} columns={3} />
      </Container>
    </section>
  );
}
