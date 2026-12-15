import "server-only";

import {
  ARTICLES_FOLDER,
  readArticle,
  readFolderIfExists,
} from "./read-article.mjs";
import type { Article, ArticleSummary } from "./types";
import { getArticleImageUrl } from "./urls";

export async function getArticle(
  slug: string,
  includeDrafts = process.env.NODE_ENV === "development",
): Promise<Article | null> {
  const article = await readArticle(slug, { includeDrafts });
  if (!article) {
    return null;
  }

  const { title, date, thumbnail, content } = article;
  return {
    slug,
    title,
    draft: article.draft,
    date: typeof date === "string" ? date : undefined,
    thumbnailUrl: getArticleImageUrl(slug, thumbnail),
    content,
  };
}

/** 表示対象の記事の概要を、新着順に返す。 */
export async function listArticles(
  includeDrafts = process.env.NODE_ENV === "development",
): Promise<ArticleSummary[]> {
  const folderContents = await readFolderIfExists(ARTICLES_FOLDER);
  if (!folderContents) {
    return [];
  }

  const articles = await Promise.all(
    folderContents
      .filter((entry) => entry.isDirectory())
      .map((entry) => getArticle(entry.name, includeDrafts)),
  );

  return articles
    .filter((article) => article !== null)
    .map(({ slug, title, date, draft, thumbnailUrl }) => ({
      slug,
      title,
      date,
      draft,
      thumbnailUrl,
    }))
    .sort(sortByNewestDate);
}

function sortByNewestDate(first: ArticleSummary, second: ArticleSummary) {
  const dateOrder = (second.date ?? "").localeCompare(first.date ?? "");
  return dateOrder || first.slug.localeCompare(second.slug);
}
