import ArticleList from "@/components/articles/ArticleList";
import { listPublishedArticles } from "@/lib/articles/repository";

export default async function ArticleListPage() {
  const articles = await listPublishedArticles();

  return (
    <section className="border-line bg-surface max-w-5xl rounded-3xl border px-6 pt-16 pb-12 sm:px-12">
      <div className="border-line flex flex-col gap-1 border-b pb-4 sm:pb-6">
        <h1 className="text-heading text-4xl font-black">Articles</h1>
        <p className="text-muted text-sm">記事一覧</p>
      </div>
      <ArticleList articles={articles} />
    </section>
  );
}
