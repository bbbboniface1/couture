import type { Metadata } from "next";

import { ProductGrid } from "@/components/product/ProductGrid";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryMeta, getProductsByCategory } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Toutes les collections IFFA COUTURE dans une lecture claire, visuelle et elegante.",
  alternates: {
    canonical: "/collections"
  },
  openGraph: {
    url: absoluteUrl("/collections"),
    title: "Collections | IFFA COUTURE",
    description:
      "Toutes les collections IFFA COUTURE dans une lecture claire, visuelle et elegante."
  }
};

export default function CollectionsPage() {
  return (
    <div className="pb-16 sm:pb-20">
      <div className="bg-noir pb-14 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <section className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
            <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d6b08a]">Toutes les collections</p>
              <h1 className="mt-5 max-w-3xl font-serif text-[2.15rem] leading-[0.96] min-[420px]:text-[2.45rem] sm:text-6xl">
                Choisissez une collection puis commandez sur WhatsApp.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                Retrouvez rapidement les articles par categorie, avec les photos, les prix et l'acces direct a la
                commande.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/collections/nouveautes">Voir les nouveautes</LinkButton>
                <LinkButton href="/" variant="ghost">
                  Retour accueil
                </LinkButton>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {categoryMeta.map((category) => (
                <AppLink
                  key={category.slug}
                  href={`/collections/${category.slug}`}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-3"
                >
                  <EditorialImage
                    src={category.image}
                    alt={category.label}
                    sizes="(min-width: 640px) 26vw, 100vw"
                    className="aspect-[4/5] rounded-[1.5rem]"
                    imageClassName="transition duration-500 group-hover:scale-105"
                    eyebrow={category.eyebrow}
                    caption={category.label}
                    theme="dark"
                  />
                </AppLink>
              ))}
            </div>
          </section>
        </Container>
      </div>

      <Container className="-mt-6 space-y-10 pb-20 sm:space-y-14">
        {categoryMeta.map((category) => {
          const products = getProductsByCategory(category.slug);
          const previewProducts = products.slice(0, 3);

          return (
            <section key={category.slug} className="space-y-8 rounded-[2.1rem] border border-ink/8 bg-white p-4 shadow-soft sm:rounded-[2.35rem] sm:p-8">
              <SectionHeading
                eyebrow={category.eyebrow}
                title={category.label}
                description={category.description}
                action={
                  <LinkButton href={`/collections/${category.slug}`} variant="secondary">
                    Voir la collection
                  </LinkButton>
                }
              />
              {previewProducts.length > 0 ? (
                <ProductGrid products={previewProducts} />
              ) : (
                <div className="rounded-[1.7rem] border border-dashed border-ink/12 bg-paper px-5 py-6 text-sm leading-7 text-ink/66 sm:px-6">
                  Cette selection prendra bientot toute sa place.
                </div>
              )}
            </section>
          );
        })}
      </Container>
    </div>
  );
}
