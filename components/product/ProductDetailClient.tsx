"use client";

import { useState } from "react";

import { AddToCartButton } from "@/components/product/AddToCartButton";
import { SizeSelector } from "@/components/product/SizeSelector";
import { WhatsAppButton } from "@/components/product/WhatsAppButton";
import { formatPrice, getCategoryMeta, getDiscountPercent } from "@/lib/products";
import type { Product } from "@/types/product";

type ProductDetailClientProps = {
  product: Product;
};

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const discount = getDiscountPercent(product);
  const categoryLabel = getCategoryMeta(product.category)?.label ?? product.category;
  const sizeSummary = product.sizes.join(" - ");

  return (
    <>
      <div className="space-y-8 rounded-[1.8rem] border border-[#e6dac8] bg-white p-4 shadow-soft sm:rounded-[2rem] sm:p-8">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-paper px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
              {categoryLabel}
            </span>
            {product.bestSeller ? (
              <span className="rounded-full bg-noir px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Populaire
              </span>
            ) : null}
            {discount > 0 ? (
              <span className="rounded-full bg-ember px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                -{discount}% ce mois
              </span>
            ) : null}
          </div>
          <div className="space-y-3">
            <h1 className="font-serif text-[1.95rem] leading-[1.04] text-ink min-[420px]:text-[2.15rem] sm:text-5xl">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-end gap-3 sm:gap-4">
              <p className="text-2xl font-semibold text-ink sm:text-3xl">{formatPrice(product.price)}</p>
              {product.oldPrice > product.price ? (
                <p className="pb-1 text-sm uppercase tracking-[0.18em] text-ink/38 line-through">
                  {formatPrice(product.oldPrice)}
                </p>
              ) : null}
            </div>
          </div>

          <div className="rounded-[1.45rem] border border-[#efe3d4] bg-[#fcfaf7] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">Description</p>
            <p className="mt-3 text-sm leading-7 text-ink/72 sm:text-base">{product.description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.35rem] border border-[#efe3d4] bg-paper p-4 sm:rounded-[1.5rem]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">Tailles disponibles</p>
              <p className="mt-2 text-sm leading-6 text-ink/72">{sizeSummary}</p>
            </div>
            <div className="rounded-[1.35rem] border border-[#efe3d4] bg-paper p-4 sm:rounded-[1.5rem]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">Commande</p>
              <p className="mt-2 text-sm leading-6 text-ink/72">
                Le produit, le prix et la taille seront ajoutes automatiquement dans votre message WhatsApp.
              </p>
            </div>
          </div>
        </div>

        <SizeSelector sizes={product.sizes} selectedSize={selectedSize} onSelect={setSelectedSize} />

        <div className="space-y-3">
          <WhatsAppButton product={product} selectedSize={selectedSize} className="w-full" />
          <AddToCartButton product={product} className="w-full" />
          <p className="text-xs leading-6 text-ink/56">
            Il ne vous reste qu'a confirmer votre demande sur WhatsApp.
          </p>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/8 bg-noir/96 px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-4 backdrop-blur-lg lg:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 min-[430px]:flex-row min-[430px]:items-center">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{product.name}</p>
            <p className="text-xs uppercase tracking-[0.18em] text-white/55">
              {selectedSize ? `Taille ${selectedSize}` : "Choisissez votre taille"}
            </p>
          </div>
          <WhatsAppButton
            product={product}
            selectedSize={selectedSize}
            className="w-full justify-center px-4 py-3 text-[10px] min-[430px]:w-auto min-[430px]:shrink-0"
          />
        </div>
      </div>
    </>
  );
}
