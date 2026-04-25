"use client";

import { useEffect, useMemo, useState } from "react";

import { CART_UPDATED_EVENT, getCart, getCartTotal, type CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

type WhatsAppCheckoutButtonProps = {
  className?: string;
};

export function WhatsAppCheckoutButton({ className = "" }: WhatsAppCheckoutButtonProps) {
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

  const total = useMemo(() => getCartTotal(), [cart]);
  const isDisabled = cart.length === 0;

  const handleCheckout = () => {
    const items = getCart();

    if (items.length === 0) {
      return;
    }

    const lines = items.map((item) => `- ${item.name} x${item.quantity} : ${formatPrice(item.price * item.quantity)}`);
    const message = [
      "Bonjour, je souhaite commander :",
      "",
      ...lines,
      "",
      `Total : ${formatPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0))}`,
      "",
      "Nom :",
      "Adresse :"
    ].join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={handleCheckout}
      className={`inline-flex min-h-[3.5rem] items-center justify-center gap-2 rounded-[1.15rem] px-6 py-4 text-center text-sm font-semibold uppercase leading-tight tracking-[0.18em] transition sm:rounded-full ${
        isDisabled
          ? "cursor-not-allowed bg-[#d8d2c8] text-ink/45"
          : "bg-[#169c51] text-white shadow-soft hover:-translate-y-0.5 hover:bg-[#138645]"
      } ${className}`}
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current/85" aria-hidden="true" />
      <span>{isDisabled ? "Panier vide" : `Commander sur WhatsApp${total > 0 ? ` - ${formatPrice(total)}` : ""}`}</span>
    </button>
  );
}
