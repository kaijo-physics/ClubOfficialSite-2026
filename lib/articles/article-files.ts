import "server-only";

import { getArticleSlugs } from "./files.ts";
import { readArticle, type ArticleSource } from "./read-article.ts";
import type { Article, ArticleSummary } from "./types";
import { getArticleImageUrl } from "./urls.ts";

async function readVisibleArticle(slug: string) {
  const article = await readArticle(slug);
  if (article?.draft && process.env.NODE_ENV !== "development") return null;
  return article;
}

function toSummary(article: ArticleSource): ArticleSummary {
  const { slug, title, description, draft, date, thumbnail } = article;
  return {
    slug,
    title,
    description,
    draft,
    date,
    thumbnailUrl: getArticleImageUrl(slug, thumbnail),
  };
}

export async function getArticle(slug: string): Promise<Article | null> {
  const article = await readVisibleArticle(slug);
  return article && { ...toSummary(article), content: article.content };
}

/** 読み込みが終わった記事から本文を手放し、一覧には概要だけを残す。 */
export async function listArticles(): Promise<ArticleSummary[]> {
  const slugs = await getArticleSlugs({ allowMissing: true });
  const summaries = await Promise.all(
    slugs.map(async (slug) => {
      const article = await readVisibleArticle(slug);
      return article && toSummary(article);
    }),
  );
  return summaries.filter((article) => article !== null).sort(sortByNewestDate);
}

function sortByNewestDate(first: ArticleSummary, second: ArticleSummary) {
  const firstDate = first.date ?? "";
  const secondDate = second.date ?? "";
  if (firstDate === secondDate) return first.slug.localeCompare(second.slug);
  return secondDate.localeCompare(firstDate);
}
