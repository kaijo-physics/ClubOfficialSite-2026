import { readPublishedArticleImage } from "@/lib/articles/repository";

// Node.jsのファイル読み込み機能を使うため、Node.js環境で実行する。
export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/article-assets/[slug]/[...parts]">,
) {
  const { slug, parts } = await params;
  const image = await readPublishedArticleImage(slug, parts);
  if (image === null) {
    return new Response(null, { status: 404 });
  }

  return new Response(image.imageData, {
    headers: {
      "Content-Type": image.contentType,
      // 下書きへの変更も反映できるよう、キャッシュを保持しない。
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
