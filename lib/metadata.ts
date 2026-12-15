import type { Metadata } from "next";

export const SITE_NAME = "海城中高物理部";
const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = new URL(
  process.env.SITE_URL ||
    (domain ? `https://${domain}` : "http://localhost:3000"),
);

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/hero.jpg",
): Metadata {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  const images = [new URL(image, SITE_URL).href];
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path.startsWith("/articles/") ? "article" : "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      url: path,
      title: fullTitle,
      description,
      images,
    },
  };
}
