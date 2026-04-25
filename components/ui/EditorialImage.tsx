import Image from "next/image";
import placeholderPng from "@/public/placeholder.png";

import { hasPublicAsset } from "@/lib/media";

type EditorialImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  eyebrow?: string;
  caption?: string;
  priority?: boolean;
  quality?: number;
  theme?: "dark" | "light";
  captionPosition?: "top" | "bottom";
};

function getPublicHint(src: string) {
  return src.startsWith("/images/") ? `/public${src}` : src;
}

export function EditorialImage({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "",
  eyebrow,
  caption,
  priority = false,
  quality = 64,
  theme = "dark",
  captionPosition = "bottom"
}: EditorialImageProps) {
  const hasImage = hasPublicAsset(src);
  const isDark = theme === "dark";
  const captionContainer =
    captionPosition === "top"
      ? "absolute inset-x-0 top-0 z-10 p-5 sm:p-6"
      : "absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {hasImage ? (
        <>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            quality={quality}
            placeholder="blur"
            blurDataURL={placeholderPng.src}
            sizes={sizes}
            className={`object-cover ${imageClassName}`}
          />
          <div
            className={`absolute inset-0 ${
              isDark
                ? "bg-gradient-to-t from-black/80 via-black/18 to-black/8"
                : "bg-gradient-to-t from-black/55 via-black/0 to-black/0"
            }`}
          />
        </>
      ) : (
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-[linear-gradient(135deg,#0d0d0c_0%,#1b1814_45%,#2b241d_100%)]"
              : "bg-[linear-gradient(135deg,#d7d0c6_0%,#eee7de_55%,#fbf8f3_100%)]"
          }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,139,90,0.28),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_36%)]" />
          <div className="absolute inset-x-6 top-6 h-px bg-white/18" />
          <div className={`absolute inset-y-6 right-6 w-px ${isDark ? "bg-white/10" : "bg-black/10"}`} />
          <div className={`absolute inset-x-6 bottom-6 h-px ${isDark ? "bg-white/10" : "bg-black/10"}`} />
          <div className="absolute left-6 top-6 flex items-center gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] ${
                isDark ? "border-white/15 text-white/70" : "border-black/10 text-black/60"
              }`}
            >
              Local placeholder
            </span>
          </div>
          <div className="absolute bottom-6 left-6 right-6 space-y-3">
            <div className="space-y-1">
              <p
                className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${
                  isDark ? "text-[#d6b08a]" : "text-[#8f6135]"
                }`}
              >
                {eyebrow ?? "IFFA COUTURE"}
              </p>
              <p className={`font-serif text-3xl leading-tight ${isDark ? "text-white" : "text-ink"}`}>
                {caption ?? alt}
              </p>
            </div>
            <p className={`max-w-sm text-xs leading-6 ${isDark ? "text-white/62" : "text-ink/58"}`}>
              Ajoutez votre photo locale dans {getPublicHint(src)} pour remplacer automatiquement ce bloc.
            </p>
          </div>
        </div>
      )}

      {(eyebrow || caption) && hasImage ? (
        <div className={captionContainer}>
          <div className={`space-y-2 ${captionPosition === "top" ? "" : "max-w-[18rem]"}`}>
            {eyebrow ? (
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6b08a]">{eyebrow}</p>
            ) : null}
            {caption ? <p className="font-serif text-3xl leading-tight text-white sm:text-4xl">{caption}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
