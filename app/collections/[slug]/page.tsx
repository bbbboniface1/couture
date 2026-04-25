import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductGrid } from "@/components/product/ProductGrid";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  getCategoryMeta,
  getCategorySlugs,
  getProductsByCategory,
  isCategorySlug
} from "@/lib/products";
import { getShareImagePath } from "@/lib/media";
import { absoluteUrl } from "@/lib/site";

type CollectionPageProps = {
  params: {
    slug: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategorySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: CollectionPageProps): Metadata {
  const category = getCategoryMeta(params.slug);

  if (!category) {
    return {
      title: "Collection introuvable | IFFA COUTURE"
    };
  }

  return {
    title: category.label,
    description: category.description,
    alternates: {
      canonical: `/collections/${category.slug}`
    },
    openGraph: {
      url: absoluteUrl(`/collections/${category.slug}`),
      title: `${category.label} | IFFA COUTURE`,
      description: category.description,
      images: [
        {
          url: absoluteUrl(getShareImagePath(category.image)),
          alt: category.label
        }
      ]
    }
  };
}

export default function CollectionPage({ params }: CollectionPageProps) {
  if (!isCategorySlug(params.slug)) {
    notFound();
  }

  const category = getCategoryMeta(params.slug);
  const products = getProductsByCategory(params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="pb-16 sm:pb-20">
      <div className="bg-noir pb-16 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <AppLink href="/collections" className="inline-flex text-xs font-semibold uppercase tracking-[0.24em] text-white/50 hover:text-white">
            Retour aux collections
          </AppLink>

          <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <div className="space-y-6 rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d6b08a]">{category.eyebrow}</p>
                <h1 className="font-serif text-[2.15rem] leading-[0.96] text-white min-[420px]:text-[2.45rem] sm:text-6xl">
                  {category.label}
                </h1>
                <p className="max-w-xl text-sm leading-7 text-white/70 sm:text-base">{category.description}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Photos</p>
                  <p className="mt-2 text-sm text-white/78">
                    Regardez les articles avant de faire votre choix.
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Prix</p>
                  <p className="mt-2 text-sm text-white/78">
                    Consultez le prix avant de passer a la commande.
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Commande</p>
                  <p className="mt-2 text-sm text-white/78">
                    Choisissez votre taille puis envoyez votre demande sur WhatsApp.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/collections" variant="ghost">
                  Toutes les categories
                </LinkButton>
                <LinkButton href="#catalogue">Voir les articles</LinkButton>
              </div>
            </div>

            <EditorialImage
              src={category.image}
              alt={category.label}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="min-h-[18rem] rounded-[2.2rem] border border-white/10 shadow-luxe sm:min-h-[30rem]"
              eyebrow={category.eyebrow}
              caption={category.label}
              theme="dark"
            />
          </section>
        </Container>
      </div>

      <Container className="-mt-8 space-y-6 pb-20 sm:space-y-8">
        <section className="rounded-[1.7rem] border border-ink/8 bg-white p-4 shadow-soft sm:rounded-[1.9rem] sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Photos
              </span>
              <span className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                Prix
              </span>
              <span className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                WhatsApp
              </span>
            </div>
          </div>
        </section>

        <section id="catalogue" className="space-y-8 rounded-[2rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2.25rem] sm:p-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">Collection</p>
            <h2 className="font-serif text-4xl text-ink sm:text-5xl">Voir les articles</h2>
          </div>
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-[1.7rem] border border-dashed border-ink/12 bg-paper px-5 py-6 text-sm leading-7 text-ink/66 sm:px-6">
              La selection arrive bientot.
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}
