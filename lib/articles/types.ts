export type Article = {
  slug: string;
  draft: boolean;
  title: string;
  description?: string;
  date?: string;
  thumbnailUrl?: string;
  content: string;
};

export type ArticleSummary = Omit<Article, "content">;
