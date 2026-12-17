import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";

import {
  restorePage,
  getArticlePage,
  getPageCount,
  getPageNumbers,
} from "../lib/articles/pagination.ts";
import { readPageTitleAndImage } from "../lib/articles/preview-html.ts";
import { parseArticle } from "../lib/articles/read-article.ts";
import { pageMetadata } from "../lib/metadata.ts";
import { getArticleImageUrl } from "../lib/articles/urls.ts";

// CLI は一時フォルダで実行し、実際の原稿や public には触れない。
async function fixture(t: TestContext) {
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), "club-articles-"));
  t.after(() => fs.rm(cwd, { recursive: true, force: true }));
  const source = path.join(cwd, "content/articles");
  const output = path.join(cwd, "public/article-assets");
  await fs.mkdir(path.join(cwd, "public"));
  async function write(file: string, content: string) {
    const target = path.join(source, file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content);
  }
  function run(...args: string[]) {
    const file = fileURLToPath(
      new URL("../scripts/check-articles.ts", import.meta.url),
    );
    const result = spawnSync(process.execPath, [file, ...args], {
      cwd,
      encoding: "utf8",
    });
    if (result.error) throw result.error;
    return result;
  }
  return {
    cwd,
    source,
    output,
    write,
    check: () => run(),
    copy: () => run("--copy-images"),
  };
}

const published = "---\ntitle: 公開\n---\n";
const draft = "---\ntitle: 下書き\ndraft: true\n---\n";

test("公開記事から下書きへのリンクはエラー、下書きの画像切れは行番号付きの警告", async (t) => {
  const { write, check } = await fixture(t);
  await write("draft/index.md", draft + "![写真](missing.jpg)");
  await write("post/index.md", published + "[参照](/articles/draft)");
  const result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /エラー.*リンク先.*draft/);
  assert.match(result.stderr, /警告.*draft\/index.md:5.*missing.jpg/);
  await write("post/index.md", published);
  assert.equal(check().status, 0);
});

test("下書きでもタイトルと公開設定の型を検証する", async (t) => {
  const { write, check } = await fixture(t);
  await write("a/index.md", '---\ntitle: A\ndraft: "false"\n---');
  await write("b/index.md", '---\ntitle: "  "\ndraft: true\n---');
  const result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /draft は/);
  assert.match(result.stderr, /titleには/);
});

test("公開画像だけを階層ごと生成し、下書きに戻した画像は次回除外する", async (t) => {
  const { write, copy, output } = await fixture(t);
  await write("post/index.md", published);
  await write("post/sub/photo.JPG", "photo");
  await write("post/sub/memo.txt", "memo");
  await write("draft/index.md", draft);
  await write("draft/private.jpg", "draft");
  const result = copy();
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(await fs.readdir(output), ["post"]);
  assert.deepEqual(await fs.readdir(path.join(output, "post/sub")), [
    "photo.JPG",
  ]);
  await write("post/index.md", draft);
  assert.equal(copy().status, 0);
  assert.deepEqual(await fs.readdir(output), []);
});

test("生成先を直接編集しても次の生成で原本だけを反映する", async (t) => {
  const { source, output, write, copy, check } = await fixture(t);
  await write("a/index.md", published + "![画像](image.png)");
  await write("a/image.png", "original");
  assert.equal(copy().status, 0);
  const target = path.join(output, "a/image.png");
  await fs.writeFile(target, "edited");
  await fs.writeFile(path.join(output, "a/extra.png"), "extra");
  assert.equal(check().status, 0);
  assert.equal(copy().status, 0);
  assert.equal(await fs.readFile(target, "utf8"), "original");
  assert.deepEqual(await fs.readdir(path.dirname(target)), ["image.png"]);
  assert.equal(
    await fs.readFile(path.join(source, "a/image.png"), "utf8"),
    "original",
  );
  await fs.unlink(path.join(source, "a/image.png"));
  assert.equal(copy().status, 1);
  assert.equal(await fs.readFile(target, "utf8"), "original");
  await write("a/index.md", published);
  assert.equal(copy().status, 0);
  assert.deepEqual(await fs.readdir(output), []);
});

