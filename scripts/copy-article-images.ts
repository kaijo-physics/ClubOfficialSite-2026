import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

import { IMAGE_MANIFEST, type ImageManifest } from "../lib/articles/image-manifest.ts";
import { ARTICLES_FOLDER, isMissingFile } from "../lib/articles/files.ts";
import { ARTICLE_ASSETS } from "../lib/articles/urls.ts";

const output = path.resolve("public", ARTICLE_ASSETS);

// チェック済みの公開画像だけを、原本と同じ階層でコピーする。
async function copyImages(images: string[], destination: string) {
  const manifest: ImageManifest = {};
  await fs.mkdir(destination);
  for (const image of images) {
    const source = path.join(ARTICLES_FOLDER, image);
    const target = path.join(destination, image);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.copyFile(source, target, fs.constants.COPYFILE_FICLONE);

    if (/\.gif$/i.test(image)) continue;
    const data = await fs.readFile(target);
    const metadata = await sharp(data).metadata().catch(() => undefined);
    if (!metadata || (metadata.pages ?? 1) > 1) continue;
    const { width, height } = metadata.autoOrient;
    manifest[`/${ARTICLE_ASSETS}/${image}`] = {
      width,
      height,
      version: createHash("sha256").update(data).digest("hex").slice(0, 16),
    };
  }
  return manifest;
}

export async function copyArticleImages(images: string[]) {
  const temp = await fs.mkdtemp(path.resolve(".article-images-"));
  const next = path.join(temp, "next");
  const previous = temp + "-previous";

  try {
    const manifest = await copyImages(images, next);
    const manifestFile = path.join(temp, IMAGE_MANIFEST);
    await fs.writeFile(manifestFile, JSON.stringify(manifest));
    await fs.mkdir(path.dirname(output), { recursive: true });

    // 生成が完了してから入れ替える。移動に失敗したときだけ旧フォルダを戻す。
    let hasPrevious = false;
    try {
      await fs.rename(output, previous);
      hasPrevious = true;
      console.log(
        "public/article-assets/ を原本から再生成します。生成先での編集は反映されません。",
      );
    } catch (error) {
      if (!isMissingFile(error)) throw error;
    }

    try {
      await fs.rename(next, output);
      try {
        await fs.rename(manifestFile, path.resolve(IMAGE_MANIFEST));
      } catch (error) {
        await fs.rename(output, next);
        throw error;
      }
    } catch (error) {
      if (hasPrevious) await fs.rename(previous, output);
      throw error;
    }
    if (hasPrevious) await fs.rm(previous, { recursive: true });
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
}
