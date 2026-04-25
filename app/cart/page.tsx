"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { WhatsAppCheckoutButton } from "@/components/WhatsAppCheckoutButton";
import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  CART_UPDATED_EVENT,
  clearCart,
  getCart,
  removeFromCart,
  type CartItem,
  updateQuantity
} from "@/lib/cart";
import { formatPrice, getCategoryMeta } from "@/lib/products";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const syncCart = () => setCart(getCart());

    syncCart();
    window.addEventListener(CART_UPDATED_EVENT, syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <div className="pb-16 sm:pb-20">
      <div className="bg-noir pb-16 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <AppLink href="/collections" className="inline-flex text-xs font-semibold uppercase tracking-[0.24em] text-white/50 hover:text-white">
            Retour aux collections
          </AppLink>

          <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="space-y-4 rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d6b08a]">Panier</p>
              <h1 className="font-serif text-[2.15rem] leading-[0.96] text-white min-[420px]:text-[2.45rem] sm:text-6xl">
                Finalisez votre commande sur WhatsApp.
              </h1>
              <p className="max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Retrouvez vos articles, ajustez les quantites puis envoyez votre demande complete en un message.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Articles</p>
                <p className="mt-2 text-sm text-white/78">{cart.length} produit{cart.length > 1 ? "s" : ""}</p>
              </div>
              <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Quantite</p>
                <p className="mt-2 text-sm text-white/78">{cart.reduce((sum, item) => sum + item.quantity, 0)} article{cart.reduce((sum, item) => sum + item.quantity, 0) > 1 ? "s" : ""}</p>
              </div>
              <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">Total</p>
                <p className="mt-2 text-sm text-white/78">{formatPrice(total)}</p>
              </div>
            </div>
          </section>
        </Container>
      </div>

      <Container className="-mt-8 space-y-8 pb-20">
        <section className="space-y-6 rounded-[2rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2.25rem] sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">Votre panier</p>
              <h2 className="font-serif text-4xl text-ink sm:text-5xl">Voir les articles</h2>
            </div>

            {cart.length > 0 ? (
              <button
                type="button"
                onClick={() => clearCart()}
                className="inline-flex items-center justify-center rounded-full border border-ink/12 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition hover:-translate-y-0.5 hover:border-ink/35 hover:bg-paper"
              >
                Vider le panier
              </button>
            ) : null}
          </div>

          {cart.length === 0 ? (
            <div className="rounded-[1.7rem] border border-dashed border-ink/12 bg-paper px-5 py-8 text-center sm:px-6">
              <p className="font-serif text-3xl text-ink">Votre panier est vide.</p>
              <p className="mt-3 text-sm leading-7 text-ink/68">
                Ajoutez un article depuis une fiche produit pour preparer votre commande WhatsApp.
              </p>
              <div className="mt-6 flex justify-center">
                <LinkButton href="/collections">Voir les collections</LinkButton>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const categoryLabel = getCategoryMeta(item.category)?.label ?? item.category;

                return (
                  <article
                    key={item.id}
                    className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 rounded-[1.7rem] border border-ink/8 bg-[#fcfaf7] p-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center sm:p-5"
                  >
                    <AppLink
                      href={`/product/${item.slug}`}
                      className="relative row-span-2 aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-mist sm:row-auto"
                    >
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </AppLink>

                    <div className="min-w-0 space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">{categoryLabel}</p>
                      <AppLink href={`/product/${item.slug}`} className="block font-serif text-2xl leading-tight text-ink">
                        {item.name}
                      </AppLink>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-lg font-semibold text-ink">{formatPrice(item.price)}</p>
                        <p className="text-sm text-ink/52">Sous-total : {formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>

                    <div className="col-span-2 flex flex-col items-start gap-3 border-t border-ink/8 pt-4 sm:col-span-1 sm:border-t-0 sm:pt-0 sm:items-end">
                      <div className="inline-flex items-center rounded-full border border-ink/10 bg-white px-2 py-2">
                        <button
                          type="button"
                          aria-label={`Retirer une unite de ${item.name}`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-lg text-ink transition hover:bg-paper"
                        >
                          -
                        </button>
                        <span className="min-w-[2.5rem] text-center text-sm font-semibold text-ink">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Ajouter une unite de ${item.name}`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-lg text-ink transition hover:bg-paper"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/52 transition hover:text-ember"
                      >
                        Retirer
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {cart.length > 0 ? (
          <section className="rounded-[2rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2.25rem] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">Total general</p>
                <p className="font-serif text-4xl text-ink sm:text-5xl">{formatPrice(total)}</p>
                <p className="max-w-xl text-sm leading-7 text-ink/68">
                  Le message WhatsApp reprendra automatiquement vos articles et leurs quantites.
                </p>
              </div>

              <WhatsAppCheckoutButton className="w-full sm:w-auto" />
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
