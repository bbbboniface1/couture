export type CategorySlug = "tissus" | "ensembles" | "accessoires" | "nouveautes";

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  oldPrice: number;
  category: CategorySlug;
  bestSeller: boolean;
  sizes: string[];
  images: string[];
  description: string;
};

export type CategoryMeta = {
  slug: CategorySlug;
  label: string;
  eyebrow: string;
  description: string;
  image: string;
};
