import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ProductDetailsView,
  ProductGallery,
  ProductGrid,
} from "@/components/products";
import { Container, SectionHeading } from "@/components/ui";
import {
  getProductById,
  getRelatedProducts,
  PRODUCTS,
} from "@/data/products";
import { formatINR } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return createPageMetadata({
      title: "Product Not Found",
      description: "The requested product could not be found.",
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${product.name} (${formatINR(product.price)})`,
    description: `${product.description} Category: ${product.category}. Available sizes: ${product.sizes.join(", ")}.`,
    path: `/products/${product.id}`,
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const collectionHref = product.gender === "men" ? "/men" : "/women";
  const collectionLabel =
    product.gender === "men" ? "Men's Collection" : "Women's Collection";

  return (
    <>
      <section className="border-b border-ivory/10 bg-charcoal-alt py-4">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-ivory-muted"
          >
            <Link href="/" className="transition-colors hover:text-gold-light">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={collectionHref}
              className="transition-colors hover:text-gold-light"
            >
              {collectionLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ivory">{product.name}</span>
          </nav>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <ProductGallery
            key={product.id}
            images={product.images}
            productName={product.name}
            isNewArrival={product.isNewArrival}
          />
          <ProductDetailsView key={product.id} product={product} />
        </Container>
      </section>

      <section
        aria-labelledby="related-products-heading"
        className="border-t border-ivory/10 bg-charcoal-alt py-14 md:py-20"
      >
        <Container>
          <SectionHeading
            id="related-products-heading"
            eyebrow="You May Also Like"
            title="Related Products"
            description="More everyday pieces selected from matching and complementary styles."
            action={
              <Link
                href={collectionHref}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:text-gold-light"
              >
                View All {collectionLabel} &rarr;
              </Link>
            }
          />

          <ProductGrid products={relatedProducts} columns={3} />
        </Container>
      </section>
    </>
  );
}
