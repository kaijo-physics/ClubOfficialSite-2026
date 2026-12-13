import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ArticleCardGrid from "@/components/articles/ArticleCardGrid";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { listPublishedArticles } from "@/lib/articles/repository";

const HOME_ARTICLE_COUNT = 6;

export default async function HomePage() {
  const articles = (await listPublishedArticles()).slice(0, HOME_ARTICLE_COUNT);

  return (
    <Container className="flex flex-col gap-20 sm:gap-24">
      <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
        <div className="bg-surface-dark aspect-[4/3] w-full rounded-3xl"></div>
        <div className="flex min-w-0 flex-col gap-6 px-2 md:px-0">
          <div className="flex flex-col gap-4">
            <h1 className="text-heading text-[2.8rem] leading-[1.3] font-black sm:text-5xl">
              ものづくりの
              <br />
              部活です。
            </h1>
            <p className="text-body leading-relaxed">
              海城中高物理部では、電子工作やプログラミング、ゲーム制作など、技術系の活動を幅広く行っています。
            </p>
          </div>
          <Button href="/articles/about" variant="secondary">
            物理部について
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
      <section
        aria-labelledby="home-articles"
        className="border-line bg-surface flex flex-col gap-8 rounded-3xl border px-6 pt-16 pb-8 sm:gap-6 sm:px-12 sm:pb-12"
      >
        <div className="border-line flex flex-col gap-1 border-b pb-4 sm:pb-6">
          <h2 id="home-articles" className="text-heading text-4xl font-black">
            <Link
              href="/articles"
              className="hover:decoration-heading focus-visible:decoration-heading active:decoration-heading underline decoration-transparent decoration-[0.8px] underline-offset-4 transition-colors duration-300"
            >
              Articles
            </Link>
          </h2>
          <p className="text-muted text-sm">記事</p>
        </div>
        <div className="flex flex-col gap-8 sm:gap-12">
          <ArticleCardGrid articles={articles} />
          <Button
            href="/articles"
            variant="secondary"
            className="justify-center self-center max-sm:w-full sm:min-h-12 sm:min-w-80 sm:text-base"
          >
            記事一覧
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </section>
    </Container>
  );
}