test("検索用の説明文は共通で、タイトルはページごとに指定できる", () => {
  const home = pageMetadata("/");
  const article = pageMetadata("/articles/a", "実験");
  assert.ok(home.description);
  assert.equal(article.description, home.description);
  assert.equal(home.title, "海城中高物理部");
  assert.equal(article.title, "実験 | 海城中高物理部");
  for (const page of [home, pageMetadata("/articles", "記事一覧"), article]) {
    assert.equal(page.openGraph.title, page.title);
    assert.equal(page.openGraph.description, page.description);
    assert.deepEqual(page.openGraph.images, [
      { url: "/ogp.png", width: 1200, height: 630, alt: "海城中高物理部" },
    ]);
  }
});

test("記事画像の相対パスとサイト共通画像のURLを区別する", () => {
  assert.equal(
    getArticleImageUrl("a", "./sub/demo.png"),
    "/article-assets/a/sub/demo.png",
  );
  assert.equal(getArticleImageUrl("a", "/hero.jpg"), "/hero.jpg");
  assert.equal(
    getArticleImageUrl("a", "https://example.org/photo.jpg"),
    undefined,
  );
});

test("日付は引用符の有無や改行コードに左右されず、存在しない日付は補正しない", () => {
  for (const value of ["2024-02-29", '"2024-02-29"']) {
    const article = parseArticle(
      "\uFEFF---\r\ntitle: 記事\r\ndate: " +
        value +
        "\r\n---\r\n本文\r\n---\r\n",
    );
    assert.equal(article.date, "2024-02-29");
    assert.equal(article.draft, false);
    assert.deepEqual(article.issues, []);
    assert.equal(article.lineOffset, 4);
    assert.equal(article.content, "本文\r\n---\r\n");
  }
  const invalid = parseArticle("---\ntitle: 実験\ndate: 2026-02-29\n---");
  assert.equal(invalid.date, undefined);
  assert.match(invalid.issues.join("\n"), /date/);
  assert.throws(() => parseArticle("本文\n---\ntitle: 記事\n---"));
});

test("記事一覧は本文を含まず日付降順、同日ならID順、下書きの本文は開発中のみ取得できる", async (t) => {
  const { cwd, write } = await fixture(t);
  await write("c/index.md", published);
  await write("b/index.md", "---\ntitle: B\ndate: 2025-01-01\n---\n本文");
  await write("a/index.md", "---\ntitle: A\ndate: 2025-01-01\n---\n本文");
  await write("d/index.md", "---\ntitle: D\ndate: 2026-01-01\n---\n本文");
  await write("e/index.md", draft + "下書き本文");
  const moduleUrl = new URL(
    "../lib/articles/article-files.ts",
    import.meta.url,
  );
  for (const env of ["development", "production"] as const) {
    const source = `import {getArticle,listArticles} from "${moduleUrl}";
    console.log(JSON.stringify({list:await listArticles(),draft:await getArticle("e")}));`;
    const result = spawnSync(
      process.execPath,
      ["--conditions=react-server", "--input-type=module", "-e", source],
      { cwd, encoding: "utf8", env: { ...process.env, NODE_ENV: env } },
    );
    assert.equal(result.status, 0, result.stderr);
    const { list, draft: detail } = JSON.parse(result.stdout);
    assert.deepEqual(
      list.map((item: { slug: string }) => item.slug),
      env === "development" ? ["d", "a", "b", "c", "e"] : ["d", "a", "b", "c"],
    );
    assert.ok(list.every((item: object) => !("content" in item)));
    if (env === "development") assert.equal(detail.content, "下書き本文");
    else assert.equal(detail, null);
  }
});

test("原稿エラーで生成を中断しても既存の出力を失わない", async (t) => {
  const { write, copy, output } = await fixture(t);
  await write("a/index.md", published);
  await write("a/photo.png", "before");
  assert.equal(copy().status, 0);
  await write("a/photo.png", "after");
  await write("a/extra.md", published);
  assert.equal(copy().status, 1);
  assert.equal(
    await fs.readFile(path.join(output, "a/photo.png"), "utf8"),
    "before",
  );
});

test("URLの誤記があっても同じ原稿の他の問題を行番号付きで報告する", async (t) => {
  const { write, check } = await fixture(t);
  await write(
    "a/index.md",
    published + "[誤記](/bad%xx)\n\n![画像](missing.png)",
  );
  const result = check();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /index.md:4.*bad%xx/);
  assert.match(result.stderr, /index.md:6.*missing.png/);
});

