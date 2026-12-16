import type { Element } from "hast";
import Image from "next/image";
import { getBodyImage } from "@/lib/articles/image-manifest";
import ReactMarkdown, { type Components } from "react-markdown";

import CodeBlock from "./CodeBlock";
import LinkPreview from "./LinkPreview";
import { getMarkdownSettings } from "./markdown-settings";

import "katex/dist/katex.min.css";
import "highlight.js/styles/stackoverflow-dark.css";
import "./article-body.css";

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
    <div id={id} className="article-body prose max-w-none wrap-break-word">
      <ReactMarkdown
        {...getMarkdownSettings(slug)}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

const markdownComponents: Components = {
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  p: ({ node, children }) => {
    const previewUrl = node && getLinkPreviewUrl(node);
    if (previewUrl) {
      return <LinkPreview url={previewUrl} />;
    }

    // CSS の :first-child は画像の前にあるテキストを数えない。
    const first = node?.children[0];
    const startsWithImage =
      first?.type === "element" && first.tagName === "img";
    return (
      <p data-starts-with-image={startsWithImage || undefined}>{children}</p>
    );
  },
  img: async ({ src, alt, title }) => {
    const info = typeof src === "string" ? await getBodyImage(src) : undefined;
    const className = title?.trim() ? "mb-0!" : undefined;
    const image = info ? (
      <Image
        {...info}
        alt={alt ?? ""}
        className={className}
        sizes="(max-width: 768px) 100vw, 720px"
        style={{ width: "auto", height: "auto", maxWidth: `min(100%, ${info.width}px)` }}
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element -- 開発時・外部画像・アニメーションは原画像を使う。
      <img src={src} alt={alt} className={className} />
    );

    if (!title?.trim()) return image;
    return (
      <span className="mx-auto block w-fit max-w-full">
        {image}
        <span className="text-muted mt-2 block text-center text-sm">
          {title}
        </span>
      </span>
    );
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Markdown の解析用 node は a 要素に渡さない。
  a: ({ node, href, ...props }) => (
    <a
      {...props}
      href={href}
      target={href?.startsWith("#") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="link-underline text-blue-500 visited:text-blue-400"
    />
  ),
  table: ({ children }) => (
    <div className="my-4 max-w-full overflow-x-auto">
      <table className="min-w-max">{children}</table>
    </div>
  ),
};

// 段落全体が1つのURLのときだけリンクカードにする。
function getLinkPreviewUrl(paragraph: Element): URL | undefined {
  const [element] = paragraph.children;
  if (
    paragraph.children.length !== 1 ||
    element?.type !== "element" ||
    element.tagName !== "a" ||
    element.children.length !== 1
  ) {
    return;
  }

  const [label] = element.children;
  const { href } = element.properties;
  if (label?.type !== "text" || typeof href !== "string") {
    return;
  }

  // GFM は www. で始まるリンクの href に http:// を補う。
  const expectedUrl = label.value.startsWith("www.")
    ? `http://${label.value}`
    : label.value;
  if (href !== expectedUrl || !/^https?:\/\//i.test(href)) {
    return;
  }

  return URL.canParse(href) ? new URL(href) : undefined;
}
