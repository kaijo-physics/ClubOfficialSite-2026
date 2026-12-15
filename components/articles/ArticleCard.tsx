import Link from "next/link";

import type { ArticleSummary } from "@/lib/articles/types";
import { getArticleUrl } from "@/lib/articles/urls";

import ArticleDate from "./ArticleDate";
import ArticleThumbnail from "./ArticleThumbnail";

export default function ArticleCard({
  article,
  compactOnMobile,
}: {
  article: ArticleSummary;
  compactOnMobile: boolean;
}) {
  return (
    <Link
      href={getArticleUrl(article.slug)}
      className={`group text-heading flex gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${
        compactOnMobile
          ? "min-w-0 items-center rounded-md py-4 sm:h-full sm:flex-col sm:items-stretch sm:py-0"
          : "h-full flex-col"
      }`}
    >
      <div
        className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md ${compactOnMobile ? "bg-surface-tinted w-1/3 shrink-0 sm:w-full" : ""}`}
      >
        <ArticleThumbnail src={article.thumbnailUrl} />
      </div>
      <div
        className={`flex flex-col gap-1 ${compactOnMobile ? "min-w-0 flex-1 sm:flex-initial" : ""}`}
      >
        <ArticleDate
          draft={article.draft}
          date={article.date}
          className="text-xs"
        />
        <h3 className="group-hover:decoration-heading group-focus-visible:decoration-heading group-active:decoration-heading line-clamp-2 font-bold wrap-anywhere underline decoration-transparent decoration-[0.8px] underline-offset-4 transition-colors duration-300 sm:text-lg">
          {article.title}
        </h3>
      </div>
    </Link>
  );
}
