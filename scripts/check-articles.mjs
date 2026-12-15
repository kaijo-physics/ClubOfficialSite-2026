import fs from "node:fs/promises";
import path from "node:path";
import { visit } from "unist-util-visit";
import { getImageType } from "../lib/articles/image-type.mjs";
import { parseMarkdown } from "../lib/articles/markdown.mjs";
import { ARTICLES_FOLDER, readArticle } from "../lib/articles/read-article.mjs";

const articles = new Map();
const publicFiles = new Set();
let errors = 0;

function report(message, warning = false) {
  if (!warning) errors++;
  console.error(`[${warning ? "警告" : "エラー"}] ${message}`);
}

async function listFiles(folder) {
  const entries = await fs.readdir(folder, {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path
        .relative(folder, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    );
}

function checkArticle(article) {
  const { slug, fileName, date, fields, content, thumbnail, draft } = article;
  const file = `content/articles/${slug}/${fileName}`;
  function issue(message, line, warning = draft) {
    report(`${file}${line ? ":" + line : ""} ${message}`, warning);
  }
  for (const key of fields) {
    if (!["title", "draft", "date", "thumbnail"].includes(key))
      issue(`不明な項目 ${key}`);
  }
  if (
    date != null &&
    (typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date)
  ) {
    issue("date は実在する日付を YYYY-MM-DD 形式で指定してください");
  }

  const unused = new Set(article.images);
  function checkImage(src, line) {
    if (typeof src !== "string" || !src.trim())
      return issue("画像パスが空または文字列以外です", line);
    if (/^(https?:)?\/\//i.test(src)) return;
    const image = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\.\//, "");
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
  visit(parseMarkdown(content), "element", (node) => {
    const line = article.lineOffset + (node.position?.start.line ?? 1);
    if (node.tagName === "img") checkImage(node.properties.src, line);
    const href = node.properties.href;
    if (node.tagName !== "a" || !href || /^(?:[a-z]+:|\/\/|#)/i.test(href))
      return;
    const url = new URL(
      href,
      "https://local.invalid/articles/" + encodeURIComponent(slug),
    );
    const target = decodeURIComponent(url.pathname).replace(/\/$/, "");
    if (!target || target === "/articles" || publicFiles.has(target)) return;
    const linked = articles.get(target);
    if (!linked || (!draft && linked.draft))
      issue(`リンク先が見つかりません ${href}`, line);
  });
  for (const image of unused) issue(`未使用の画像 ${image}`, undefined, true);
}

for (const file of await listFiles("public")) {
  if (!file.startsWith("article-assets/")) publicFiles.add("/" + file);
}
for (const folder of await fs.readdir(ARTICLES_FOLDER, {
  withFileTypes: true,
})) {
  if (!folder.isDirectory()) continue;
  try {
    const article = await readArticle(folder.name, { includeDrafts: true });
    if (!article) continue;
    const files = await listFiles(path.join(ARTICLES_FOLDER, folder.name));
    article.images = new Set(files.filter(getImageType));
    articles.set("/articles/" + folder.name, article);
    if (!article.draft) {
      for (const image of article.images)
        publicFiles.add("/article-assets/" + folder.name + "/" + image);
    }
  } catch (error) {
    report(`${folder.name} ${error.message}`);
  }
}
for (const article of articles.values()) {
  try {
    checkArticle(article);
  } catch (error) {
    report(`${article.slug} ${error.message}`, article.draft);
  }
}
console.log(`記事チェック完了 ${articles.size}件、エラー${errors}件`);
if (errors) process.exitCode = 1;
