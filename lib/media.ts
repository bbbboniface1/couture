import { existsSync } from "fs";
import path from "path";

const assetExistsCache = new Map<string, boolean>();

export function hasPublicAsset(src?: string) {
  if (!src || !src.startsWith("/") || src.startsWith("//")) {
    return false;
  }

  const cached = assetExistsCache.get(src);

  if (cached !== undefined) {
    return cached;
  }

  const cleanPath = src.replace(/^\/+/, "").replace(/\//g, path.sep);
  const absolutePath = path.join(process.cwd(), "public", cleanPath);
  const exists = existsSync(absolutePath);

  assetExistsCache.set(src, exists);

  return exists;
}

export function getShareImagePath(src?: string) {
  return hasPublicAsset(src) ? src ?? "/og-cover.svg" : "/og-cover.svg";
}
