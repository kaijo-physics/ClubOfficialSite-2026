import { notFound } from "next/navigation";
import { ArticleBody } from "./ArticleBody";
import Container from "@/components/Container";
import { formatArticleDate, getPublishedArticle } from "@/lib/articles";
import Image from "next/image";
type ArticleDetailPageProps = { params: Promise<{ slug: string }> };

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const article = await getPublishedArticle((await params).slug);
  if (article === null) {
    notFound();
  }

  return (
    <Container size="md" className="px-4 py-4">
      <article className="rounded-3xl border border-mist-800 bg-white px-8 py-16 lg:px-16">
        <div>
          <div className="mb-20 flex flex-col gap-10">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold text-mist-800">
                {article.title}
              </h1>
              {article.date && (
                <time dateTime={article.date} className="text-sm text-mist-500">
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
  );
}
