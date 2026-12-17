import fs from "node:fs/promises";
import path from "node:path";
import { JSON_SCHEMA, load } from "js-yaml";
import { ARTICLES_FOLDER, isMissingFile, isSafePathPart } from "./files.ts";

const fields = new Set(["title", "description", "date", "draft", "thumbnail"]);

function isDate(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}

// 公開判定に必要な情報が不正なら中断する。その他の問題は下書きでも表示できるように返す。
export function parseArticle(markdown: string) {
  const header = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m;
  const match = header.exec(markdown);
  if (!match || match.index !== 0 || match[1] === undefined) {
    throw new Error("原稿の先頭で記事の設定を --- で囲んでください");
  }

  // 日付の自動変換を避け、2月30日なども元の表記のまま検証する。
  const data = load(match[1], { schema: JSON_SCHEMA });
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("記事の設定をキーと値で指定してください");
  }
  const {
    title,
    description,
    date,
    draft = false,
    thumbnail,
  } = data as Record<string, unknown>;
  if (typeof draft !== "boolean") {
    throw new Error("draft は true または false を指定してください");
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new Error("titleには空でない文字列が必要です");
  }

  const issues = Object.keys(data)
    .filter((key) => !fields.has(key))
    .map((key) => "不明な項目 " + key);
  if (description != null && typeof description !== "string") {
    issues.push("description は文字列で指定してください");
  }
  const validDate = isDate(date) ? date : undefined;
  if (date != null && !validDate) {
    issues.push("date は実在する日付を YYYY-MM-DD 形式で指定してください");
  }
  const validThumbnail =
    typeof thumbnail === "string" && thumbnail.trim() ? thumbnail : undefined;
  if (thumbnail != null && !validThumbnail) {
    issues.push("画像パスが空または文字列以外です");
  }
  return {
    title,
    draft,
    description: typeof description === "string" ? description.trim() || undefined : undefined,
    date: validDate,
    thumbnail: validThumbnail,
    content: markdown.slice(match[0].length),
    lineOffset: match[0].split("\n").length - 1,
    issues,
  };
}

export type ArticleSource = ReturnType<typeof parseArticle> & {
  slug: string;
  fileName: string;
};

export async function readArticle(slug: string): Promise<ArticleSource | null> {
  if (!isSafePathPart(slug)) return null;
  const folder = path.join(ARTICLES_FOLDER, slug);
  try {
    if (!(await fs.lstat(folder)).isDirectory()) return null;
    const entries = await fs.readdir(folder, { withFileTypes: true });
    const files = entries.filter(
      (entry) => entry.isFile() && entry.name.endsWith(".md"),
    );
    const [file] = files;
    if (!file || files.length > 1)
      throw new Error(".mdファイルを1つ置いてください");

    const fileName = file.name;
    const markdown = await fs.readFile(path.join(folder, fileName), "utf8");
    return { slug, fileName, ...parseArticle(markdown) };
  } catch (error) {
    if (isMissingFile(error)) return null;
    throw new Error(
      slug + ": " + (error instanceof Error ? error.message : String(error)),
      { cause: error },
    );
  }
}
