export default function ArticleDate({ date, className = '' }: { date?: string; className?: string }) {
  if (!date) return null;

  return (
    <time dateTime={date} className={`text-muted ${className || ''}`}>
      {date.replaceAll("-", "/")}
    </time>
  );
}
