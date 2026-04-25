export const primaryNavigation = [
  { label: "Accueil", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Tissus", href: "/collections/tissus" },
  { label: "Ensembles", href: "/collections/ensembles" },
  { label: "Accessoires", href: "/collections/accessoires" },
  { label: "Nouveautes", href: "/collections/nouveautes" }
] as const;

export const footerNavigation = [
  { label: "Accueil", href: "/" },
  { label: "Toutes les collections", href: "/collections" },
  { label: "Tissus", href: "/collections/tissus" },
  { label: "Ensembles", href: "/collections/ensembles" },
  { label: "Accessoires", href: "/collections/accessoires" },
  { label: "Nouveautes", href: "/collections/nouveautes" }
] as const;

export const warmedRoutes = Array.from(new Set([...primaryNavigation.map((item) => item.href), "/cart"]));

export function isActivePath(currentPath: string, href: string) {
  if (href === "/") {
    return currentPath === "/";
  }

  return currentPath === href || currentPath.startsWith(`${href}/`);
}
