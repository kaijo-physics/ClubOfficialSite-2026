type ArticleDateProps = {
  date?: string;
  draft: boolean;
  className?: string;
};

export default function ArticleDate({
  date,
  draft,
  className = "",
}: ArticleDateProps) {
  if (!date && !draft) return null;
  return (
    <div className={`text-muted flex items-center gap-2 ${className}`}>
      {date && <time className="font-light tabular-nums" dateTime={date}>{date.replaceAll("-", "/")}</time>}
      {draft && (
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
          下書き
        </span>
      )}
    </div>
  );
}
