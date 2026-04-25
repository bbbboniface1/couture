"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { AppLink } from "@/components/ui/AppLink";
import { CartNavLink } from "@/components/ui/CartNavLink";
import { isActivePath, primaryNavigation } from "@/lib/navigation";

export function MobileSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-sidebar"
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setIsOpen((value) => !value)}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-black text-white shadow-[0_16px_34px_rgba(0,0,0,0.28)] md:hidden"
      >
        <span className="flex h-4 w-5 flex-col justify-between">
          <span
            className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
              isOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span className={`block h-[2px] w-full rounded-full bg-current transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
          <span
            className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
              isOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <div className={`fixed inset-0 z-[999] md:hidden ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
        <aside
          id="mobile-sidebar"
          className={`fixed inset-0 z-[999] flex h-screen w-full touch-pan-y flex-col bg-black text-white transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/72">IFFA COUTURE</p>
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-white"
            >
              <span className="text-xl leading-none">X</span>
            </button>
          </div>

          <div className="scrollbar-none flex-1 overflow-y-auto overscroll-contain">
            <nav className="flex min-h-full flex-col items-center justify-center px-8 py-10 text-center">
              <div className="flex flex-col items-center justify-center space-y-8">
              {primaryNavigation.map((item) => {
                const isActive = isActivePath(pathname, item.href);

                return (
                  <AppLink
                    key={item.href}
                    href={item.href}
                    className={`text-2xl font-semibold text-white transition ${
                      isActive ? "opacity-100" : "opacity-82 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </AppLink>
                );
              })}
              <CartNavLink mobile />
              </div>
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}
