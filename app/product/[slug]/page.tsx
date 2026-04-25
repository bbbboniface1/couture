import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  getAllProducts,
  getCategoryMeta,
  getProductBySlug,
  getRelatedProducts
} from "@/lib/products";
import { getShareImagePath } from "@/lib/media";
import { absoluteUrl } from "@/lib/site";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "Produit introuvable | IFFA COUTURE"
    };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/product/${product.slug}`
    },
    openGraph: {
      url: absoluteUrl(`/product/${product.slug}`),
      title: `${product.name} | IFFA COUTURE`,
      description: product.description,
      images: [
        {
          url: absoluteUrl(getShareImagePath(product.images[0])),
          alt: product.name
        }
      ]
    }
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryMeta(product.category);
  const relatedProducts = getRelatedProducts(product);

  return (
    <div className="pb-32 sm:pb-32 lg:pb-20">
      <div className="bg-noir pb-16 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            <AppLink href="/" className="hover:text-white">
              Accueil
            </AppLink>
            <span>/</span>
            <AppLink href="/collections" className="hover:text-white">
              Collections
            </AppLink>
            {category ? (
              <>
                <span>/</span>
                <AppLink href={`/collections/${category.slug}`} className="hover:text-white">
                  {category.label}
                </AppLink>
              </>
            ) : null}
          </div>

          <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.04] p-3 shadow-luxe sm:p-4">
              <ProductGallery name={product.name} images={product.images} />
            </div>
            <div className="lg:sticky lg:top-28">
              <ProductDetailClient product={product} />
            </div>
          </section>
        </Container>
      </div>

      <Container className="-mt-8 space-y-8 pb-20 sm:space-y-10">
        <section className="rounded-[1.8rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2rem] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">WhatsApp</p>
              <h2 className="font-serif text-3xl text-ink sm:text-4xl">
                Commandez cet article en quelques instants.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-ink/68">
                Choisissez votre taille puis envoyez votre demande directement sur WhatsApp.
              </p>
            </div>
            {category ? (
              <LinkButton href={`/collections/${category.slug}`} variant="secondary">
                Retour a {category.label}
              </LinkButton>
            ) : null}
          </div>
        </section>

        {relatedProducts.length > 0 ? (
          <section className="space-y-8 rounded-[1.8rem] border border-ink/8 bg-white p-4 shadow-soft sm:rounded-[2rem] sm:p-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">Voir aussi</p>
              <h2 className="font-serif text-4xl text-ink sm:text-5xl">Autres articles</h2>
            </div>
            <ProductGrid products={relatedProducts} />
          </section>
        ) : null}
      </Container>
    </div>
  );
}
