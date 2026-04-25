export type IffaImageCategory = "logo" | "about" | "hero" | "editorial" | "product";

export type IffaImageContentItem = {
  id: string;
  fileName: string;
  fileBaseName: string;
  title: string;
  description: string;
  imagePath: string;
  category: IffaImageCategory;
  extension: string;
  collection: string | null;
  priceValue: number | null;
  priceLabel: string | null;
  sequence: number | null;
};

const SOURCE_IMAGE_FILE_NAMES = [
  "accessoires-objet.svg",
  "ensembles-silhouette.svg",
  "ensembles-studio.svg",
  "hero-novastyle.svg",
  "informatin_boutique.jpg",
  "logo_IFA_couture.jpg",
  "nouveautes-runway.svg",
  "tissus-atelier.svg",
  "tissus-canvas.svg",
  "tissus_prix_25000FCA (1).jpg",
  "tissus_prix_25000FCA (10).jpg",
  "tissus_prix_25000FCA (11).jpg",
  "tissus_prix_25000FCA (12).jpg",
  "tissus_prix_25000FCA (13).jpg",
  "tissus_prix_25000FCA (14).jpg",
  "tissus_prix_25000FCA (15).jpg",
  "tissus_prix_25000FCA (16).jpg",
  "tissus_prix_25000FCA (17).jpg",
  "tissus_prix_25000FCA (18).jpg",
  "tissus_prix_25000FCA (19).jpg",
  "tissus_prix_25000FCA (2).jpg",
  "tissus_prix_25000FCA (20).jpg",
  "tissus_prix_25000FCA (21).jpg",
  "tissus_prix_25000FCA (22).jpg",
  "tissus_prix_25000FCA (23).jpg",
  "tissus_prix_25000FCA (24).jpg",
  "tissus_prix_25000FCA (25).jpg",
  "tissus_prix_25000FCA (26).jpg",
  "tissus_prix_25000FCA (27).jpg",
  "tissus_prix_25000FCA (28).jpg",
  "tissus_prix_25000FCA (29).jpg",
  "tissus_prix_25000FCA (3).jpg",
  "tissus_prix_25000FCA (30).jpg",
  "tissus_prix_25000FCA (31).jpg",
  "tissus_prix_25000FCA (32).jpg",
  "tissus_prix_25000FCA (33).jpg",
  "tissus_prix_25000FCA (4).jpg",
  "tissus_prix_25000FCA (5).jpg",
  "tissus_prix_25000FCA (6).jpg",
  "tissus_prix_25000FCA (7).jpg",
  "tissus_prix_25000FCA (8).jpg",
  "tissus_prix_25000FCA (9).jpg"
] as const;

const TYPO_NORMALIZATIONS: Record<string, string> = {
  informatin: "information"
};

const TOKEN_LABELS: Record<string, string> = {
  accessoires: "Accessoires",
  atelier: "Atelier",
  boutique: "Boutique",
  canvas: "Canvas",
  couture: "Couture",
  ensembles: "Ensembles",
  hero: "Hero",
  ifa: "IFFA",
  information: "Information",
  logo: "Logo",
  nouveautes: "Nouveautes",
  novastyle: "IFFA",
  objet: "Objet",
  runway: "Runway",
  silhouette: "Silhouette",
  studio: "Studio",
  tissus: "Tissus"
};

function getFileExtension(fileName: string) {
  const parts = fileName.split(".");
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : "";
}

function getFileBaseName(fileName: string) {
  return fileName.replace(/\.[^.]+$/, "");
}

function normalizeToken(token: string) {
  const cleanToken = token.trim().toLowerCase();
  return TYPO_NORMALIZATIONS[cleanToken] ?? cleanToken;
}

function labelizeToken(token: string) {
  const normalizedToken = normalizeToken(token);
  return TOKEN_LABELS[normalizedToken] ?? normalizedToken.charAt(0).toUpperCase() + normalizedToken.slice(1);
}

function inferCollection(fileBaseName: string) {
  const normalized = fileBaseName.toLowerCase();

  if (normalized.startsWith("tissus")) {
    return "tissus";
  }

  if (normalized.startsWith("ensembles")) {
    return "ensembles";
  }

  if (normalized.startsWith("accessoires")) {
    return "accessoires";
  }

  if (normalized.startsWith("nouveautes")) {
    return "nouveautes";
  }

  return null;
}

function inferCategory(fileBaseName: string): IffaImageCategory {
  const normalized = fileBaseName.toLowerCase();

  if (normalized.includes("logo")) {
    return "logo";
  }

  if (normalized.includes("boutique") || normalized.includes("information") || normalized.includes("informatin")) {
    return "about";
  }

  if (normalized.includes("hero")) {
    return "hero";
  }

  if (normalized.includes("prix")) {
    return "product";
  }

  return "editorial";
}

function extractSequence(fileBaseName: string) {
  const match = fileBaseName.match(/\((\d+)\)$/);
  return match ? Number(match[1]) : null;
}

