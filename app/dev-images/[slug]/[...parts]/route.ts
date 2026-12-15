import fs from "node:fs/promises";
import path from "node:path";

import { getImageType } from "@/lib/articles/image-type.mjs";
import {
  ARTICLES_FOLDER,
  isSafePathPart,
  readArticle,
} from "@/lib/articles/read-article.mjs";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/dev-images/[slug]/[...parts]">,
) {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }

  const { slug, parts } = await params;
  const type = getImageType(parts[parts.length - 1]);
  if (!type || ![slug, ...parts].every(isSafePathPart)) {
    return new Response(null, { status: 404 });
  }

  try {
    // 本番コピーと同様に、途中のフォルダも含めてシンボリックリンクを除外する。
    let file = ARTICLES_FOLDER;
    for (const part of [slug, ...parts]) {
      file = path.join(file, part);
      if ((await fs.lstat(file)).isSymbolicLink()) {
        return new Response(null, { status: 404 });
      }
    }
    if (
      !(await fs.stat(file)).isFile() ||
      !(await readArticle(slug, { includeDrafts: true }))
    ) {
      return new Response(null, { status: 404 });
    }
    return new Response(new Uint8Array(await fs.readFile(file)), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      (error.code === "ENOENT" || error.code === "ENOTDIR")
    ) {
      return new Response(null, { status: 404 });
    }
    throw error;
  }
}
