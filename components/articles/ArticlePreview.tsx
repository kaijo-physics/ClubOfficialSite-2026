import Link from "next/link";
import type { ArticleSummary } from "@/lib/articles/types";
import { getArticleHref } from "@/lib/articles/urls";
import ArticleDate from "./ArticleDate";
import ArticleThumbnail from "./ArticleThumbnail";

const previewStyles = {
  card: {
    link: "flex h-full flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4",
    thumbnail: "",
    text: "",
    heading: "h3",
  },
  archive: {
    link: "flex min-w-0 items-center gap-4 rounded-md py-4 focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-full sm:flex-col sm:items-stretch sm:py-0",
    thumbnail: "bg-surface-tinted w-1/3 shrink-0 sm:w-full",
    text: "min-w-0 max-sm:flex-1",
    heading: "h2",
  },
} as const;

type ArticlePreviewProps = {
  article: ArticleSummary;
  variant: keyof typeof previewStyles;
};

export default function ArticlePreview({
  article,
  variant,
}: ArticlePreviewProps) {
  const styles = previewStyles[variant];
  const Heading = styles.heading;

  return (
    <Link
      href={getArticleHref(article.slug)}
      className={`group text-heading ${styles.link}`}
    >
      <div
        className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md ${styles.thumbnail}`}
      >
        <ArticleThumbnail src={article.thumbnailUrl} />
      </div>
      <div className={`flex flex-col gap-1 ${styles.text}`}>
        <ArticleDate date={article.date} className="text-sm" />
        <Heading className="group-hover:decoration-heading group-focus-visible:decoration-heading group-active:decoration-heading line-clamp-2 sm:text-lg font-bold wrap-anywhere underline decoration-transparent decoration-[0.8px] underline-offset-4 transition-colors duration-300">
          {article.title}
        </Heading>
      </div>
    </Link>
  );
}
