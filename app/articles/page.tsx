import ArticleList from "@/components/ArticleList";
import { listPublishedArticles } from "@/lib/articles";

export default async function ArticleListPage() {
  const articles = await listPublishedArticles();

  return (
    <section>
      <h1>記事一覧</h1>
      <ArticleList articles={articles} />
    </section>
  );
}
