import { watch } from "node:fs";
import { sep } from "node:path";

import { ARTICLE_ASSETS } from "../lib/articles/urls.ts";

// 開発中の誤編集を知らせるだけで、ファイルの移動や書き戻しはしない。
export function watchArticleImages() {
  let timer: ReturnType<typeof setTimeout>;
  try {
    // 初回ビルド前には article-assets が存在しないため、親を監視する。
    const watcher = watch(
      "public",
      { recursive: true, persistent: false },
      (_, file) => {
        if (!file || file.split(sep)[0] !== ARTICLE_ASSETS) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          console.warn(
            `[記事画像] public/${file} は自動生成先です。変更は次のビルドで消えます。原本は content/articles/ で編集してください。`,
          );
        }, 300);
      },
    );
    watcher.on("error", (error) =>
      console.warn("記事画像の監視を終了しました。", error.message),
    );
  } catch (error) {
    console.warn("記事画像の監視を開始できませんでした。", error);
  }
}
