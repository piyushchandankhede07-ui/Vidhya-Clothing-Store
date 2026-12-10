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
  const productHref = `/products/${product.id}`;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-ivory/10 bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-surface-hover hover:shadow-[0_14px_30px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      <Link
        href={productHref}
        className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal-alt"
        aria-label={`View ${product.name} details`}
      >
        <Image
          src={product.image}
          alt={`${product.name} — ${product.category} for ${product.gender}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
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
              <Link
                href={productHref}
                className="transition-colors hover:text-gold-light"
              >
                {product.name}
              </Link>
            </h3>
            <p className="shrink-0 text-base font-semibold text-gold-light">
              {formatINR(product.price)}
            </p>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ivory-secondary">
            {product.description}
          </p>

          <div className="mt-3.5 flex items-center justify-between gap-2 text-[0.72rem] text-ivory-muted">
            <div className="flex items-center gap-1.5" aria-label="Available colours">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  aria-hidden="true"
                  style={{ backgroundColor: color.hex }}
                  className="h-3.5 w-3.5 rounded-full border border-ivory/25"
                />
              ))}
            </div>
            <span>Sizes: {product.sizes.join(", ")}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ivory/10 pt-3.5 text-xs text-ivory-muted">
          <span className="capitalize">{product.gender}&apos;s Apparel</span>
          <Link
            href={productHref}
            className="font-medium text-gold transition-colors hover:text-gold-light"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
