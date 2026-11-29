import Link from "next/link";
import Image from "next/image";
import { formatArticleDate, type Article } from "@/lib/articles";

export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div>
      {articles.length === 0 && <p>公開されている記事はありません。</p>}
      <ul className="flex flex-col gap-6">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/articles/${encodeURIComponent(article.slug)}`}
              className="group block min-w-0"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-md border border-mist-800 bg-zinc-200 sm:h-32 sm:w-48">
                  {article.thumbnailUrl ? (
                    <Image
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                      src={article.thumbnailUrl}
                      alt=""
                      width={400}
                      height={300}
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-center text-xs text-zinc-500">
                      No Image
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="duration text-lg font-bold break-words underline decoration-transparent decoration-[0.8px] underline-offset-4 duration-300 group-hover:decoration-mist-800">
                    {article.title}
                  </h3>
                  {article.date && (
                    <p className="text-sm font-[300] text-mist-800">
                      {formatArticleDate(article.date)}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
