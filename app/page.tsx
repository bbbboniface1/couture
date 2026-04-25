import {
  iffaAboutAssets,
  iffaLogoAssets,
} from "@/data/iffa-image-content";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatPrice, getAllProducts, getNewestProducts } from "@/lib/products";

const logoAsset = iffaLogoAssets[0] ?? null;
const aboutAsset = iffaAboutAssets[0] ?? null;
const newArrivalProducts = getNewestProducts(4);
const catalogProducts = getAllProducts().slice(0, 8);

export default function HomePage() {
  return (
    <>
      {logoAsset ? (
        <section className="relative overflow-hidden bg-noir text-white">
          <Container className="space-y-5 py-4 sm:space-y-8 sm:py-8 lg:space-y-10 lg:py-10">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
              <div className="flex flex-col justify-between rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4 shadow-luxe sm:rounded-[2.2rem] sm:p-8">
                <div className="space-y-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d6b08a]">IFFA COUTURE</p>
                  <div className="space-y-4">
                    <h1 className="max-w-xl font-serif text-[2.15rem] leading-[0.96] min-[420px]:text-[2.45rem] sm:text-6xl lg:text-7xl">
                      Commandez vos articles directement sur WhatsApp.
                    </h1>
                    <p className="max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                      Parcourez les photos, choisissez votre piece, selectionnez votre taille et envoyez votre demande
                      en quelques instants.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-3 shadow-luxe sm:rounded-[2.2rem]">
                <EditorialImage
                  src={logoAsset.imagePath}
                  alt="IFFA COUTURE"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="min-h-[16rem] rounded-[1.4rem] sm:min-h-[30rem] sm:rounded-[1.7rem] lg:min-h-[38rem]"
                  priority
                  theme="dark"
                />
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {aboutAsset ? (
        <section id="about" className="py-16 sm:py-24">
          <Container className="space-y-12">
            <SectionHeading
              eyebrow="Comment commander"
              title="Un parcours simple, de la photo a WhatsApp."
              description="Tout est pense pour aller a l'essentiel : voir l'article, verifier le prix, choisir la taille et envoyer la demande."
              align="center"
            />
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <div className="overflow-hidden rounded-[2rem] border border-ink/8 bg-white p-3 shadow-soft">
                <EditorialImage
                  src={aboutAsset.imagePath}
                  alt="Boutique IFFA COUTURE"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="min-h-[20rem] rounded-[1.45rem] sm:min-h-[28rem]"
                  theme="dark"
                />
              </div>
              <div className="flex flex-col justify-between gap-5 rounded-[2rem] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">Commande facile</p>
                  <h2 className="font-serif text-[1.9rem] leading-tight text-ink min-[420px]:text-[2.2rem] sm:text-5xl">
                    Les informations utiles, sans detours.
                  </h2>
                  <p className="text-sm leading-7 text-ink/72 sm:text-base">
                    Chaque fiche produit montre la photo, le prix, la taille et le bouton WhatsApp pour commander
                    rapidement.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.35rem] border border-ink/8 bg-paper p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">Choisir</p>
                    <p className="mt-2 text-sm leading-6 text-ink/68">
                      Parcourez les photos et ouvrez l'article qui vous plait.
                    </p>
                  </div>
                  <div className="rounded-[1.35rem] border border-ink/8 bg-paper p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">Commander</p>
                    <p className="mt-2 text-sm leading-6 text-ink/68">
                      Selectionnez la taille puis envoyez votre commande sur WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {newArrivalProducts.length > 0 ? (
        <section id="content-sections" className="py-16 sm:py-24">
          <Container>
            <div className="space-y-10 rounded-[2.4rem] border border-ink/8 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
              <SectionHeading
                eyebrow="Nouveautes"
                title="Les nouveautes du moment."
                description="Des articles a voir tout de suite et a commander directement sur WhatsApp."
              />
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
                {newArrivalProducts.map((product) => (
                  <AppLink
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group overflow-hidden rounded-[2rem] border border-ink/8 bg-white p-3 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-frame"
                  >
                    <div className="relative">
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="aspect-[4/5] rounded-[1.45rem]"
                        imageClassName="transition duration-500 group-hover:scale-105"
                        eyebrow="Nouveautes"
                        caption={product.name}
                        theme="dark"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-2 p-3 pb-4 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                      <p className="font-serif text-2xl leading-none text-ink">{product.name}</p>
                      <p className="text-base font-semibold text-ink">{formatPrice(product.price)}</p>
                    </div>
                  </AppLink>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {catalogProducts.length > 0 ? (
        <section id="product-sections" className="py-16 sm:py-24">
          <Container>
            <div className="space-y-10 rounded-[2.4rem] border border-ink/8 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
              <SectionHeading
                eyebrow="Notre selection"
                title="Des articles presentes simplement pour vous aider a choisir."
                description="Consultez les photos, ouvrez la fiche produit et commandez en quelques clics sur WhatsApp."
              />
              <div className="cv-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {catalogProducts.map((product) => (
                  <AppLink
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-frame"
                  >
                    <div className="relative overflow-hidden bg-mist">
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="aspect-[4/5] bg-mist"
                        imageClassName="transition duration-500 group-hover:scale-105"
                        theme="dark"
                      />
                    </div>
                    <div className="space-y-3 p-4 sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">IFFA COUTURE</p>
                      <div className="flex flex-col items-start gap-2 min-[420px]:flex-row min-[420px]:items-end min-[420px]:justify-between">
                        <h3 className="font-serif text-[1.45rem] leading-[1.05] text-ink min-[420px]:text-[1.6rem] sm:text-[2rem]">
                          {product.name}
                        </h3>
                        <p className="shrink-0 text-lg font-semibold text-ink sm:text-xl">{formatPrice(product.price)}</p>
                      </div>
                    </div>
                  </AppLink>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
