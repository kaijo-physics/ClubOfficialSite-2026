import ArticleList, {
  ArticleListTitle,
} from "@/components/articles/ArticleList";
import { listPublishedArticles } from "@/lib/articles/repository";

export default async function ArticleListPage() {
  const articles = await listPublishedArticles();

  return (
    <section className="border-line bg-surface -mx-2 max-w-5xl overflow-hidden border-y px-6 pt-16 pb-12 sm:mx-0 sm:rounded-3xl sm:border-x sm:px-12">
      <ArticleListTitle variant="archive" />
      <ArticleList articles={articles} />
    </section>
  );
}
