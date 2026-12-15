import "server-only";

import { Resolver } from "node:dns/promises";
import { request as httpRequest, type IncomingMessage } from "node:http";
import { request as httpsRequest } from "node:https";
import { BlockList, isIP } from "node:net";

import { unstable_cache } from "next/cache";
import { parse } from "parse5";

const dnsResolver = new Resolver({ timeout: 1200, tries: 1 });
const blockedIpAddresses = new BlockList();
for (const [ipAddress, prefixLength] of [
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
  blockedIpAddresses.addSubnet(ipAddress, prefixLength);
}
blockedIpAddresses.addAddress("168.63.129.16");

const MAX_HTML_BYTES = 256 * 1024;
const REDIRECT_CODES = new Set([301, 302, 303, 307, 308]);

type LinkPreview = {
  title?: string;
  image?: string;
};

async function findPublicIp(url: URL) {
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

  const ipAddresses = await dnsResolver.resolve4(url.hostname);
  return ipAddresses.find((ipAddress) => !blockedIpAddresses.check(ipAddress));
}

async function readPage(
  url: URL,
  redirectsLeft = 2,
): Promise<{ html: string; url: URL } | undefined> {
  const ipAddress = await findPublicIp(url);
  if (!ipAddress) {
    return;
  }

  const response = await requestPage(url, ipAddress);
  const statusCode = response.statusCode ?? 0;
  if (REDIRECT_CODES.has(statusCode)) {
    const redirectUrl = response.headers.location;
    response.destroy();
    if (redirectUrl && redirectsLeft > 0) {
      return readPage(new URL(redirectUrl, url), redirectsLeft - 1);
    }
    return;
  }

  const contentType = response.headers["content-type"] ?? "";
  if (
    statusCode < 200 ||
    statusCode >= 300 ||
    !/^(text\/html|application\/xhtml\+xml)(?:\s*;|$)/i.test(contentType)
  ) {
    response.destroy();
    return;
  }

  return { html: await readPageHead(response, contentType), url };
}

function requestPage(url: URL, ipAddress: string) {
  // リダイレクト先も毎回検証し、確認済みの IP に接続する。
  const request = url.protocol === "https:" ? httpsRequest : httpRequest;
  return new Promise<IncomingMessage>((resolve, reject) => {
    request(
      url,
      {
        family: 4,
        agent: false,
        signal: AbortSignal.timeout(3000),
        lookup: (_hostname, _options, callback) => callback(null, ipAddress, 4),
        headers: { Accept: "text/html, application/xhtml+xml" },
      },
      resolve,
    )
      .on("error", reject)
      .end();
  });
}

async function readPageHead(response: IncomingMessage, contentType: string) {
  const charset = /charset\s*=\s*["']?([\w-]+)/i.exec(contentType)?.[1];
  let decoder: TextDecoder;
  try {
    decoder = new TextDecoder(charset);
  } catch {
    decoder = new TextDecoder();
  }

  let html = "";
  let bytesLeft = MAX_HTML_BYTES;
  for await (const chunk of response as AsyncIterable<Buffer>) {
    html += decoder.decode(chunk.subarray(0, bytesLeft), { stream: true });
    bytesLeft -= chunk.byteLength;
    if (bytesLeft <= 0 || /<\/head\s*>/i.test(html)) {
      break;
    }
  }
  return html + decoder.decode();
}

function readPageTitleAndImage(html: string, url: URL): LinkPreview {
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

export const getLinkPreview = unstable_cache(
  async (href: string): Promise<LinkPreview> => {
    try {
      const page = await readPage(new URL(href));
      if (!page) {
        return {};
      }

      const preview = readPageTitleAndImage(page.html, page.url);
      if (!preview.image) {
        return preview;
      }

      const imageUrl = new URL(preview.image);
      if (imageUrl.hostname === page.url.hostname) {
        return preview;
      }

      const ipAddress = await findPublicIp(imageUrl).catch(() => undefined);
      return ipAddress ? preview : { title: preview.title };
    } catch {
      return {};
    }
  },
  ["article-link-preview"],
  { revalidate: 3600 },
);
