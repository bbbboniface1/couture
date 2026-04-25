import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bronze">{eyebrow}</p>
        <h2 className="max-w-3xl text-balance font-serif text-[1.9rem] leading-[1.08] text-ink min-[420px]:text-[2.15rem] sm:text-[2.75rem] lg:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-ink/72 sm:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
