import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import Container from "@/components/Container";
import { formatArticleDate, getArticle } from "@/lib/articles";
import Image from "next/image";
type Props = { params: Promise<{ slug: string }> };

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (article === null) {
    notFound();
  }

  return (
    <main>
      <Container size="sm" className="px-6 py-10">
        <article>
          <div>
            <div className="flex flex-col gap-10 mt-10 mb-20">
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-gray-900">
                  {article.title}
                </h1>
                {article.date && (
                  <time
                    dateTime={article.date}
                    className="text-sm text-gray-500"
                  >
                    {formatArticleDate(article.date)}
                  </time>
                )}
              </div>

              {article.thumbnailUrl && (
                <div className="flex-shrink-0">
                  <Image
                    src={article.thumbnailUrl}
                    alt=""
                    loading="lazy"
                    width={800}
                    height={600}
                    className="rounded-lg"
                  />
                </div>
              )}
            </div>
            <ArticleBody slug={article.slug} content={article.content} />
          </div>
        </article>
      </Container>
    </main>
  );
}
