import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const collectionHref = product.gender === "men" ? "/men" : "/women";

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-ivory/10 bg-surface transition duration-200 hover:border-gold/35 hover:bg-surface-hover",
        className
      )}
    >
      <Link
        href={collectionHref}
        className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal-alt"
        aria-label={`${product.name} in ${product.category}`}
      >
        <Image
          src={product.image}
          alt={`${product.name} — ${product.category} for ${product.gender}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="muted">{product.category}</Badge>
          {product.isNewArrival ? <Badge variant="gold">New</Badge> : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold leading-snug text-ivory">
              {product.name}
            </h3>
            <p className="shrink-0 text-base font-semibold text-gold-light">
              {formatINR(product.price)}
            </p>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-secondary">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-ivory/10 pt-3.5 text-xs text-ivory-muted">
          <span className="capitalize">{product.gender}&apos;s Apparel</span>
          <Link
            href={collectionHref}
            className="font-medium text-gold transition-colors hover:text-gold-light"
          >
            View in {product.gender === "men" ? "Men's" : "Women's"} &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
