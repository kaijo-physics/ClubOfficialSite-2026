import ArticleList, {
  ArticleListTitle,
} from "@/components/articles/ArticleList";
import { listArticles } from "@/lib/articles/article-files";

import { ARTICLE_LIST_URL } from "@/lib/articles/urls";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  ARTICLE_LIST_URL,
  "記事一覧",
  "海城中高物理部の活動記録や作品紹介を新しい順に掲載しています。",
);

export default async function ArticleListPage() {
  const articles = await listArticles();

  return (
    <section className="border-line bg-surface -mx-2 max-w-5xl overflow-hidden border-y px-6 pt-16 pb-12 sm:mx-0 sm:rounded-3xl sm:border-x sm:px-12">
      <ArticleListTitle variant="archive" />
      <ArticleList articles={articles} />
    </section>
  );
}
