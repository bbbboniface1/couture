import type { ReactNode } from "react";

import { AppLink } from "@/components/ui/AppLink";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "border border-ember/80 bg-ember text-white shadow-soft hover:-translate-y-0.5 hover:bg-[#bf6834] focus-visible:outline-ember",
  secondary:
    "border border-ink/12 bg-white text-ink hover:-translate-y-0.5 hover:border-ink/35 hover:bg-paper focus-visible:outline-ember",
  ghost:
    "border border-white/16 bg-white/[0.06] text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/[0.12] focus-visible:outline-white"
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  className = ""
}: LinkButtonProps) {
  return (
    <AppLink
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold leading-tight tracking-[0.18em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
    >
      {children}
    </AppLink>
  );
}
