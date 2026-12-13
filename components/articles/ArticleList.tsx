import type { ArticleSummary } from "@/lib/articles/types";
import ArticlePreview from "./ArticlePreview";

export default function ArticleList({
  articles,
}: {
  articles: ArticleSummary[];
}) {
  if (articles.length === 0) {
    return <p className="pt-6 sm:pt-8">公開されている記事はありません。</p>;
  }

  return (
    <ul className="max-sm:divide-line max-sm:divide-y sm:grid sm:grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] sm:gap-x-6 sm:gap-y-10 sm:pt-8">
      {articles.map((article) => (
        <li key={article.slug} className="min-w-0">
          <ArticlePreview article={article} variant="archive" />
        </li>
      ))}
    </ul>
  );
}
