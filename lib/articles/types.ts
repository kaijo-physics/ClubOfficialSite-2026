export type ArticleSummary = {
  slug: string;
  draft: boolean;
  title: string;
  date?: string;
  thumbnailUrl?: string;
};

export type Article = ArticleSummary & {
  content: string;
};
