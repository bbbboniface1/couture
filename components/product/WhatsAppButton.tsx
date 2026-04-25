"use client";

import type { Product } from "@/types/product";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  product: Product;
  selectedSize: string | null;
  className?: string;
};

export function WhatsAppButton({ product, selectedSize, className = "" }: WhatsAppButtonProps) {
  const isDisabled = !selectedSize;
  const href = selectedSize ? buildWhatsAppLink(product, selectedSize) : "#";

  return (
    <a
      href={href}
      target={isDisabled ? undefined : "_blank"}
      rel={isDisabled ? undefined : "noopener noreferrer"}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : undefined}
      className={`inline-flex min-h-[3.5rem] items-center justify-center gap-2 rounded-[1.15rem] px-6 py-4 text-center text-sm font-semibold uppercase leading-tight tracking-[0.18em] transition sm:rounded-full ${
        isDisabled
          ? "cursor-not-allowed bg-[#d8d2c8] text-ink/45"
          : "bg-[#169c51] text-white shadow-soft hover:-translate-y-0.5 hover:bg-[#138645]"
      } ${className}`}
      onClick={(event) => {
        if (isDisabled) {
          event.preventDefault();
        }
      }}
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-current/85" aria-hidden="true" />
      <span>Commander sur WhatsApp</span>
    </a>
  );
}
