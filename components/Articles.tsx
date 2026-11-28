import Link from "next/link";
import Image from "next/image";
import { formatArticleDate, getAllArticles } from "@/lib/articles";

export default async function ArticlesPage() {
  const articles = await getAllArticles();
  return (
    <div>
      {articles.length === 0 && <p>公開されている記事はありません。</p>}
      <ul className="flex flex-col gap-6">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${encodeURIComponent(article.slug)}`}
            className="block min-w-0 "
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="h-24 w-32 shrink-0 bg-gray-200 sm:h-32 sm:w-48 rounded-lg overflow-hidden">
                {article.thumbnailUrl ? (
                  <Image
                    className="h-full w-full object-cover"
                    src={article.thumbnailUrl}
                    alt=""
                    width={400}
                    height={300}
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full text-center items-center flex justify-center text-xs text-gray-500">
                    No Image
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="break-words text-lg font-bold">{article.title}</h3>
                {article.date && (
                  <p className="text-sm text-gray-400">
                    {formatArticleDate(article.date)}
                  </p>
                )}
                {article.summary && (
                  <p className="break-words text-xs text-gray-500">{article.summary}</p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </ul>
    </div>
  );
}
