import fs from "node:fs/promises";
import path from "node:path";

import { ARTICLES_FOLDER, readArticle } from "../lib/articles/read-article.mjs";
import { getImageType } from "../lib/articles/image-type.mjs";

const OUTPUT = path.resolve("public/article-assets");
const COPY_RECORD = path.resolve(".article-image-record.json");

async function getPublishedImages() {
  const images = new Set();
  const folders = await fs.readdir(ARTICLES_FOLDER, { withFileTypes: true });
  for (const folder of folders) {
    if (!folder.isDirectory() || !(await readArticle(folder.name))) {
      continue;
    }
    const entries = await fs.readdir(path.join(ARTICLES_FOLDER, folder.name), {
      recursive: true,
      withFileTypes: true,
    });
    for (const file of entries) {
      if (file.isFile() && getImageType(file.name)) {
        images.add(
          path.relative(ARTICLES_FOLDER, path.join(file.parentPath, file.name)),
        );
      }
    }
  }
  return images;
}

async function getFileVersion(file) {
  const { size, mtimeNs, ctimeNs, ino } = await fs.stat(file, { bigint: true });
  return `${ino}:${size}:${mtimeNs}:${ctimeNs}`;
}

// 原本の削除と、配信先への直接追加・上書きを区別する。
async function readCopyRecord() {
  try {
    return new Map(JSON.parse(await fs.readFile(COPY_RECORD, "utf8")));
  } catch (error) {
    if (error.code === "ENOENT") {
      return new Map();
    }
    throw error;
  }
}

async function saveCopyRecord(record) {
  const temp = COPY_RECORD + ".tmp";
  await fs.writeFile(temp, JSON.stringify([...record]));
  await fs.rename(temp, COPY_RECORD);
}

async function checkOutput(record, images) {
  const entries = await fs.readdir(OUTPUT, {
    recursive: true,
    withFileTypes: true,
  });
  const mistakes = [];
  for (const entry of entries) {
    if (entry.isDirectory() || entry.name === ".DS_Store") continue;
    const target = path.join(entry.parentPath, entry.name);
    const file = path.relative(OUTPUT, target);
    if (record.get(file) === (await getFileVersion(target))) continue;

    // 初回移行時や原本へコピーし直した場合は、内容が一致すれば安全。
    if (entry.isFile() && images.has(file)) {
      const original = await fs.readFile(path.join(ARTICLES_FOLDER, file));
      if (original.equals(await fs.readFile(target))) continue;
    }
    const destination = file.includes(path.sep)
      ? file
      : path.join("<記事フォルダ>", file);
    mistakes.push(
      `  public/article-assets/${file} → content/articles/${destination}`,
    );
  }
  if (mistakes.length) {
    throw new Error(
      [
        "記事画像の保存先エラー：自動生成先に直接追加・変更されたファイルがあります。",
        ...mistakes,
        "原本を上書きしないよう確認して移動してください。画像の生成を中止しました。",
      ].join("\n"),
    );
  }
}

async function copyImage(file, destination) {
  const target = path.join(destination, file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.copyFile(path.join(ARTICLES_FOLDER, file), target);
}

async function buildImages(images, record) {
  const temp = await fs.mkdtemp(path.resolve(".article-images-"));
  try {
    for (const file of images.keys()) {
      await copyImage(file, temp);
    }
    await fs.mkdir(OUTPUT, { recursive: true });
    await checkOutput(record, images);
    await fs.rm(OUTPUT, { recursive: true, force: true });
    await fs.rename(temp, OUTPUT);
    record.clear();
    for (const file of images.keys()) {
      record.set(file, await getFileVersion(path.join(OUTPUT, file)));
    }
    await saveCopyRecord(record);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}

await buildImages(await getPublishedImages(), await readCopyRecord());
