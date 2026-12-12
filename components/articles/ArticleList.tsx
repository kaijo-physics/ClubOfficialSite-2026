import type { ArticleSummary } from "@/lib/articles/types";
import ArticlePreview from "./ArticlePreview";

export default function ArticleList({
  articles,
}: {
  articles: ArticleSummary[];
}) {
  return (
    <div>
      {articles.length === 0 && (
        <p className="pt-8">公開されている記事はありません。</p>
      )}
      <ul className="divide-line divide-y">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticlePreview article={article} variant="row" />
          </li>
        ))}
      </ul>
    </div>
  );
}
