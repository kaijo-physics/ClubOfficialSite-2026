import { visit } from "unist-util-visit";

import { getArticleImages } from "../lib/articles/article-images.ts";
import {
  ARTICLE_ASSETS,
  ARTICLE_LIST_URL,
  getArticleUrl,
} from "../lib/articles/urls.ts";
import { parseMarkdown } from "../lib/articles/markdown.ts";
import { getArticleSlugs, listFiles } from "../lib/articles/files.ts";
import {
  type ArticleSource,
  readArticle,
} from "../lib/articles/read-article.ts";

import { copyArticleImages } from "./copy-article-images.ts";

type ArticleToCheck = ArticleSource & {
  images: Set<string>;
};

const articles = new Map<string, ArticleToCheck>();
const publicFiles = new Set<string>();
const publishedImages: string[] = [];
let errors = 0;

function report(message: string, warning = false) {
  if (!warning) errors++;
  console.error(`[${warning ? "警告" : "エラー"}] ${message}`);
}

// 壊れたエスケープがあっても、同じ記事の残りのリンクは検証する。
function decodePath(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return undefined;
  }
}

function checkArticle(article: ArticleToCheck) {
  const { slug, fileName, content, thumbnail, draft } = article;
  const file = `content/articles/${slug}/${fileName}`;
  function issue(message: string, line?: number, warning = draft) {
    report(`${file}${line ? ":" + line : ""} ${message}`, warning);
  }
  for (const message of article.issues) issue(message);

  const unused = new Set(article.images);
  function checkImage(src: unknown, line?: number) {
    if (typeof src !== "string" || !src.trim())
      return issue("画像パスが空または文字列以外です", line);
    if (/^(https?:)?\/\//i.test(src)) return;
    const image = decodePath(src.replace(/[?#].*$/, "").replace(/^\.\//, ""));
    if (image === undefined) return issue(`画像パスが不正です ${src}`, line);
    if (
      image.startsWith("/")
        ? !publicFiles.has(image)
        : !article.images.has(image)
    ) {
      issue(`画像が見つかりません ${src}`, line);
    }
    unused.delete(image);
  }
  if (thumbnail != null) checkImage(thumbnail);

  function checkLink(href: unknown, line: number) {
    if (typeof href !== "string" || !href || /^(?:[a-z]+:|\/\/|#)/i.test(href))
      return;
    const url = new URL(href, "https://local.invalid" + getArticleUrl(slug));
    const target = decodePath(url.pathname.replace(/\/$/, ""));
    if (target === undefined)
      return issue(`リンクのURLが不正です ${href}`, line);
    if (!target || target === ARTICLE_LIST_URL || publicFiles.has(target))
      return;
    const linked = articles.get(target);
    if (!linked || (!draft && linked.draft))
      issue(`リンク先が見つかりません ${href}`, line);
  }

  visit(parseMarkdown(content), "element", (node) => {
    const line = article.lineOffset + (node.position?.start.line ?? 1);
    if (node.tagName === "img") checkImage(node.properties.src, line);
    if (node.tagName === "a") checkLink(node.properties.href, line);
  });
  for (const image of unused) issue(`未使用の画像 ${image}`, undefined, true);
}

// 原稿から公開予定のURLを集める。前回ビルドの出力は参照しない。
for (const file of await listFiles("public", ARTICLE_ASSETS))
  publicFiles.add("/" + file);
for (const slug of await getArticleSlugs()) {
  try {
    const article = await readArticle(slug);
    if (!article) continue;
    const images = await getArticleImages(slug);
    articles.set(ARTICLE_LIST_URL + "/" + slug, { ...article, images });
    if (!article.draft) {
      for (const image of images) {
        const file = `${slug}/${image}`;
        publishedImages.push(file);
        publicFiles.add(`/${ARTICLE_ASSETS}/${file}`);
      }
    }
  } catch (error) {
    report(error instanceof Error ? error.message : String(error));
  }
}

// 後から読み込んだ記事へのリンクも検証できるよう、全件が揃ってから確認する。
for (const article of articles.values()) {
  try {
    checkArticle(article);
  } catch (error) {
    report(
      `${article.slug} ${error instanceof Error ? error.message : String(error)}`,
      article.draft,
    );
  }
}
console.log(`記事チェック完了 ${articles.size}件、エラー${errors}件`);
if (errors) {
  process.exitCode = 1;
} else if (process.argv.includes("--copy-images")) {
  await copyArticleImages(publishedImages);
}
