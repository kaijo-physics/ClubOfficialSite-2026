import type { Element, Root, RootContent } from "hast";
import { defaultUrlTransform, type Options } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

import { getArticleImageUrl } from "@/lib/articles/urls";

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
  // 画像は img レンダラーと記事内画像の URL 変換を通す。
  tagNames: [
    ...(defaultSchema.tagNames ?? []).filter(
      (name) => name !== "picture" && name !== "source",
    ),
    "iframe",
  ],
  strip: [...(defaultSchema.strip ?? []), "style", "object", "embed"],
};

const remarkPlugins: Options["remarkPlugins"] = [remarkGfm, remarkMath];

// 埋め込みHTMLを解析・サニタイズしてから、コード・数式・見出しを加工する。
const rehypePlugins: Options["rehypePlugins"] = [
  rehypeRaw,
  [rehypeSanitize, articleHtmlSchema],
  rehypeHighlight,
  [rehypeKatex, { trust: false }],
  prepareArticleHeadings,
];

export function getMarkdownSettings(slug: string): Options {
  return {
    remarkPlugins,
    rehypePlugins,
    urlTransform(url, key, node) {
      if (node.tagName === "img" && key === "src") {
        return getArticleImageUrl(slug, url) ?? defaultUrlTransform(url);
      }
      return defaultUrlTransform(url);
    },
  };
}

function prepareArticleHeadings() {
  return (tree: Root) => {
    let headingNumber = 0;
    const elementIds = new Set<string>();
    const pageLinks: Element[] = [];

    function visit(node: Root | RootContent, isInFootnotes = false) {
      if (node.type === "element") {
        isInFootnotes ||= "dataFootnotes" in node.properties;
        if (!isInFootnotes && /^h[1-6]$/.test(node.tagName)) {
          headingNumber += 1;
          node.properties.id ||= `article-section-${headingNumber}`;
          node.properties.dataArticleHeading = true;
        }
        const { id, href } = node.properties;
        if (typeof id === "string") {
          elementIds.add(id);
        }
        if (
          node.tagName === "a" &&
          typeof href === "string" &&
          href.startsWith("#")
        ) {
          pageLinks.push(node);
        }
      }

      if ("children" in node) {
        for (const child of node.children) {
          visit(child, isInFootnotes);
        }
      }
    }

    visit(tree);

    // サニタイズで付いた ID の接頭辞を、対応するページ内リンクにも付ける。
    for (const link of pageLinks) {
      const href = String(link.properties.href);
      const targetId = href.slice(1);
      if (!targetId) {
        continue;
      }

      const prefixedId = `${articleHtmlSchema.clobberPrefix}${targetId}`;
      let decodedId = prefixedId;
      try {
        decodedId = decodeURIComponent(prefixedId);
      } catch {
        // ID に % がそのまま含まれる場合は、元の値で照合する。
      }
      if (elementIds.has(decodedId)) {
        link.properties.href = `#${prefixedId}`;
      }
    }
  };
}
