import ArticleList from "@/components/articles/ArticleList";
import { listPublishedArticles } from "@/lib/articles/repository";

export default async function ArticleListPage() {
  const articles = await listPublishedArticles();

  return (
    <section className="border-line bg-surface rounded-3xl border px-6 py-14 sm:px-12 sm:py-16 max-w-4xl">
      <div className="border-line flex flex-col gap-1 border-b pb-6 sm:pb-8">
        <h1 className="text-heading text-4xl font-black">Articles</h1>
        <p className="text-muted text-sm">記事一覧</p>
      </div>
      <ArticleList articles={articles} />
    </section>
  );
}
