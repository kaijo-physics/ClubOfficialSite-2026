import { notFound } from "next/navigation";
import { cache } from "react";
import { LuArrowLeft as ArrowLeft } from "react-icons/lu";

import ArticleDate from "@/components/articles/ArticleDate";
import Button from "@/components/ui/Button";
import { getArticle } from "@/lib/articles/article-files";

import ArticleBody from "./_components/ArticleBody";
import TableOfContents from "./_components/TableOfContents";

const ARTICLE_BODY_ID = "article-body";
const ARTICLE_HEADER_ID = "article-header";
const getPageArticle = cache(async (slug: string) => {
  const article = await getArticle(slug);
  if (!article) {
    notFound();
  }
  return article;
});

export default async function ArticlePage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getPageArticle(slug);

  return (
    <div className="relative">
      <article className="border-line bg-surface -mx-2 flex max-w-[818px] flex-col gap-12 overflow-hidden border-y px-6 pt-16 pb-12 sm:mx-0 sm:rounded-3xl sm:border-x md:px-12">
        <header
          id={ARTICLE_HEADER_ID}
          className="border-line text-heading flex flex-col gap-2 border-b pb-4"
        >
          <ArticleDate
            draft={article.draft}
            date={article.date}
            className="text-sm"
          />
          <h1 className="text-heading text-3xl font-bold">{article.title}</h1>
        </header>
        <ArticleBody
          id={ARTICLE_BODY_ID}
          slug={article.slug}
          content={article.content}
        />
        <footer className="border-line flex justify-center border-t pt-12">
          <Button
            href={ARTICLE_LIST_URL}
            className="w-full sm:min-h-12 sm:w-fit sm:min-w-80 sm:text-base"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            記事一覧に戻る
          </Button>
        </footer>
      </article>
      <TableOfContents
        key={article.slug}
        bodyId={ARTICLE_BODY_ID}
        headerId={ARTICLE_HEADER_ID}
      />
    </div>
  );
}
