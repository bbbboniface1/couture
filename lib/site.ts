const fallbackSiteUrl = "http://localhost:3000";

export const siteConfig = {
  name: "IFFA COUTURE",
  title: "IFFA COUTURE | Commande sur WhatsApp",
  description:
    "Mode, tissus et accessoires a commander directement sur WhatsApp.",
  locale: "fr_FR",
  keywords: [
    "IFFA COUTURE",
    "commande sur WhatsApp",
    "mode",
    "tissus",
    "boutique premium",
    "Next.js ecommerce"
  ],
  socialImage: "/og-cover.svg"
} as const;

export function getBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!configuredUrl) {
    return new URL(fallbackSiteUrl);
  }

  const normalizedUrl = configuredUrl.startsWith("http") ? configuredUrl : `https://${configuredUrl}`;
  return new URL(normalizedUrl);
}

export function absoluteUrl(path = "/") {
  return new URL(path, getBaseUrl()).toString();
}
