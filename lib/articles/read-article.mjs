import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";
import { JSON_SCHEMA, load } from "js-yaml";

export const ARTICLES_FOLDER = path.join(process.cwd(), "content", "articles");

/** Markdown を1件読み、公開記事だけを返す。 */
export async function readArticle(slug, { includeDrafts = false } = {}) {
  if (!isSafePathPart(slug)) {
    return null;
  }

  const folderPath = path.join(ARTICLES_FOLDER, slug);
  const folderContents = await readFolderIfExists(folderPath);
  if (!folderContents) {
    return null;
  }

  const markdownFiles = folderContents.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".md"),
  );
  const [markdownFile] = markdownFiles;
  if (!markdownFile || markdownFiles.length !== 1) {
    throw new Error(`${slug}: .mdファイルを1つ置いてください`);
  }

  const markdownText = await fs.readFile(
    path.join(folderPath, markdownFile.name),
    "utf8",
  );
  const { data: articleInfo, content } = matter(markdownText, {
    // 日付を文字列として読み、2月30日などが自動補正されるのを防ぐ。
    engines: { yaml: (text) => load(text, { schema: JSON_SCHEMA }) },
  });
  const { title, date, draft, thumbnail } = articleInfo;
  if (draft !== undefined && typeof draft !== "boolean") {
    throw new Error(`${slug}: draft は true または false を指定してください`);
  }
  if (draft === true && !includeDrafts) {
    return null;
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new Error(`${slug}: titleには空でない文字列が必要です`);
  }

  return {
    slug,
    title,
    date,
    thumbnail,
    content,
    draft: draft === true,
    fields: Object.keys(articleInfo),
    fileName: markdownFile.name,
    lineOffset: markdownText.split("\n").length - content.split("\n").length,
  };
}

export async function readFolderIfExists(folderPath) {
  try {
    return await fs.readdir(folderPath, { withFileTypes: true });
  } catch (error) {
    if (isFileOrFolderMissing(error)) {
      return null;
    }
    throw error;
  }
}

export function isSafePathPart(name) {
  return (
    name.length > 0 &&
    name !== "." &&
    name !== ".." &&
    !name.includes("/") &&
    !name.includes("\\") &&
    !name.includes("\0")
  );
}

function isFileOrFolderMissing(error) {
  return (
    error instanceof Error &&
    "code" in error &&
    (error.code === "ENOENT" || error.code === "ENOTDIR")
  );
}
