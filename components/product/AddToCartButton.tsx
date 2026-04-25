"use client";

import { useEffect, useState } from "react";

import { addToCart } from "@/lib/cart";
import type { Product } from "@/types/product";

type AddToCartButtonProps = {
  product: Product;
  className?: string;
};

export function AddToCartButton({ product, className = "" }: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (!isAdded) {
      return;
    }

    const timeoutId = window.setTimeout(() => setIsAdded(false), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [isAdded]);

  return (
    <button
      type="button"
      className={`inline-flex min-h-[3.5rem] items-center justify-center gap-2 rounded-[1.15rem] border border-ink/12 bg-white px-6 py-4 text-center text-sm font-semibold uppercase leading-tight tracking-[0.18em] text-ink transition hover:-translate-y-0.5 hover:border-ink/35 hover:bg-paper sm:rounded-full ${className}`}
      onClick={() => {
        addToCart(product);
        setIsAdded(true);
      }}
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current/85" aria-hidden="true" />
      <span>{isAdded ? "Ajoute au panier" : "Ajouter au panier"}</span>
    </button>
  );
}
