import { memo } from "react";

import { AppLink } from "@/components/ui/AppLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { formatPrice, getCategoryMeta, getDiscountPercent } from "@/lib/products";
import type { Product } from "@/types/product";

type ProductCardProps = Readonly<{
  product: Product;
}>;

function ProductCardComponent({ product }: ProductCardProps) {
  const discount = getDiscountPercent(product);
  const hasPromo = discount > 0;
  const categoryLabel = getCategoryMeta(product.category)?.label ?? product.category;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-frame">
      <AppLink href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden bg-mist">
          <EditorialImage
            src={product.images[0]}
            alt={product.name}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="aspect-[4/5] bg-mist"
            imageClassName="transition duration-500 group-hover:scale-105"
            theme="dark"
          />
          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2 sm:left-4 sm:top-4">
            {hasPromo ? (
              <span className="rounded-full bg-ember px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white shadow-soft">
                -{discount}%
              </span>
            ) : null}
          </div>
        </div>
        <div className="space-y-4 p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">{categoryLabel}</p>
              <h3 className="font-serif text-[1.45rem] leading-[1.05] text-ink min-[420px]:text-[1.6rem] sm:text-[2rem]">
                {product.name}
              </h3>
            </div>
            <span className="inline-flex w-fit shrink-0 rounded-full border border-ink/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/54">
              IFFA COUTURE
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-end gap-3">
              <p className="text-xl font-semibold text-ink sm:text-2xl">{formatPrice(product.price)}</p>
              {product.oldPrice > product.price ? (
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 line-through">
                  {formatPrice(product.oldPrice)}
                </p>
              ) : null}
            </div>
            <span className="inline-flex rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze transition group-hover:border-bronze/30 group-hover:text-ink">
              Voir le produit
            </span>
          </div>
        </div>
      </AppLink>
    </article>
  );
}

export const ProductCard = memo(ProductCardComponent);
ProductCard.displayName = "ProductCard";
