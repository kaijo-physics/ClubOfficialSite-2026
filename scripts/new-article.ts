import fs from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { getArticleUrl } from "../lib/articles/urls.ts";
import { ARTICLES_FOLDER } from "../lib/articles/files.ts";

async function askForArticle() {
  const input = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    const title = (await input.question("記事タイトル：")).trim();
    const slug = (await input.question("記事ID（例 led-cube）：")).trim();
    if (!title || !/^[a-z0-9][a-z0-9_-]*$/.test(slug)) {
      throw new Error(
        "タイトルを入力し、記事IDは半角小文字・数字で始め、半角小文字・数字・ハイフン・下線を使ってください。",
      );
    }
    return { title, slug };
  } finally {
    input.close();
  }
}

async function createArticle() {
  const { title, slug } = await askForArticle();
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
  }).format(new Date());
  const folder = path.join(ARTICLES_FOLDER, slug);
  const file = path.join(folder, "index.md");
  const template = `---
title: ${JSON.stringify(title)}
date: "${date}"
draft: true
thumbnail:
---

`;
  await fs.mkdir(ARTICLES_FOLDER, { recursive: true });
  await fs.mkdir(folder);
  try {
    await fs.writeFile(file, template, { flag: "wx" });
  } catch (error) {
    await fs.rmdir(folder).catch(() => {});
    throw error;
  }
  console.log(
    `下書きを作成しました。content/articles/${slug}/index.md\n確認先 ${getArticleUrl(slug)}`,
  );
}

createArticle().catch((error: unknown) => {
  if (!(error instanceof Error)) throw error;
  console.error(
    "code" in error && error.code === "EEXIST"
      ? "この記事IDは使用済みです。"
      : error.message,
  );
  process.exitCode = 1;
});