test("リンクカードはOGPを優先し、相対画像は取得先を基準にする", () => {
  const page = new URL("https://example.org/news/post");
  const html = `<title>ページ名</title>
    <meta property="og:title" content="記事名">
    <meta property="og:image" content="../photo.jpg">`;
  assert.deepEqual(readPageTitleAndImage(html, page), {
    title: "記事名",
    image: "https://example.org/photo.jpg",
  });
  const fallback = readPageTitleAndImage(
    '<title>ページ名</title><meta property="og:image" content="http://example.org/photo.jpg">',
    page,
  );
  assert.equal(fallback.title, "ページ名");
  assert.equal(fallback.image, undefined);
});

test("開発時は下書きの画像を読めるが、原稿や別記事への参照は除外する", async (t) => {
  const { cwd, write } = await fixture(t);
  await write("a/index.md", draft);
  await write("a/sub/photo.JPG", "original");
  await write("b/photo.JPG", "other");
  const moduleUrl = new URL(
    "../lib/articles/article-images.ts",
    import.meta.url,
  );
  const result = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `
    import { readArticleImage } from "${moduleUrl}";
    import assert from "node:assert/strict";
    const image = await readArticleImage("a", ["sub", "photo.JPG"]);
    assert.equal(image.type, "image/jpeg");
    assert.equal(image.data.toString(), "original");
    for (const parts of [[], ["index.md"], ["missing.png"], ["..", "b", "photo.JPG"]]) {
      assert.equal(await readArticleImage("a", parts), null);
    }
  `,
    ],
    { cwd, encoding: "utf8" },
  );
  assert.equal(result.status, 0, result.stderr);
});

test("記事一覧は30件ずつ表示し、ページ間で重複や抜けがない", () => {
  assert.deepEqual(getArticlePage([], 1), []);
  assert.equal(getPageCount(30), 1);
  assert.equal(getPageCount(31), 2);
  const articles = Array.from({ length: 61 }, (_, i) => i);
  const pages = [1, 2, 3].map((page) => getArticlePage(articles, page));
  assert.deepEqual(
    pages.map((items) => items.length),
    [30, 30, 1],
  );
  assert.deepEqual(pages.flat(), articles);
});

test("同じタブのページを復元し、記事の削除で消えたページや不正な値は先頭に戻す", () => {
  assert.equal(restorePage("2", 2), 2);
  for (const value of ["", "0", "-1", "1.5", "3", "abc"]) {
    assert.equal(restorePage(value, 2), 1);
  }
});

test("ページ番号は先頭・途中・末尾で表示範囲を調整する", () => {
  assert.deepEqual(getPageNumbers(2, 4), [1, 2, 3, 4]);
  assert.deepEqual(getPageNumbers(1, 10), [1, 2, 3, 4, 5]);
  assert.deepEqual(getPageNumbers(6, 10), [4, 5, 6, 7, 8]);
  assert.deepEqual(getPageNumbers(10, 10), [6, 7, 8, 9, 10]);
});

test("本文画像は原寸を記録し、同名で差し替えると識別子が変わる", async (t) => {
  const { default: sharp } = await import("sharp");
  const { cwd, write, copy, source } = await fixture(t);
  await write("post/index.md", published + "![写真](sub/photo.png)");
  await write("post/sub/photo.png", "");
  const file = path.join(source, "post/sub/photo.png");
  async function buildImage(background: string) {
    await sharp({ create: { width: 20, height: 10, channels: 3, background } })
      .png()
      .toFile(file);
    assert.equal(copy().status, 0);
    const json = await fs.readFile(path.join(cwd, ".article-image-manifest.json"), "utf8");
    return JSON.parse(json)["/article-assets/post/sub/photo.png"];
  }
  const first = await buildImage("red");
  assert.equal(first.width, 20);
  assert.equal(first.height, 10);
  assert.notEqual(first.version, (await buildImage("blue")).version);
});

test("記事の概要は省略でき、文字列で指定できる", () => {
  const read = (value: string) =>
    parseArticle(`---\ntitle: 実験\ndescription: ${value}\n---\n本文`);
  const article = read("光の実験");
  assert.equal(article.description, "光の実験");
  assert.deepEqual(article.issues, []);
  assert.equal(parseArticle(published).description, undefined);
  assert.equal(read("").description, undefined);
  assert.match(read("123").issues[0] ?? "", /description/);
});
