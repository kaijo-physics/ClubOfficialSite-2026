import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

const parser = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw);

export function parseMarkdown(content) {
  return parser.runSync(parser.parse(content));
}

export function getDescription(content) {
  const paragraphs = [];
  visit(parseMarkdown(content), "element", (node) => {
    if (node.tagName !== "p") return;
    let text = "";
    visit(node, "text", (child) => {
      text += child.value;
    });
    text = text.replace(/\s+/g, " ").trim();
    if (text && !/^https?:\/\/\S+$/.test(text)) paragraphs.push(text);
  });
  return Array.from(paragraphs.join(" ")).slice(0, 120).join("");
}
