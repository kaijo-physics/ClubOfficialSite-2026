import type { Element } from "hast";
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
    const firstChild = node?.children[0];
    const firstElement =
      firstChild?.type === "element" ? firstChild : undefined;
    const previewUrl =
      node?.children.length === 1 ? getLinkPreviewUrl(firstElement) : undefined;
    if (previewUrl) {
      return <LinkPreview url={previewUrl} />;
    }

    return (
      <p
        data-starts-with-image={
          firstElement?.tagName === "img" ? "" : undefined
        }
      >
        {children}
      </p>
    );
  },
  /* eslint-disable @next/next/no-img-element -- Markdown の画像は任意のURLとサイズを扱う。 */
  img: ({ src, alt, title }) =>
    title?.trim() ? (
      <span className="mx-auto block w-fit max-w-full">
        <img src={src} alt={alt} className="mb-0!" />
        <span className="text-muted mt-2 block text-center text-sm">
          {title}
        </span>
      </span>
    ) : (
      <img src={src} alt={alt} />
    ),
  /* eslint-enable @next/next/no-img-element */
  a: ({
    href,
    id,
    title,
    children,
    "aria-describedby": describedBy,
    "aria-label": label,
  }) => (
    <a
      href={href}
      id={id}
      title={title}
      aria-describedby={describedBy}
      aria-label={label}
      target={href?.startsWith("#") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="focus-visible:decoration-heading active:decoration-heading text-blue-500 underline decoration-transparent underline-offset-2 hover:decoration-blue-500"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-4 max-w-full overflow-x-auto">
      <table className="min-w-max">{children}</table>
    </div>
  ),
};

function getLinkPreviewUrl(element?: Element): URL | undefined {
  if (element?.tagName !== "a" || element.children.length !== 1) {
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
