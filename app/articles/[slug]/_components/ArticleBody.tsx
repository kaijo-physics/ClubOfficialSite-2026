import type { Root, RootContent } from "hast";
import ReactMarkdown, {
  defaultUrlTransform,
  type Components,
} from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { resolveArticleImageUrl } from "@/lib/articles/urls";
import ArticleCodeBlock from "./ArticleCodeBlock";
import "katex/dist/katex.min.css";
import "highlight.js/styles/github-dark.css";
import styles from "./ArticleBody.module.css";

function rehypeArticleHeadings() {
  return (tree: Root) => {
    let section = 0;

    function addHeadingIds(node: Root | RootContent) {
      if (node.type === "element") {
        if ("dataFootnotes" in node.properties) return;

        if (/^h[1-6]$/.test(node.tagName)) {
          node.properties.id = `article-section-${++section}`;
          node.properties.dataArticleHeading = true;
        }
      }

      if ("children" in node) {
        node.children.forEach(addHeadingIds);
      }
    }

    addHeadingIds(tree);
  };
}

const markdownComponents: Components = {
  pre: ({ children }) => <ArticleCodeBlock>{children}</ArticleCodeBlock>,
  /* eslint-disable @next/next/no-img-element -- Markdown の画像は任意のURLとサイズを扱う。 */
  img: ({ src, alt, title }) =>
    title?.trim() ? (
      <span className="mx-auto block w-fit max-w-full">
        <img src={src} alt={alt} className="mx-auto mb-0! rounded-md" />
        <span className="text-muted mt-2 block text-center text-sm">
          {title}
        </span>
      </span>
    ) : (
      <img src={src} alt={alt} className="mx-auto rounded-md" />
    ),
  /* eslint-enable @next/next/no-img-element */
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="decoration-transparent hover:decoration-blue-500 focus-visible:decoration-heading active:decoration-heading  underline underline-offset-2 text-blue-500 ">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-4 max-w-full overflow-x-auto">
      <table className="min-w-max">{children}</table>
    </div>
  ),
};

export default function ArticleBody({
  id,
  slug,
  content,
}: {
  id: string;
  slug: string;
  content: string;
}) {
  return (
    <div
      id={id}
      className={`${styles.body} prose prose-h1:text-2xl prose-pre:p-0 prose-pre:bg-surface-dark prose-pre:rounded-md prose-pre:overflow-x-auto prose-pre:text-xs sm:prose-pre:text-sm prose-code:before:content-none prose-code:after:content-none prose-img:max-h-[600px] prose-img:mx-auto [&_:not(pre)>code]:bg-surface-tinted max-w-none wrap-break-word [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-xs [&_:not(pre)>code]:font-normal [&_pre>code]:block [&_pre>code]:overflow-x-auto [&_pre>code]:p-4!`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeHighlight, rehypeKatex, rehypeArticleHeadings]}
        components={markdownComponents}
        urlTransform={(url, key, node) => {
          if (node.tagName === "img" && key === "src") {
            return (
              resolveArticleImageUrl(slug, url) ?? defaultUrlTransform(url)
            );
          }
          return defaultUrlTransform(url);
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
