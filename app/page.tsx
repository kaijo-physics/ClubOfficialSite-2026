import { LuArrowUpRight, LuArrowRight } from "react-icons/lu";

import ArticleList from "@/components/articles/ArticleList";
import Button from "@/components/ui/Button";
import PageContainer from "@/components/ui/PageContainer";
import { listArticles } from "@/lib/articles/article-files";
import { ABOUT_URL, ARTICLE_LIST_URL } from "@/lib/articles/urls";
import { pageMetadata } from "@/lib/metadata";
import HeroSlideshow, { type HeroSlide } from "./HeroSlideshow";

export const metadata = pageMetadata("/");

const HOME_ARTICLE_COUNT = 6;

export default async function HomePage() {
  const articles = await listArticles();
  const images = new Map<string, HeroSlide>();
  for (const { draft, thumbnailUrl, slug, title } of articles) {
    if (draft || !thumbnailUrl || images.has(thumbnailUrl)) continue;
    images.set(thumbnailUrl, { src: thumbnailUrl, slug, title });
  }

  return (
    <PageContainer className="flex flex-col gap-20 sm:gap-24">
      <ClubIntro images={[...images.values()]} />
      <section
        aria-labelledby="home-articles"
        className="border-line bg-surface flex flex-col gap-8 border-y px-6 pt-16 pb-12 sm:rounded-3xl sm:border-x sm:px-12 min-[860px]:px-12"
      >
        <h2
          id="home-articles"
          className="text-heading text-2xl font-semibold"
        >
          新しい記事
        </h2>
        <div className="flex flex-col gap-8 sm:gap-12">
          <ArticleList
            articles={articles.slice(0, HOME_ARTICLE_COUNT)}
            mobileLayout="card"
          />
          <Button
            href={ARTICLE_LIST_URL}
            variant="wide"
            className="self-center"
          >
            記事一覧
            <LuArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </section>
    </PageContainer>
  );
}

function ClubIntro({ images }: { images: HeroSlide[] }) {
  return (
    <div className="grid gap-6 px-2 sm:px-0 min-[860px]:grid-cols-[50%_minmax(0,1fr)] min-[860px]:items-center min-[860px]:gap-12">
      <HeroSlideshow key={JSON.stringify(images)} images={images} />
      <div className="flex min-w-0 flex-col gap-6 px-4 min-[860px]:px-0">
        <div className="flex flex-col gap-4">
          <h1 className="text-heading text-[2.5rem] leading-[1.3] font-semibold sm:text-5xl">
            ものづくりの
            <br />
            部活です。
          </h1>
          <p className="text-body text-sm sm:text-base">
            海城中高物理部では、電子工作やプログラミング、ゲーム制作など、技術系の活動を幅広く行っています。
          </p>
        </div>
        <Button href={ABOUT_URL} priority="primary" className="w-fit">
          物理部について
          <LuArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
