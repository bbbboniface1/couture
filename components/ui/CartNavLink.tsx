"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { AppLink } from "@/components/ui/AppLink";
import { CART_UPDATED_EVENT, getCartCount } from "@/lib/cart";
import { isActivePath } from "@/lib/navigation";

type CartNavLinkProps = {
  mobile?: boolean;
};

export function CartNavLink({ mobile = false }: CartNavLinkProps) {
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const syncCount = () => setCount(getCartCount());

    syncCount();
    window.addEventListener(CART_UPDATED_EVENT, syncCount);
    window.addEventListener("storage", syncCount);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, syncCount);
      window.removeEventListener("storage", syncCount);
    };
  }, []);

  const isActive = isActivePath(pathname, "/cart");

  if (mobile) {
    return (
      <AppLink
        href="/cart"
        className={`inline-flex items-center gap-3 text-2xl font-semibold text-white transition ${
          isActive ? "opacity-100" : "opacity-82 hover:opacity-100"
        }`}
      >
        <span>Panier</span>
        <span
          className={`inline-flex min-w-[2rem] shrink-0 items-center justify-center rounded-full px-2 py-1 text-xs font-semibold ${
            count > 0 ? "bg-white text-black" : "border border-white/18 text-white/72"
          }`}
        >
          {count}
        </span>
      </AppLink>
    );
  }

  return (
    <AppLink
      href="/cart"
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition ${
        isActive ? "text-white" : "text-white/68 hover:text-white"
      }`}
    >
      <span>Panier</span>
      <span
        className={`inline-flex min-w-[1.7rem] items-center justify-center rounded-full px-2 py-1 text-[10px] font-semibold ${
          count > 0 ? "bg-[#169c51] text-white" : "border border-white/12 text-white/45"
        }`}
      >
        {count}
      </span>
    </AppLink>
  );
}
