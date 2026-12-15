import Image from "next/image";
import {
  LuArrowUpRight as ArrowUpRight,
  LuArrowRight as ArrowRight,
} from "react-icons/lu";

import ArticleList, {
  ArticleListTitle,
} from "@/components/articles/ArticleList";
import Button from "@/components/ui/Button";
import PageContainer from "@/components/ui/PageContainer";
import { listArticles } from "@/lib/articles/article-files";
import { ABOUT_URL, ARTICLE_LIST_URL } from "@/lib/articles/urls";
import heroImage from "@/public/hero.jpg";

import { pageMetadata, SITE_NAME } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  SITE_NAME,
  "海城中高物理部の公式サイトです。電子工作やプログラミング、ゲーム制作などの活動や、海城祭で展示した作品を紹介します。",
);

const HOME_ARTICLE_COUNT = 6;

export default async function HomePage() {
  const articles = (await listArticles()).slice(0, HOME_ARTICLE_COUNT);

  return (
    <PageContainer className="flex flex-col gap-20 sm:gap-24">
      <ClubIntro />
      <section
        aria-labelledby="home-articles"
        className="border-line bg-surface flex flex-col gap-6 rounded-3xl border px-6 py-12 sm:gap-8 sm:px-8 md:px-12"
      >
        <ArticleListTitle variant="home" />
        <div className="flex flex-col gap-8 sm:gap-12">
          <ArticleList articles={articles} variant="home" />
          <Button
            href={ARTICLE_LIST_URL}
            className="w-full self-center sm:min-h-12 sm:w-fit sm:min-w-80 sm:text-base"
          >
            記事一覧
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </section>
    </PageContainer>
  );
}

function ClubIntro() {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
      <Image
        src={heroImage}
        alt="お茶漬けと急須"
        className="aspect-[4/3] h-auto w-full rounded-3xl object-cover object-right"
        sizes="(min-width: 64rem) 456px, (min-width: 48rem) 50vw, 100vw"
        preload
      />
      <div className="flex min-w-0 flex-col gap-6 px-4 md:px-0">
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
        <Button href={ABOUT_URL} className="w-fit">
          物理部について
          <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
