import "server-only";

import { Resolver } from "node:dns/promises";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP } from "node:net";
import { unstable_cache } from "next/cache";
import { parse } from "parse5";

const resolver = new Resolver({ timeout: 1200, tries: 1 });
const nonPublicAddresses = new BlockList();
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 3],
] as const) {
  nonPublicAddresses.addSubnet(address, prefix);
}
nonPublicAddresses.addAddress("168.63.129.16");

const maxHtmlBytes = 256 * 1024;
const redirectStatuses = new Set([301, 302, 303, 307, 308]);

type LinkPreview = {
  title?: string;
  image?: string;
};

async function resolvePublicAddress(url: URL) {
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    isIP(url.hostname) ||
    !url.hostname.includes(".")
  ) {
    return;
  }

  const addresses = await resolver.resolve4(url.hostname);
  return addresses.find((address) => !nonPublicAddresses.check(address));
}

async function readPage(
  url: URL,
  redirectsLeft = 2,
): Promise<{ html: string; url: URL } | undefined> {
  const address = await resolvePublicAddress(url);
  if (!address) return;

  // Pin the connection to the vetted DNS result, including on every redirect.
  const request = url.protocol === "https:" ? httpsRequest : httpRequest;
  const response = await new Promise<import("node:http").IncomingMessage>(
    (resolve, reject) => {
      request(
        url,
        {
          family: 4,
          agent: false,
          signal: AbortSignal.timeout(3000),
          lookup: (_hostname, _options, callback) => callback(null, address, 4),
          headers: { Accept: "text/html, application/xhtml+xml" },
        },
        resolve,
      )
        .on("error", reject)
        .end();
    },
  );

  const status = response.statusCode ?? 0;
  if (redirectStatuses.has(status)) {
    const location = response.headers.location;
    response.destroy();
    if (location && redirectsLeft > 0) {
      return readPage(new URL(location, url), redirectsLeft - 1);
    }
    return;
  }

  const contentType = response.headers["content-type"] ?? "";
  if (
    status < 200 ||
    status >= 300 ||
    !/^(text\/html|application\/xhtml\+xml)(?:\s*;|$)/i.test(contentType)
  ) {
    response.destroy();
    return;
  }

  const charset = /charset\s*=\s*["']?([\w-]+)/i.exec(contentType)?.[1];
  let decoder: TextDecoder;
  try {
    decoder = new TextDecoder(charset);
  } catch {
    decoder = new TextDecoder();
  }

  let html = "";
  let remaining = maxHtmlBytes;
  for await (const chunk of response as AsyncIterable<Buffer>) {
    html += decoder.decode(chunk.subarray(0, remaining), { stream: true });
    remaining -= chunk.byteLength;
    if (remaining <= 0 || /<\/head\s*>/i.test(html)) break;
  }
  return { html: html + decoder.decode(), url };
}

function readLinkMetadata(html: string, url: URL): LinkPreview {
  const document = parse(html);
  const page = document.childNodes.find((node) => node.nodeName === "html");
  if (!page || !("childNodes" in page)) return {};

  const head = page.childNodes.find((node) => node.nodeName === "head");
  if (!head || !("childNodes" in head)) return {};

  const meta = new Map<string, string>();
  let title: string | undefined;
  for (const node of head.childNodes) {
    if (!("tagName" in node)) continue;

    if (node.tagName === "meta") {
      const key = node.attrs
        .find(({ name }) => name === "property" || name === "name")
        ?.value.toLowerCase();
      const value = node.attrs
        .find(({ name }) => name === "content")
        ?.value.trim();
      if (key && value && !meta.has(key)) meta.set(key, value);
    } else if (node.tagName === "title") {
      title = node.childNodes
        .map((child) => ("value" in child ? child.value : ""))
        .join("")
        .trim();
    }
  }

  const image = [
    meta.get("og:image:secure_url"),
    meta.get("og:image"),
    meta.get("og:image:url"),
    meta.get("twitter:image"),
  ]
    .flatMap((value) =>
      value && URL.canParse(value, url) ? [new URL(value, url)] : [],
    )
    .find(
      (candidate) =>
        candidate.protocol === "https:" &&
        !candidate.username &&
        !candidate.password &&
        !candidate.port,
    );

  return {
    title: (meta.get("og:title") || meta.get("twitter:title") || title)?.slice(
      0,
      200,
    ),
    image: image?.href,
  };
}

export const getLinkPreview = unstable_cache(
  async (href: string): Promise<LinkPreview> => {
    try {
      const page = await readPage(new URL(href));
      if (!page) return {};

      const preview = readLinkMetadata(page.html, page.url);
      if (preview.image) {
        const imageUrl = new URL(preview.image);
        const sameHost = imageUrl.hostname === page.url.hostname;
        if (
          !sameHost &&
          !(await resolvePublicAddress(imageUrl).catch(() => undefined))
        ) {
          return { title: preview.title };
        }
      }
      return preview;
    } catch {
      return {};
    }
  },
  ["article-link-preview"],
  { revalidate: 3600 },
);
