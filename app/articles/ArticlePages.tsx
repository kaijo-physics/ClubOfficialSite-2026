"use client";

import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import ArticleList from "@/components/articles/ArticleList";

import {
  getArticlePage,
  getPageCount,
  getPageNumbers,
  restorePage,
} from "@/lib/articles/pagination";
import type { ArticleSummary } from "@/lib/articles/types";

const pageButton =
  "text-heading grid size-11 cursor-pointer place-items-center rounded-md font-normal tabular-nums transition-colors hover:bg-surface-muted active:bg-surface-tinted aria-[current=page]:bg-surface-muted disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 sm:size-12";

const PAGE_KEY = "articles.currentPage";

export default function ArticlePages({
  articles,
}: {
  articles: ArticleSummary[];
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [page, setPage] = useState(1);
  const pageCount = getPageCount(articles.length);

  const numbers = getPageNumbers(page, pageCount);

  // 初回のHTMLは1ページ目。再読み込みや記事から戻ったときだけ保存値を反映する。
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PAGE_KEY);
      if (!saved) return;
      const frame = requestAnimationFrame(() =>
        setPage(restorePage(saved, pageCount)),
      );
      return () => cancelAnimationFrame(frame);
    } catch {
      // 保存を許可していないブラウザでもページ送りは使える。
    }
  }, [pageCount]);

  function changePage(nextPage: number) {
    setPage(nextPage);
    try {
      sessionStorage.setItem(PAGE_KEY, String(nextPage));
    } catch {
      // 保存できない場合は、この画面を離れるまでだけ保持する。
    }
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }

  return (
    <>
      <h1
        ref={heading}
        tabIndex={-1}
        className="text-heading mb-8 scroll-mt-6 text-2xl font-semibold"
      >
        記事一覧
      </h1>
      <ArticleList
        articles={getArticlePage(articles, page)}
        mobileLayout="list"
      />
      <nav
        aria-label="記事一覧のページ送り"
        className="mx-auto mt-12 flex w-full max-w-[28rem] items-center justify-between"
      >
        <button
          type="button"
          className={pageButton}
          aria-label="前のページ"
          disabled={page === 1}
          onClick={() => changePage(page - 1)}
        >
          <LuChevronLeft size={16} strokeWidth={3} aria-hidden="true" />
        </button>
        <div className="flex min-w-0 sm:gap-2">
          {numbers.map((number) => (
            <button
              key={number}
              type="button"
              className={pageButton}
              aria-label={`${number}ページ目`}
              aria-current={page === number ? "page" : undefined}
              onClick={() => changePage(number)}
            >
              {number}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={pageButton}
          aria-label="次のページ"
          disabled={page === pageCount}
          onClick={() => changePage(page + 1)}
        >
          <LuChevronRight size={16} strokeWidth={3} aria-hidden="true" />
        </button>
        <span className="sr-only" aria-live="polite">
          {pageCount}ページ中{page}ページ目
        </span>
      </nav>
    </>
  );
}
