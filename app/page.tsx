import Container from "@/components/Container";
import ArticleList from "@/components/ArticleList";
import { listPublishedArticles } from "@/lib/articles";

export default async function HomePage() {
  const articles = await listPublishedArticles();

  return (
    <div className="mt-8 flex flex-col gap-24">
      <Container size="md" className="px-4">
        <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
          <div className="aspect-[4/3] w-full rounded-3xl bg-black"></div>
          <div className="flex flex-col gap-4 pl-4 lg:px-0">
            <div className="text-5xl leading-[1.3] font-black text-gray-800">
              ものづくりの
              <br />
              部活です。
            </div>
            <p className="text-mist-600">
              海城中高物理部では、電子工作やプログラミング、ゲーム制作など、技術系の活動を幅広く行っています。
            </p>
            <a
              href="/about"
              className="boder-mist-800 w-fit rounded-full border bg-white px-6 py-2.5 text-sm font-bold text-mist-900 hover:bg-mist-100 hover:text-mist-800"
            >
              詳しく見る
            </a>
          </div>
        </div>
      </Container>
      <Container size="md" className="px-4">
        <div className="rounded-3xl border border-mist-800 bg-white px-8 py-10">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1">
              <h2 className="text-4xl font-black text-mist-800">Articles</h2>
              <p className="text-sm text-mist-800">記事</p>
            </div>
            <ArticleList articles={articles} />
          </div>
        </div>
      </Container>
    </div>
  );
}
