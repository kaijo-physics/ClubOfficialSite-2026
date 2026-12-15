import Link from "next/link";

import type { ArticleSummary } from "@/lib/articles/types";
import { ARTICLE_LIST_URL } from "@/lib/articles/urls";

import ArticleCard from "./ArticleCard";

const listClasses = {
  home: "grid grid-cols-1 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 sm:grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))]",
  archive:
    "divide-line divide-y sm:divide-y-0 sm:grid sm:gap-x-6 sm:gap-y-8 sm:pt-8 sm:grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))]",
};

type ListVariant = keyof typeof listClasses;

export default function ArticleList({
  articles,
  variant = "archive",
}: {
  articles: ArticleSummary[];
  variant?: ListVariant;
}) {
  if (articles.length === 0) {
    return (
      <p className={variant === "archive" ? "pt-6 sm:pt-8" : undefined}>
        公開されている記事はありません。
      </p>
    );
  }

  return (
    <ul className={listClasses[variant]}>
      {articles.map((article) => (
        <li key={article.slug} className="min-w-0">
          <ArticleCard
            article={article}
            compactOnMobile={variant === "archive"}
          />
        </li>
      ))}
    </ul>
  );
}

export function ArticleListTitle({ variant }: { variant: ListVariant }) {
  const isHomePage = variant === "home";
  const Heading = isHomePage ? "h2" : "h1";

  return (
    <div className="border-line flex flex-col gap-2 border-b pb-4 sm:pb-6">
      <Heading
        id={isHomePage ? "home-articles" : undefined}
        className="text-heading text-4xl font-black"
      >
        {isHomePage ? (
          <Link
            href={ARTICLE_LIST_URL}
            className="hover:decoration-heading focus-visible:decoration-heading active:decoration-heading underline decoration-transparent decoration-[0.8px] underline-offset-4 transition-colors duration-300"
          >
            Articles
          </Link>
        ) : (
          "Articles"
        )}
      </Heading>
      <p className="text-muted text-sm">{isHomePage ? "記事" : "記事一覧"}</p>
    </div>
  );
}
