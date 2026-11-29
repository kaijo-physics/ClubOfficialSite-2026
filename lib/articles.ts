import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { resolveArticleImageUrl } from "./article-image-urls";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export type Article = {
  slug: string;
  title: string;
  date?: string;
  thumbnailUrl?: string;
  content: string;
};

const IMAGE_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

/** Markdown を1件読み、公開記事だけを返す。 */
export async function getPublishedArticle(
  slug: string,
): Promise<Article | null> {
  if (!isSafePathSegment(slug)) {
    return null;
  }

  const directory = path.join(ARTICLES_DIR, slug);
  const entries = await readDirectoryIfExists(directory);
  if (!entries) {
    return null;
  }

  const markdownFiles = entries.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".md"),
  );
  if (markdownFiles.length !== 1) {
    throw new Error(`${slug}: .mdファイルを1つ置いてください`);
  }

  const source = await fs.readFile(
    path.join(directory, markdownFiles[0].name),
    "utf8",
  );
  const { data, content } = matter(source);
  if (data.draft === true) {
    return null;
  }
  if (!data.title) {
    throw new Error(`${slug}: titleが必要です`);
  }

  // YAMLの日付はDateに変換されることがあるため、YYYY-MM-DDに戻す。
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : data.date;

  return {
    slug,
    title: data.title,
    date,
    thumbnailUrl: resolveArticleImageUrl(slug, data.thumbnail),
    content,
  };
}

/* 公開された記事のリストを新しい順に取得する */
export async function listPublishedArticles(): Promise<Article[]> {
  const entries = await readDirectoryIfExists(ARTICLES_DIR); // 候補
  if (!entries) {
    return [];
  }

  const articles = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory()) // ディレクトリだけを対象にする
      .map((entry) => getPublishedArticle(entry.name)),
  );

  return articles
    .filter((article) => article !== null) // 空の記事を除外する
    .map((article) => article as Article) // nullを除外したので型を絞る
    .sort((a, b) => { // 日付でソート
      const newestFirst = (b.date ?? "").localeCompare(a.date ?? "");
      return newestFirst || a.slug.localeCompare(b.slug);
    });
}

/** 公開記事に付属する画像だけを配信する。 */
export async function readArticleImage(slug: string, parts: string[]) {
  // 画像のパスが安全かどうかをチェックする
  if (parts.length === 0 || !parts.every(isSafePathSegment)) {
    return null;
  }

  // 画像の拡張子からContent-Typeを決定する
  const contentType = IMAGE_TYPES[path.extname(parts[parts.length - 1])];
  if (!contentType) {
    return null;
  }

  // 記事が存在するかどうかをチェックする
  if (!(await getPublishedArticle(slug))) {
    return null;
  }

  // 画像ファイルが存在するかどうかをチェックする
  const imagePath = path.join(ARTICLES_DIR, slug, ...parts);
  
  try {
    if (!(await fs.stat(imagePath)).isFile()) {
      return null;
    }
    return {
      imageData: new Uint8Array(await fs.readFile(imagePath)),
      contentType,
    };
  } catch (error) {
    if (isMissingPathError(error)) {
      return null;
    }
    throw error;
  }
}

export function formatArticleDate(date: string) {
  return date.replaceAll("-", "/");
}

async function readDirectoryIfExists(directory: string) {
  try {
    return await fs.readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isMissingPathError(error)) {
      return null;
    }
    throw error;
  }
}

function isSafePathSegment(name: string) {
  return (
    name.length > 0 &&
    name !== "." &&
    name !== ".." &&
    !name.includes("/") &&
    !name.includes("\\") &&
    !name.includes("\0")
  );
}

function isMissingPathError(error: unknown) {
  return (
    error instanceof Error &&
    "code" in error &&
    (error.code === "ENOENT" || error.code === "ENOTDIR")
  );
}
