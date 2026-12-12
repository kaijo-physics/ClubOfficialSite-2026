import { notFound } from "next/navigation";
import ArticleBody from "./_components/ArticleBody";
import ArticleDate from "@/components/articles/ArticleDate";
import { getPublishedArticle } from "@/lib/articles/repository";

export default async function ArticleDetailPage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (article === null) {
    notFound();
  }

  return (
    <article className="border-line bg-surface flex flex-col gap-10 overflow-hidden rounded-3xl border px-6 py-14 sm:max-w-4xl sm:gap-12 sm:px-12 sm:py-16">
      <div className="border-line text-heading flex flex-col gap-2 border-b pb-8">
        <ArticleDate date={article.date} className="text-sm" />
        <h1 className="text-heading text-3xl font-bold">{article.title}</h1>
      </div>
      <ArticleBody slug={article.slug} content={article.content} />
    </article>
  );
}
