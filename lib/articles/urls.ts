export const ARTICLE_LIST_URL = "/articles";
export const ARTICLE_ASSETS = "article-assets";
export const ABOUT_URL = getArticleUrl("about");

/** 記事内の相対パスを配信用URLに変換し、public配下のパスはそのまま使う。 */
export function getArticleImageUrl(slug: string, imagePath?: string) {
  if (
    !imagePath ||
    imagePath.startsWith("#") ||
    imagePath.startsWith("?") ||
    URL.canParse(imagePath)
  ) {
    return undefined;
  }

  if (imagePath.startsWith("/")) {
    return imagePath.startsWith("//") || imagePath.includes("\\")
      ? undefined
      : imagePath;
  }

  const relativePath = imagePath.startsWith("./")
    ? imagePath.slice(2)
    : imagePath;
  return `/${ARTICLE_ASSETS}/${encodeURIComponent(slug)}/${relativePath}`;
}

export function getArticleUrl(slug: string) {
  return `${ARTICLE_LIST_URL}/${encodeURIComponent(slug)}` as const;
}
