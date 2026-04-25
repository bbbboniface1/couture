import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { formatPrice, getDiscountPercent } from "@/lib/products";
import type { Product } from "@/types/product";

type PromotionsSectionProps = {
  products: Product[];
};

export function PromotionsSection({ products }: PromotionsSectionProps) {
  if (products.length === 0) {
    return null;
  }

  const [featured, ...secondary] = products;

  return (
    <section id="promotions" className="py-16 sm:py-20">
      <Container>
        <div className="space-y-8 rounded-[2.5rem] bg-noir p-6 text-white shadow-luxe sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d6b08a]">Offre speciale</p>
              <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                Jusqu'a -30% sur une selection exclusive.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
                Une zone promo tres visible, inspiree des brands editoriales qui mettent en avant peu d'offres mais de
                facon tres visuelle.
              </p>
            </div>
            <LinkButton href="/collections" variant="ghost">
              Voir la collection
            </LinkButton>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <AppLink
              href={`/product/${featured.slug}`}
              className="group grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] lg:grid-cols-[0.86fr_1.14fr] lg:items-center"
            >
              <div className="space-y-4 p-3 sm:p-5">
                <span className="inline-flex rounded-full border border-[#d6b08a]/40 bg-[#d6b08a]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f2d7bc]">
                  -{getDiscountPercent(featured)}% cette semaine
                </span>
                <div className="space-y-3">
                  <h3 className="font-serif text-4xl leading-tight">{featured.name}</h3>
                  <p className="text-sm leading-7 text-white/68">{featured.description}</p>
                </div>
                <div className="flex flex-wrap items-end gap-4">
                  <p className="text-2xl font-semibold text-white">{formatPrice(featured.price)}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/38 line-through">
                    {formatPrice(featured.oldPrice)}
                  </p>
                </div>
                <span className="inline-flex rounded-full border border-white/14 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/84">
                  Profiter maintenant
                </span>
              </div>
              <EditorialImage
                src={featured.images[0]}
                alt={featured.name}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="min-h-[18rem] rounded-[1.6rem]"
                imageClassName="transition duration-500 group-hover:scale-105"
                eyebrow="Promotion"
                caption={featured.name}
                theme="dark"
              />
            </AppLink>

            <div className="grid gap-6">
              {secondary.slice(0, 2).map((product) => (
                <AppLink
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group grid gap-4 rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] sm:grid-cols-[0.9fr_1.1fr]"
                >
                  <EditorialImage
                    src={product.images[0]}
                    alt={product.name}
                    sizes="(min-width: 640px) 24vw, 100vw"
                    className="min-h-[12rem] rounded-[1.35rem]"
                    imageClassName="transition duration-500 group-hover:scale-105"
                    eyebrow="Promo"
                    caption={product.name}
                    theme="dark"
                  />
                  <div className="space-y-3 p-2">
                    <span className="inline-flex rounded-full bg-[#d6b08a]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f2d7bc]">
                      -{getDiscountPercent(product)}%
                    </span>
                    <h3 className="font-serif text-3xl">{product.name}</h3>
                    <div className="flex flex-wrap items-end gap-4">
                      <p className="text-lg font-semibold text-white">{formatPrice(product.price)}</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/36 line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
                    </div>
                  </div>
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
