import { AppLink } from "@/components/ui/AppLink";

type NovaLogoProps = {
  href?: string;
  compact?: boolean;
  inverted?: boolean;
};

export function NovaLogo({ href = "/", compact = false, inverted = false }: NovaLogoProps) {
  const text = inverted ? "text-white" : "text-white";
  const frame = inverted ? "border-white/12 bg-white/[0.06]" : "border-white/12 bg-white/[0.06]";
  const badge = compact ? "rounded-[0.8rem] px-2 py-1.5" : "rounded-[1.1rem] px-3 py-2";
  const badgeText = compact ? "text-[8px] tracking-[0.26em]" : "text-[10px] tracking-[0.42em]";
  const wordmarkSize = compact ? "text-base lg:text-lg" : "text-2xl";
  const wordmarkVisibility = compact ? "hidden md:block" : "block";

  const content = (
    <>
      <div className={`shrink-0 border ${badge} ${frame}`}>
        <div className={`flex flex-col font-semibold uppercase leading-none ${badgeText} ${text}`}>
          <span>IFFA</span>
          <span className="mt-1 text-[#d6b08a]">COUTURE</span>
        </div>
      </div>
      <div className={`min-w-0 ${wordmarkVisibility}`}>
        <p className={`truncate font-serif leading-none ${wordmarkSize} ${text}`}>IFFA COUTURE</p>
      </div>
    </>
  );

  return (
    <AppLink href={href} className="inline-flex shrink-0 items-center gap-2 md:gap-3" aria-label="IFFA COUTURE">
      <div className="flex min-w-0 items-center gap-2 md:gap-3">{content}</div>
    </AppLink>
  );
}
