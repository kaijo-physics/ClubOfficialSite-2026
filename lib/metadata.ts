import type { Metadata } from "next";

import { ARTICLE_LIST_URL } from "./articles/urls.ts";

const SITE_NAME = "海城中高物理部";
const SITE_DESCRIPTION =
  "海城中高物理部の公式サイトです。電子工作やプログラミング、ゲーム制作などの活動や、海城祭で展示した作品を紹介します。";
export const SITE_URL = new URL("https://kaijo-physics.club");

export function pageMetadata(path: string, title = SITE_NAME) {
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;
  return {
    title: fullTitle,
    description: SITE_DESCRIPTION,
    alternates: { canonical: path },
    openGraph: {
      type: path.startsWith(ARTICLE_LIST_URL + "/") ? "article" : "website",
      siteName: SITE_NAME,
      locale: "ja_JP",
      title: fullTitle,
      description: SITE_DESCRIPTION,
      url: path,
      images: [{ url: "/ogp.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
  } satisfies Metadata;
}
