const ARTICLES_PER_PAGE = 30;

export function getPageCount(articleCount: number) {
  // 記事がまだないときも、一覧の先頭ページは表示する。
  return Math.max(1, Math.ceil(articleCount / ARTICLES_PER_PAGE));
}

export function restorePage(saved: string, pageCount: number) {
  const page = Number(saved);
  return Number.isInteger(page) && page > 0 && page <= pageCount ? page : 1;
}

export function getArticlePage<T>(articles: T[], page: number) {
  const start = (page - 1) * ARTICLES_PER_PAGE;
  return articles.slice(start, start + ARTICLES_PER_PAGE);
}

// スマホでも1行に収まるよう、現在のページを中心に最大5件を表示する。
export function getPageNumbers(page: number, pageCount: number) {
  const count = Math.min(5, pageCount);
  const first = Math.max(1, Math.min(page - 2, pageCount - count + 1));
  return Array.from({ length: count }, (_, index) => first + index);
}
