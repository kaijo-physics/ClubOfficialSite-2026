import type { Element, Root, RootContent } from "hast";
import ReactMarkdown, {
  defaultUrlTransform,
  type Components,
} from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { resolveArticleImageUrl } from "@/lib/articles/urls";
import ArticleCodeBlock from "./ArticleCodeBlock";
import ArticleLinkEmbed from "./ArticleLinkEmbed";
import "katex/dist/katex.min.css";

// コードブロックのハイライトスタイル
import "highlight.js/styles/stackoverflow-dark.css";

import styles from "./ArticleBody.module.css";

const articleHtmlSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [["className", /^language-./, "math-inline", "math-display"]],
    iframe: [
      "src",
      "allow",
      "allowFullScreen",
      "frameBorder",
      "loading",
      "referrerPolicy",
      "sandbox",
    ],
    span: [
      ["className", "demo-css-animation"],
      ["ariaHidden", "true", true],
    ],
  },
  // Keep images on the img renderer's existing URL handling path.
  tagNames: [
    ...(defaultSchema.tagNames ?? []).filter(
      (name) => name !== "picture" && name !== "source",
    ),
    "iframe",
  ],
  strip: [...(defaultSchema.strip ?? []), "style", "object", "embed"],
};

function rehypeArticleHeadings() {
  return (tree: Root) => {
    let section = 0;
    const ids = new Set<string>();
    const fragmentLinks: Element[] = [];

    function visit(node: Root | RootContent, inFootnotes = false) {
      if (node.type === "element") {
        inFootnotes ||= "dataFootnotes" in node.properties;
        if (!inFootnotes && /^h[1-6]$/.test(node.tagName)) {
          section += 1;
          node.properties.id ||= `article-section-${section}`;
          node.properties.dataArticleHeading = true;
        }
        const { id, href } = node.properties;
        if (typeof id === "string") ids.add(id);
        if (
          node.tagName === "a" &&
          typeof href === "string" &&
          href.startsWith("#")
        ) {
          fragmentLinks.push(node);
        }
      }

      if ("children" in node) {
        for (const child of node.children) visit(child, inFootnotes);
      }
    }

    visit(tree);

    // Sanitization prefixes IDs and ARIA references, while fragment hrefs keep their original values.
    for (const link of fragmentLinks) {
      const href = String(link.properties.href);
      const target = href.slice(1);
      if (!target) continue;

      const prefixedTarget = `${defaultSchema.clobberPrefix}${target}`;
      try {
        if (ids.has(decodeURIComponent(prefixedTarget))) {
          link.properties.href = `#${prefixedTarget}`;
        }
      } catch {
        // A literal percent sign can be part of an HTML ID.
        if (ids.has(prefixedTarget))
          link.properties.href = `#${prefixedTarget}`;
      }
    }
  };
}

const markdownComponents: Components = {
  pre: ({ children }) => <ArticleCodeBlock>{children}</ArticleCodeBlock>,
  p: ({ node, children }) => {
    const onlyChild =
      node?.children.length === 1 ? node.children[0] : undefined;
    const element = onlyChild?.type === "element" ? onlyChild : undefined;
    if (element?.tagName === "a") {
      const [text] = element.children;
      const href = element.properties.href;
      if (
        element.children.length === 1 &&
        text?.type === "text" &&
        typeof href === "string" &&
        (text.value === href ||
          (text.value.startsWith("www.") && href === `http://${text.value}`)) &&
        /^https?:\/\//i.test(href) &&
        URL.canParse(href)
      ) {
        return <ArticleLinkEmbed url={new URL(href)} />;
      }
    }

    return (
      <p data-image-only={element?.tagName === "img" ? "" : undefined}>
        {children}
      </p>
    );
  },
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
      className={`${styles.body} prose prose-h1:text-2xl prose-pre:p-0 prose-pre:rounded-md prose-pre:overflow-x-auto prose-pre:text-xs sm:prose-pre:text-sm prose-code:before:content-none prose-code:after:content-none prose-img:max-h-[600px] prose-img:mx-auto [&_:not(pre)>code]:bg-surface-tinted max-w-none wrap-break-word [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-xs [&_:not(pre)>code]:font-normal [&_pre>code]:block [&_pre>code]:overflow-x-auto [&_pre>code]:p-4!`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          rehypeRaw,
          [rehypeSanitize, articleHtmlSchema],
          rehypeHighlight,
          [rehypeKatex, { trust: false }],
          rehypeArticleHeadings,
        ]}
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