function extractPriceMeta(fileBaseName: string) {
  const match = fileBaseName.match(/prix[_-]?(\d+)([a-z]+)/i);

  if (!match) {
    return {
      priceValue: null,
      priceLabel: null
    };
  }

  const priceValue = Number(match[1]);
  const currencyLabel = match[2].toUpperCase();

  return {
    priceValue,
    priceLabel: `${new Intl.NumberFormat("fr-FR").format(priceValue)} ${currencyLabel}`
  };
}

function humanizeBaseTitle(fileBaseName: string) {
  const cleanBaseName = fileBaseName
    .replace(/\(\d+\)$/g, "")
    .replace(/prix[_-]?\d+[a-z]+/gi, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanBaseName) {
    return "Asset";
  }

  return cleanBaseName
    .split(" ")
    .filter(Boolean)
    .map((token) => labelizeToken(token))
    .join(" ");
}

function buildTitle(fileBaseName: string, category: IffaImageCategory, sequence: number | null) {
  if (category === "product") {
    const baseTitle = humanizeBaseTitle(fileBaseName);
    return sequence ? `${baseTitle} ${String(sequence).padStart(2, "0")}` : baseTitle;
  }

  return humanizeBaseTitle(fileBaseName);
}

function buildDescription(item: {
  title: string;
  category: IffaImageCategory;
  collection: string | null;
  priceLabel: string | null;
}) {
  if (item.category === "logo") {
    return "La signature visuelle d'IFFA COUTURE, pensee pour installer une presence elegante, sobre et memorable a chaque prise de parole.";
  }

  if (item.category === "about") {
    return "Une image de maison qui presente la boutique avec chaleur, distinction et cette sensation de confiance propre aux belles adresses couture.";
  }

  if (item.category === "hero") {
    return "Un visuel d'ouverture a l'allure editoriale, imagine pour poser le ton d'une maison de mode desiree des le premier regard.";
  }

  if (item.category === "product") {
    const collectionLabel = item.collection ? labelizeToken(item.collection) : "Maison";
    const priceSegment = item.priceLabel ? ` proposee a ${item.priceLabel}` : "";
    return `${item.title} incarne une proposition ${collectionLabel.toLowerCase()} au caractere couture${priceSegment}, pensee pour attirer l'oeil et inviter a la desirabilite immediate.`;
  }

  if (item.collection === "accessoires") {
    return "Un visuel d'accessoires raffine, imagine pour souligner le gout du detail et l'elegance d'une silhouette bien composee.";
  }

  if (item.collection === "ensembles") {
    return "Une silhouette coordonnee a l'esprit couture, entre ligne nette, allure contemporaine et desir de dressing bien pense.";
  }

  if (item.collection === "nouveautes") {
    return "Une nouveaute portee comme un vrai temps fort de collection, avec une energie fraiche et une presence immediate.";
  }

  if (item.collection === "tissus") {
    return "Une matiere mise en scene avec justesse, pour reveler le relief, la richesse du tissu et la noblesse du geste couture.";
  }

  return "Un visuel editorial pense pour enrichir l'univers de marque et renforcer la sensation de desir qui accompagne la collection.";
}

function createImageContentItem(fileName: string): IffaImageContentItem {
  const fileBaseName = getFileBaseName(fileName);
  const category = inferCategory(fileBaseName);
  const collection = inferCollection(fileBaseName);
  const sequence = extractSequence(fileBaseName);
  const { priceValue, priceLabel } = extractPriceMeta(fileBaseName);
  const title = buildTitle(fileBaseName, category, sequence);

  return {
    id: fileBaseName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, ""),
    fileName,
    fileBaseName,
    title,
    description: buildDescription({
      title,
      category,
      collection,
      priceLabel
    }),
    imagePath: `/images/${fileName}`,
    category,
    extension: getFileExtension(fileName),
    collection,
    priceValue,
    priceLabel,
    sequence
  };
}

function groupByCategory(items: IffaImageContentItem[]) {
  return items.reduce<Record<IffaImageCategory, IffaImageContentItem[]>>(
    (groups, item) => {
      groups[item.category].push(item);
      return groups;
    },
    {
      logo: [],
      about: [],
      hero: [],
      editorial: [],
      product: []
    }
  );
}

export const iffaImageContent = SOURCE_IMAGE_FILE_NAMES.map((fileName) => createImageContentItem(fileName));

export const iffaImageContentByCategory = groupByCategory(iffaImageContent);

export const iffaLogoAssets = iffaImageContentByCategory.logo;
export const iffaAboutAssets = iffaImageContentByCategory.about;
export const iffaHeroAssets = iffaImageContentByCategory.hero;
export const iffaEditorialAssets = iffaImageContentByCategory.editorial;
export const iffaProductAssets = iffaImageContentByCategory.product;

export const iffaImageContentByFileName = Object.fromEntries(
  iffaImageContent.map((item) => [item.fileName, item])
) as Record<(typeof SOURCE_IMAGE_FILE_NAMES)[number], IffaImageContentItem>;

export function getIffaImageContentByCategory(category: IffaImageCategory) {
  return iffaImageContentByCategory[category];
}

export function getIffaImageContentByFileName(fileName: string) {
  return iffaImageContent.find((item) => item.fileName === fileName) ?? null;
}
