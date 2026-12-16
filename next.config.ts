import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// スマホからの開発確認用に、このPCのプライベートIPv4アドレスだけを追加する。
function getLanAddresses() {
  return Object.values(networkInterfaces()).flatMap((entries) =>
    (entries ?? [])
      .filter(
        ({ family, internal, address }) =>
          family === "IPv4" &&
          !internal &&
          /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address),
      )
      .map(({ address }) => address),
  );
}

const nextConfig: NextConfig = {
  images: {
    // 本文画像には同名での差し替えを識別するクエリを付ける。
    localPatterns: [
      { pathname: "/article-assets/**" },
      { pathname: "/**", search: "" },
    ],
  },
  allowedDevOrigins:
    process.env.NODE_ENV === "development" ? getLanAddresses() : [],
  async rewrites() {
    if (process.env.NODE_ENV !== "development") {
      return [];
    }
    // 本番ビルドの画像が残っていても、開発中は原本を優先する。
    return {
      beforeFiles: [
        {
          source: "/article-assets/:path*",
          destination: "/dev-images/:path*",
        },
      ],
    };
  },
  outputFileTracingIncludes: {
    "/articles/*": ["./content/articles/*/*.md", "./.article-image-manifest.json"],
  },
  outputFileTracingExcludes: {
    "/*": [
      "./content/articles/**/*.{png,jpg,jpeg,webp,gif,avif}",
      "./public/article-assets/**/*",
    ],
  },
};

export default nextConfig;
