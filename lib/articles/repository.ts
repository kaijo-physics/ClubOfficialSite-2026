import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { resolveArticleImageUrl } from "./urls";
import type { Article, ArticleSummary } from "./types";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

const IMAGE_TYPES: Record<string, string | undefined> = {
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
  const [markdownFile] = markdownFiles;
  if (!markdownFile || markdownFiles.length !== 1) {
    throw new Error(`${slug}: .mdファイルを1つ置いてください`);
  }

  const source = await fs.readFile(
    path.join(directory, markdownFile.name),
    "utf8",
  );
  const { data, content } = matter(source);
  const { title, date, draft, thumbnail }: Record<string, unknown> = data;
  if (draft === true) {
    return null;
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new Error(`${slug}: titleには空でない文字列が必要です`);
  }

  return {
    slug,
    title,
    date: normalizeArticleDate(slug, date),
    thumbnailUrl: resolveArticleImageUrl(slug, thumbnail),
    content,
  };
}

/** 公開記事の概要を、新着順に返す。 */
export async function listPublishedArticles(): Promise<ArticleSummary[]> {
  const entries = await readDirectoryIfExists(ARTICLES_DIR);
  if (!entries) {
    return [];
  }

  const articles = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => getPublishedArticle(entry.name)),
  );

  return articles
    .filter((article) => article !== null)
    .map(({ slug, title, date, thumbnailUrl }) => ({
      slug,
      title,
      date,
      thumbnailUrl,
    }))
    .sort((first, second) => {
      const newestFirst = (second.date ?? "").localeCompare(first.date ?? "");
      return newestFirst || first.slug.localeCompare(second.slug);
    });
}

/** 公開記事に付属する画像だけを配信する。 */
export async function readPublishedArticleImage(slug: string, parts: string[]) {
  const fileName = parts.at(-1);
  if (!fileName || !parts.every(isSafePathSegment)) {
    return null;
  }

  const contentType = IMAGE_TYPES[path.extname(fileName)];
  if (!contentType) {
    return null;
  }

  if (!(await getPublishedArticle(slug))) {
    return null;
  }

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

function normalizeArticleDate(slug: string, date: unknown): string | undefined {
  if (date == null || typeof date === "string") {
    return date ?? undefined;
  }
  // gray-matterは引用符のないYAMLの日付をDateに変換する。
  if (date instanceof Date && Number.isFinite(date.getTime())) {
    return date.toISOString().slice(0, 10);
  }
  throw new Error(`${slug}: dateには日付または文字列が必要です`);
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
