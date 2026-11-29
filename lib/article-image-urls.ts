/** 記事フォルダからの相対パスを、画像配信用のURLに変換する。 例："my-article" + "./images/my-image.jpg" => "/article-assets/my-article/images/my-image.jpg" */
export function resolveArticleImageUrl(slug: string, imagePath?: string) {
  if (
    !imagePath ||
    imagePath.startsWith("/") ||
    imagePath.startsWith("#") ||
    imagePath.startsWith("?") ||
    URL.canParse(imagePath)
  ) {
    return undefined;
  }

  const relativePath = imagePath.startsWith("./")
    ? imagePath.slice(2)
    : imagePath;
  return `/article-assets/${encodeURIComponent(slug)}/${relativePath}`;
}
