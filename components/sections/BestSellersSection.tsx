import { ProductGrid } from "@/components/product/ProductGrid";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/types/product";

type BestSellersSectionProps = {
  products: Product[];
};

export function BestSellersSection({ products }: BestSellersSectionProps) {
  return (
    <section id="best-sellers" className="py-16 sm:py-20">
      <Container>
        <div className="space-y-10 rounded-[2.4rem] border border-ink/8 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
          <SectionHeading
            eyebrow="Best sellers"
            title="Les pieces les plus desirees."
            description="Une selection courte, photo-first et tres lisible pour reprendre la logique des meilleurs sites DTC fashion."
            action={<LinkButton href="/collections" variant="secondary">Voir la collection</LinkButton>}
          />
          <ProductGrid products={products} />
        </div>
      </Container>
    </section>
  );
}
