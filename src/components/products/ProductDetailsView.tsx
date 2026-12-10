"use client";

import { useState } from "react";
import { Badge, ButtonLink } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import type { Product } from "@/types";

interface ProductDetailsViewProps {
  product: Product;
}

export function ProductDetailsView({ product }: ProductDetailsViewProps) {
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");

  const collectionHref = product.gender === "men" ? "/men" : "/women";
  const collectionLabel =
    product.gender === "men" ? "Men's Collection" : "Women's Collection";

  return (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant="gold">{product.category}</Badge>
          <Badge variant="muted" className="capitalize">
            {product.gender}&apos;s Apparel
          </Badge>
        </div>

        <h1 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-[2.75rem]">
          {product.name}
        </h1>

        <div className="mt-4 flex flex-wrap items-baseline gap-3">
          <p className="text-2xl font-semibold text-gold-light sm:text-3xl">
            {formatINR(product.price)}
          </p>
          <span className="text-xs text-ivory-muted">
            Affordable everyday pricing &middot; Inclusive of store value
          </span>
        </div>

        <p className="mt-4 text-base leading-relaxed text-ivory-secondary">
          {product.description}
        </p>
      </div>

      {product.colors.length > 0 ? (
        <div className="border-t border-ivory/10 pt-6">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-ivory">Available Colours</span>
            <span className="text-xs text-gold-light">{selectedColor}</span>
          </div>

          <div
            role="group"
            aria-label="Select product colour"
            className="flex flex-wrap gap-2.5"
          >
            {product.colors.map((color) => {
              const isSelected = color.name === selectedColor;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  aria-pressed={isSelected}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition duration-200",
                    isSelected
                      ? "border-gold bg-gold/15 text-ivory"
                      : "border-ivory/15 bg-surface text-ivory-secondary hover:border-gold/40 hover:text-ivory"
                  )}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: color.hex }}
                    className="h-3.5 w-3.5 rounded-full border border-ivory/30"
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {product.sizes.length > 0 ? (
        <div className="border-t border-ivory/10 pt-6">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-ivory">Available Sizes</span>
            <span className="text-xs text-gold-light">
              Selected: {selectedSize}
            </span>
          </div>

          <div
            role="group"
            aria-label="Select product size"
            className="flex flex-wrap gap-2.5"
          >
            {product.sizes.map((size) => {
              const isSelected = size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  className={cn(
                    "min-w-[3rem] rounded-md border px-3.5 py-2 text-xs font-semibold tracking-wide transition duration-200",
                    isSelected
                      ? "border-gold bg-gold text-charcoal"
                      : "border-ivory/15 bg-surface text-ivory-secondary hover:border-gold/45 hover:text-gold-light"
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border border-gold/25 bg-surface/80 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
          Storefront Availability
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ivory-secondary">
          Selected configuration:{" "}
          <span className="font-medium text-ivory">
            {selectedColor} / Size {selectedSize}
          </span>
          . Online bag and checkout will be introduced in a future phase —
          contact us directly for sizing guidance or store availability.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink href="/contact" size="md">
            Enquire About Availability
          </ButtonLink>
          <ButtonLink href={collectionHref} variant="outline" size="md">
            Back to {collectionLabel}
          </ButtonLink>
        </div>
      </div>

      <dl className="grid gap-3 border-t border-ivory/10 pt-6 sm:grid-cols-2">
        <div className="rounded-xl border border-ivory/10 bg-surface p-4">
          <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
            Fabric
          </dt>
          <dd className="mt-1 text-sm text-ivory-secondary">{product.fabric}</dd>
        </div>
        <div className="rounded-xl border border-ivory/10 bg-surface p-4">
          <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
            Fit &amp; Cut
          </dt>
          <dd className="mt-1 text-sm text-ivory-secondary">{product.fit}</dd>
        </div>
        <div className="rounded-xl border border-ivory/10 bg-surface p-4 sm:col-span-2">
          <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
            Wash &amp; Care
          </dt>
          <dd className="mt-1 text-sm text-ivory-secondary">{product.care}</dd>
        </div>
      </dl>
    </div>
  );
}
