import ArticleList from "@/components/articles/ArticleList";
import { listPublishedArticles } from "@/lib/articles/repository";

export default async function ArticleListPage() {
  const articles = await listPublishedArticles();

  return (
    <section className="border-line bg-surface -mx-2 max-w-5xl overflow-hidden border-y px-6 py-12 sm:mx-0 sm:rounded-3xl sm:border md:p-12">
      <div className="border-line flex flex-col gap-2 border-b pb-4 sm:pb-6">
        <h1 className="text-heading text-4xl font-black">Articles</h1>
        <p className="text-muted text-sm">記事一覧</p>
      </div>
      <ArticleList articles={articles} />
    </section>
  );
}
