import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CategoryMeta } from "@/types/product";

type CategorySectionProps = {
  categories: CategoryMeta[];
};

export function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section id="categories" className="py-14 sm:py-20">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Nos categories"
          title="Decouvrez nos univers dans une grille pensee pour l'image."
          description="Chaque categorie est traitee comme un mini lookbook pour laisser la photo prendre le lead, puis orienter vers la collection."
          align="center"
          action={<LinkButton href="/collections" variant="secondary">Voir toutes les collections</LinkButton>}
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {categories.map((category) => (
            <AppLink
              key={category.slug}
              href={`/collections/${category.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-ink/8 bg-white p-3 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-frame"
            >
              <div className="relative">
                <EditorialImage
                  src={category.image}
                  alt={category.label}
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5] rounded-[1.45rem]"
                  imageClassName="transition duration-500 group-hover:scale-105"
                  eyebrow={category.eyebrow}
                  caption={category.label}
                  theme="dark"
                />
              </div>
              <div className="space-y-3 p-3 pb-4">
                <p className="text-sm leading-6 text-ink/70">{category.description}</p>
                <span className="inline-flex rounded-full border border-ink/12 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition group-hover:border-bronze group-hover:text-bronze">
                  Voir la collection
                </span>
              </div>
            </AppLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
