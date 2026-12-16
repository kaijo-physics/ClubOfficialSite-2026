export async function register() {
  // Edge 用のバンドルに Node.js のファイル監視処理を含めない。
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.NODE_ENV === "development"
  ) {
    const { watchArticleImages } =
      await import("./scripts/watch-article-images.ts");
    watchArticleImages();
  }
}
