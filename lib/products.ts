import { iffaProductAssets } from "@/data/iffa-image-content";
import type { CategoryMeta, CategorySlug, Product } from "@/types/product";

export const STANDARD_PRODUCT_SIZES = ["S", "M", "L", "XL", "XXL", "XXXL"] as const;

export const categoryMeta: CategoryMeta[] = [
  {
    slug: "tissus",
    label: "Tissus",
    eyebrow: "Matiere signature",
    description: "Des tissus choisis pour leur presence, leur relief et leur elegance naturelle.",
    image: "/images/tissus_prix_25000FCA (1).jpg"
  },
  {
    slug: "ensembles",
    label: "Ensembles",
    eyebrow: "Allure couture",
    description: "Des silhouettes pensees pour une allure nette, feminine et facile a porter.",
    image: "/images/tissus_prix_25000FCA (23).jpg"
  },
  {
    slug: "accessoires",
    label: "Accessoires",
    eyebrow: "Touches finales",
    description: "Les details qui finissent une tenue avec justesse et caractere.",
    image: "/images/tissus_prix_25000FCA (29).jpg"
  },
  {
    slug: "nouveautes",
    label: "Nouveautes",
    eyebrow: "A decouvrir",
    description: "Les pieces recemment mises en avant, choisies pour leur impact visuel immediat.",
    image: "/images/tissus_prix_25000FCA (14).jpg"
  }
];

type BaseCatalogItem = Product & {
  primaryImage: string;
  sequenceInCategory: number;
};

function buildProductName(category: CategorySlug, sequenceInCategory: number) {
  const label = String(sequenceInCategory).padStart(2, "0");

  switch (category) {
    case "tissus":
      return `Tissu Signature ${label}`;
    case "ensembles":
      return `Ensemble Atelier ${label}`;
    case "accessoires":
      return `Detail Couture ${label}`;
    case "nouveautes":
      return `Nouvelle Edition ${label}`;
    default:
      return `Selection ${label}`;
  }
}

function buildProductDescription(category: CategorySlug) {
  switch (category) {
    case "tissus":
      return "Une matiere forte au rendu elegant, choisie pour composer des silhouettes pleines de presence.";
    case "ensembles":
      return "Une piece pensee pour une allure harmonieuse, entre fluidite, maintien et elegance quotidienne.";
    case "accessoires":
      return "Un accent raffine qui apporte la touche finale et revele toute la tenue.";
    case "nouveautes":
      return "Une proposition recente qui capte le regard au premier instant et signe une allure resolument actuelle.";
    default:
      return "Une creation selectionnee pour son allure et sa presence visuelle.";
  }
}

const baseCatalog: BaseCatalogItem[] = [...iffaProductAssets]
  .sort((left, right) => {
    const leftSequence = left.sequence ?? Number.MAX_SAFE_INTEGER;
    const rightSequence = right.sequence ?? Number.MAX_SAFE_INTEGER;
    return leftSequence - rightSequence;
  })
  .reduce<BaseCatalogItem[]>((items, item) => {
    const category: CategorySlug = "tissus";
    const sequenceInCategory = items.filter((entry) => entry.category === category).length + 1;

    items.push({
      id: item.id,
      name: buildProductName(category, sequenceInCategory),
      slug: item.id,
      price: item.priceValue ?? 0,
      oldPrice: item.priceValue ?? 0,
      category,
      bestSeller: sequenceInCategory === 1 || sequenceInCategory === 4,
      sizes: [...STANDARD_PRODUCT_SIZES],
      images: [item.imagePath],
      description: buildProductDescription(category),
      primaryImage: item.imagePath,
      sequenceInCategory
    });

    return items;
  }, []);

const catalog: Product[] = baseCatalog.map((product) => {
  const siblings = baseCatalog.filter((item) => item.category === product.category);
  const currentIndex = siblings.findIndex((item) => item.id === product.id);
  const gallery = [0, 1, 2]
    .map((offset) => siblings[(currentIndex + offset) % siblings.length]?.primaryImage)
    .filter((image, index, images): image is string => Boolean(image) && images.indexOf(image) === index);

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    oldPrice: product.oldPrice,
    category: product.category,
    bestSeller: product.bestSeller,
    sizes: product.sizes,
    images: gallery.length > 0 ? gallery : [product.primaryImage],
    description: product.description
  };
});

export function getAllProducts() {
  return catalog;
}

export function getNewestProducts(limit = 4) {
  return [...catalog].slice(-limit).reverse();
}

export function getFeaturedCategories() {
  return categoryMeta;
}

export function getCategoryMeta(slug: string) {
  return categoryMeta.find((item) => item.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return catalog.filter((product) => product.category === slug);
}

export function getBestSellerProducts() {
  return catalog.filter((product) => product.bestSeller);
}

export function getPromotedProducts() {
  return catalog.filter((product) => product.oldPrice > product.price);
}

export function getProductBySlug(slug: string) {
  return catalog.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product) {
  return catalog
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
}

export function getCategorySlugs() {
  return categoryMeta.map((item) => item.slug);
}

export function formatPrice(price: number) {
  return `${new Intl.NumberFormat("fr-FR").format(price)} FCFA`;
}

export function getDiscountPercent(product: Product) {
  if (product.oldPrice <= product.price) {
    return 0;
  }

  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return categoryMeta.some((item) => item.slug === value);
}
