import PageContainer from "@/components/ui/PageContainer";
import { listArticles } from "@/lib/articles/article-files";
import { ARTICLE_LIST_URL } from "@/lib/articles/urls";
import { pageMetadata } from "@/lib/metadata";

import ArticlePages from "./ArticlePages";

export const metadata = pageMetadata(ARTICLE_LIST_URL, "記事一覧");

export default async function ArticleListPage() {
  const articles = await listArticles();
  return (
    <PageContainer>
      <section className="border-line bg-surface flex flex-col overflow-hidden border-y px-6 pt-16 pb-12 sm:rounded-3xl sm:border-x sm:px-8 md:px-12">
        <ArticlePages articles={articles} />
      </section>
    </PageContainer>
  );
}
