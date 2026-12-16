import { parse } from "parse5";

export type LinkPreview = {
  title?: string;
  image?: string;
};

export function readPageTitleAndImage(html: string, url: URL): LinkPreview {
  const document = parse(html);
  const page = document.childNodes.find((node) => node.nodeName === "html");
  if (!page || !("childNodes" in page)) {
    return {};
  }

  const head = page.childNodes.find((node) => node.nodeName === "head");
  if (!head || !("childNodes" in head)) {
    return {};
  }

  const metaTags = new Map<string, string>();
  let title: string | undefined;
  for (const node of head.childNodes) {
    if (!("tagName" in node)) {
      continue;
    }

    if (node.tagName === "meta") {
      const key = node.attrs
        .find(({ name }) => name === "property" || name === "name")
        ?.value.toLowerCase();
      const value = node.attrs
        .find(({ name }) => name === "content")
        ?.value.trim();
      if (key && value && !metaTags.has(key)) {
        metaTags.set(key, value);
      }
    } else if (node.tagName === "title") {
      title = node.childNodes
        .map((child) => ("value" in child ? child.value : ""))
        .join("")
        .trim();
    }
  }

  const previewTitle =
    metaTags.get("og:title") || metaTags.get("twitter:title") || title;
  return {
    title: previewTitle?.slice(0, 200),
    image: findPreviewImage(metaTags, url),
  };
}

function findPreviewImage(metaTags: Map<string, string>, url: URL) {
  const imageTags = [
    "og:image:secure_url",
    "og:image",
    "og:image:url",
    "twitter:image",
  ];
  for (const key of imageTags) {
    const value = metaTags.get(key);
    if (!value || !URL.canParse(value, url)) {
      continue;
    }

    const image = new URL(value, url);
    if (
      image.protocol !== "https:" ||
      image.username ||
      image.password ||
      image.port
    ) {
      continue;
    }
    return image.href;
  }
}
