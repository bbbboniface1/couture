"use client";

type SizeSelectorProps = {
  sizes: string[];
  selectedSize: string | null;
  onSelect: (size: string) => void;
};

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink">Taille</p>
        <p className="text-xs text-ink/55">{sizes.length} options</p>
      </div>
      <div
        className="grid grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:grid-cols-6"
        role="radiogroup"
        aria-label="Selectionner la taille"
      >
        {sizes.map((size) => {
          const isActive = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              aria-pressed={isActive}
              className={`min-h-[3.35rem] rounded-[1.05rem] border px-3 py-3 text-sm font-semibold transition ${
                isActive
                  ? "border-noir bg-noir text-white shadow-soft"
                  : "border-[#e6dccd] bg-paper text-ink hover:border-bronze/50 hover:bg-white"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
