import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import ArticleBody from "./_components/ArticleBody";
import ArticleTableOfContents from "./_components/ArticleTableOfContents";
import Button from "@/components/ui/Button";
import ArticleDate from "@/components/articles/ArticleDate";
import { getPublishedArticle } from "@/lib/articles/repository";

const bodyId = "article-body";

export default async function ArticleDetailPage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (article === null) {
    notFound();
  }

  return (
    <div className="relative sm:max-w-4xl">
      <div className="absolute inset-y-0 right-full mr-6 hidden w-max min-[1440px]:block">
        <div className="sticky top-8">
          <Button href="/articles" variant="secondary">
            <ArrowLeft aria-hidden="true" size={16} />
            記事一覧に戻る
          </Button>
        </div>
      </div>
      <article className="border-line bg-surface -mx-2 flex flex-col gap-10 overflow-hidden border-y px-6 py-14 sm:mx-0 sm:gap-12 sm:rounded-3xl sm:border-x sm:px-12 sm:py-16">
        <div className="border-line text-heading flex flex-col gap-2 border-b pb-12">
          <ArticleDate date={article.date} className="text-sm" />
          <h1 className="text-heading text-3xl font-bold">{article.title}</h1>
        </div>
        <ArticleBody
          id={bodyId}
          slug={article.slug}
          content={article.content}
        />
      </article>
      <ArticleTableOfContents key={article.slug} bodyId={bodyId} />
    </div>
  );
}
