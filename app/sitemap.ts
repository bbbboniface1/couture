import type { MetadataRoute } from "next";

import { getAllProducts, getCategorySlugs } from "@/lib/products";
import { getBaseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl().toString().replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${baseUrl}/collections`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9
    }
  ];

  const collectionRoutes: MetadataRoute.Sitemap = getCategorySlugs().map((slug) => ({
    url: `${baseUrl}/collections/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85
  }));

  const productRoutes: MetadataRoute.Sitemap = getAllProducts().map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
