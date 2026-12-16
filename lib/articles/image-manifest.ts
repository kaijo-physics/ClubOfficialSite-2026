import fs from "node:fs/promises";
import path from "node:path";

export const IMAGE_MANIFEST = ".article-image-manifest.json";

export type ImageManifest = Record<
  string,
  { width: number; height: number; version: string }
>;

let manifest: Promise<ImageManifest> | undefined;

export async function getBodyImage(src: string) {
  if (process.env.NODE_ENV !== "production" || !src.startsWith("/article-assets/")) {
    return;
  }

  const url = new URL(src, "https://localhost");
  let file: string;
  try {
    file = decodeURIComponent(url.pathname);
  } catch {
    return;
  }

  manifest ??= fs
    .readFile(path.join(process.cwd(), IMAGE_MANIFEST), "utf8")
    .then(JSON.parse);
  const info = (await manifest)[file];
  if (!info) return;

  url.searchParams.set("v", info.version);
  return { src: url.pathname + url.search, width: info.width, height: info.height };
}
