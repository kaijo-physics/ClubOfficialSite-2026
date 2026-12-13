import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import ArticleBody from "./_components/ArticleBody";
import ArticleTableOfContents from "./_components/ArticleTableOfContents";
import Button from "@/components/ui/Button";
import ArticleDate from "@/components/articles/ArticleDate";
import { getPublishedArticle } from "@/lib/articles/repository";

const bodyId = "article-body";
const headerId = "article-header";

export default async function ArticleDetailPage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (article === null) {
    notFound();
  }

  return (
    <div className="relative">
      <article className="border-line bg-surface -mx-2 max-w-[860px] overflow-hidden border-y px-6 py-12 sm:mx-0 sm:rounded-3xl sm:border-x md:p-12">
        <div className="flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-col gap-6 sm:gap-8">
            <header
              id={headerId}
              className="border-line text-heading flex flex-col gap-2 border-b pb-4 sm:pb-6"
            >
              <ArticleDate date={article.date} className="text-sm" />
              <h1 className="text-heading text-3xl font-bold">
                {article.title}
              </h1>
            </header>
            <ArticleBody
              id={bodyId}
              slug={article.slug}
              content={article.content}
            />
          </div>
          <footer className="border-line flex justify-center border-t pt-10">
            <Button
              href="/articles"
              variant="secondary"
              className="justify-center max-sm:w-full sm:min-h-12 sm:min-w-80 sm:text-base"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              記事一覧に戻る
            </Button>
          </footer>
        </div>
      </article>
      <ArticleTableOfContents
        key={article.slug}
        bodyId={bodyId}
        headerId={headerId}
      />
    </div>
  );
}
