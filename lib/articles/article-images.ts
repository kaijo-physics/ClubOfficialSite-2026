import fs from "node:fs/promises";
import path from "node:path";

import {
  ARTICLES_FOLDER,
  isMissingFile,
  isSafePathPart,
  listFiles,
} from "./files.ts";
import { readArticle } from "./read-article.ts";

const IMAGE_TYPES = new Map([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".avif", "image/avif"],
]);

function getImageType(fileName: string): string | undefined {
  const extension = path.extname(fileName).toLowerCase();
  return IMAGE_TYPES.get(extension);
}

export async function getArticleImages(slug: string) {
  const articleFolder = path.join(ARTICLES_FOLDER, slug);
  const files = await listFiles(articleFolder);

  const images = files.filter((file) => getImageType(file) !== undefined);

  return new Set(images);
}

// 開発時は画像を一覧化せず、指定されたファイルだけを原本から読む。
export async function readArticleImage(slug: string, parts: string[]) {
  const fileName = parts.at(-1);
  const type = fileName && getImageType(fileName);
  if (!type || !parts.every(isSafePathPart)) return null;

  // readArticle が記事IDと記事フォルダを検証する。
  if (!(await readArticle(slug))) return null;
  let folder = path.join(ARTICLES_FOLDER, slug);
  try {
    // lstat で途中のフォルダも含めてシンボリックリンクを除外する。
    for (const part of parts.slice(0, -1)) {
      folder = path.join(folder, part);
      if (!(await fs.lstat(folder)).isDirectory()) return null;
    }
    const file = path.join(folder, fileName);
    if (!(await fs.lstat(file)).isFile()) return null;
    return { type, data: await fs.readFile(file) };
  } catch (error) {
    if (isMissingFile(error)) return null;
    throw error;
  }
}
