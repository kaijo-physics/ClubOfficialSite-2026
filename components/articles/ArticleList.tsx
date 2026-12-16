import Link from "next/link";

import type { ArticleSummary } from "@/lib/articles/types";
import { getArticleUrl } from "@/lib/articles/urls";

import ArticleDate from "./ArticleDate";
import ArticleThumbnail from "./ArticleThumbnail";

// 640px以上では、どちらのページも同じカードを並べる。
const desktopGrid =
  "sm:grid sm:grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] sm:gap-x-6 sm:gap-y-10";
const mobileStyles = {
  card: {
    list: "grid grid-cols-1 gap-y-8",
    card: "h-full flex-col",
    image: "w-full",
    text: "w-full",
    title: "text-lg",
  },
  list: {
    list: "divide-line divide-y sm:divide-y-0",
    card: "min-w-0 items-center rounded-md py-4 sm:h-full sm:flex-col sm:items-stretch sm:py-0",
    image: "bg-surface-tinted w-3/7 shrink-0 sm:w-full",
    text: "min-w-0 flex-1 sm:flex-initial",
    title: "text-base sm:text-lg",
  },
};

type ArticleListProps = {
  articles: ArticleSummary[];
  mobileLayout: keyof typeof mobileStyles;
};

export default function ArticleList({
  articles,
  mobileLayout,
}: ArticleListProps) {
  if (articles.length === 0) {
    return <p>公開されている記事はありません。</p>;
  }

  const styles = mobileStyles[mobileLayout];

  return (
    <ul className={`${desktopGrid} ${styles.list}`}>
      {articles.map(({ slug, title, thumbnailUrl, date, draft }) => (
        <li key={slug} className="min-w-0">
          <Link
            href={getArticleUrl(slug)}
            className={`group text-heading flex gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${styles.card}`}
          >
            <ArticleThumbnail src={thumbnailUrl} className={styles.image} />
            <div className={`flex flex-col gap-1 ${styles.text}`}>
              <h3
                className={`link-underline line-clamp-2 font-semibold wrap-anywhere ${styles.title}`}
              >
                {title}
              </h3>
              <ArticleDate date={date} draft={draft} className="text-xs" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
