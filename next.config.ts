import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    "/articles/*": ["./content/articles/*/*.md"],
  },
  outputFileTracingExcludes: {
    "/*": [
      "./content/articles/**/*.{png,jpg,jpeg,webp,gif,avif}",
      "./public/article-assets/**/*",
    ],
  },
};

export default nextConfig;
