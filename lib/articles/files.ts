import fs from "node:fs/promises";
import path from "node:path";

export const ARTICLES_FOLDER = path.resolve("content/articles");

export function isMissingFile(error: unknown) {
  return (
    error instanceof Error &&
    "code" in error &&
    (error.code === "ENOENT" || error.code === "ENOTDIR")
  );
}

export function isSafePathPart(name: string) {
  return (
    name !== "" &&
    name !== "." &&
    name !== ".." &&
    !name.includes("/") &&
    !name.includes("\\") &&
    !name.includes("\0")
  );
}

// URL と同じ区切りに統一し、シンボリックリンクはたどらない。
export async function listFiles(folder: string, skipFolder?: string) {
  const files: string[] = [];
  async function visit(directory: string) {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      if (directory === folder && entry.name === skipFolder) continue;
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(file);
      if (entry.isFile())
        files.push(path.relative(folder, file).split(path.sep).join("/"));
    }
  }
  await visit(folder);
  return files;
}

export async function getArticleSlugs({ allowMissing = false } = {}) {
  try {
    const entries = await fs.readdir(ARTICLES_FOLDER, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
  } catch (error) {
    if (allowMissing && isMissingFile(error)) return [];
    throw error;
  }
}
