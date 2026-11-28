import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import {
  getArticleAssetUrl,
  isRelativeArticleImage,
} from "@/lib/article-assets";

export function ArticleBody({
  slug,
  content,
}: {
  slug: string;
  content: string;
}) {
  return (
    <div className="[&>p]:mb-4 [&>p]:text-gray-700 [&>p]:text-sm [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:mb-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4">
      <ReactMarkdown
        urlTransform={(url, key, node) => {
          // 外部URL・サイト内の絶対URL・アンカーは通常のMarkdownとして扱う。
          if (
            node.tagName === "img" &&
            key === "src" &&
            isRelativeArticleImage(url)
          ) {
            return getArticleAssetUrl(slug, url);
          }
          // 外部リンクなどにもreact-markdown標準のURL検証を残す。
          return defaultUrlTransform(url);
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
