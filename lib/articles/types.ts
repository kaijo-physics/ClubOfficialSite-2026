export type ArticleSummary = {
  slug: string;
  title: string;
  date?: string;
  thumbnailUrl?: string;
};

export type Article = ArticleSummary & {
  content: string;
};
