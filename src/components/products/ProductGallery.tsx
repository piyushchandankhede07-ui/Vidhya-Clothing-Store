"use client";

import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  isNewArrival?: boolean;
}

export function ProductGallery({
  images,
  productName,
  isNewArrival,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeImages = images.length > 0 ? images : [];
  const activeImage = safeImages[selectedIndex] ?? safeImages[0];

  if (!activeImage) {
    return null;
  }

  const handlePrevious = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? safeImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === safeImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="space-y-4">
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal-alt shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
        <Image
          key={activeImage.src}
          src={activeImage.src}
          alt={activeImage.alt || productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover transition-opacity duration-300"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge variant="muted">{activeImage.label}</Badge>
          {isNewArrival ? <Badge variant="gold">New Arrival</Badge> : null}
        </div>

        {safeImages.length > 1 ? (
          <>
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 bg-charcoal/85 text-ivory opacity-90 backdrop-blur-sm transition hover:border-gold hover:bg-charcoal hover:opacity-100 hover:text-gold-light focus-visible:opacity-100"
            >
              <span aria-hidden="true">&larr;</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 bg-charcoal/85 text-ivory opacity-90 backdrop-blur-sm transition hover:border-gold hover:bg-charcoal hover:opacity-100 hover:text-gold-light focus-visible:opacity-100"
            >
              <span aria-hidden="true">&rarr;</span>
            </button>
          </>
        ) : null}
      </div>

      {safeImages.length > 1 ? (
        <div
          role="group"
          aria-label="Product image thumbnails"
          className="grid grid-cols-3 gap-3 sm:grid-cols-4"
        >
          {safeImages.map((image, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                aria-label={`View ${image.label} of ${productName}`}
                className={cn(
                  "group relative aspect-[4/5] overflow-hidden rounded-xl border bg-surface transition duration-200",
                  isSelected
                    ? "border-gold ring-2 ring-gold/30"
                    : "border-ivory/15 opacity-75 hover:border-gold/50 hover:opacity-100"
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 30vw, 140px"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 bg-charcoal/85 px-2 py-1 text-[0.65rem] font-medium text-ivory-secondary"
                >
                  {image.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
