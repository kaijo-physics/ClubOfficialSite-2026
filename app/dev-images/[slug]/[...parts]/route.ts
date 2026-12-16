import { readArticleImage } from "@/lib/articles/article-images";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/dev-images/[slug]/[...parts]">,
) {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }

  const { slug, parts } = await params;
  const image = await readArticleImage(slug, parts);
  if (!image) return new Response(null, { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.type,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
