import ReactMarkdown, { defaultUrlTransform, Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "highlight.js/styles/github-dark.css";
import {
  getArticleAssetUrl,
  isRelativeArticleImage,
} from "@/lib/article-assets";

const components: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-4 max-w-full overflow-x-auto">
      <table className="min-w-max">{children}</table>
    </div>
  ),
};

export function ArticleBody({
  slug,
  content,
}: {
  slug: string;
  content: string;
}) {
  return (
    <div className="prose prose-mist prose-h1:text-2xl # コードブロック prose-pre:p-0 prose-pre:bg-transparent prose-pre:rounded-sm prose-pre:overflow-x-auto prose-pre:text-sm # コードブロック内のコード # インラインコード prose-code:before:content-none prose-code:after:content-none prose-img:rounded-xs prose-img:max-h-[400px] prose-img:mx-auto max-w-none wrap-break-word [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-mist-200 [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-xs [&_:not(pre)>code]:font-normal [&_pre>code]:block [&_pre>code]:overflow-x-auto [&_pre>code]:p-4!">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeHighlight, rehypeKatex]}
        components={components}
        urlTransform={(url, key, node) => {
          if (
            node.tagName === "img" &&
            key === "src" &&
            isRelativeArticleImage(url)
          ) {
            return getArticleAssetUrl(slug, url);
          }
          return defaultUrlTransform(url);
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
