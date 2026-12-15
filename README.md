# 海城中学高等学校 物理部 公式サイト

部の活動や作品を紹介するサイトです。Next.js 16（App Router）、React 19、TypeScript、Tailwind CSS 4 を使っています。記事は Markdown で管理し、開発中は記事フォルダの画像を直接読み込みます。本番用の画像はビルド時にコピーして静的に配信します。

| やりたいこと | 編集する場所 |
| --- | --- |
| 記事を追加する | [記事の書き方](#記事の書き方) |
| 活動時間や入部・見学の FAQ を更新する | [物理部について](content/articles/about/index.md) |
| トップの紹介文や新着記事の件数を変える | [app/page.tsx](app/page.tsx) |
| トップの写真を差し替える | [public/hero.jpg](public/hero.jpg) |
| メニューや SNS のリンクを変える | [components/layout/links.ts](components/layout/links.ts) |

## 手元で起動する

Node.js と npm を用意し、リポジトリのルートで次のコマンドを実行します。開発時に動作を確認した環境は Node.js 24 です。

```bash
npm ci
npm run dev
```

[トップページ](http://localhost:3000) を開きます。別のポートで起動した場合はターミナルに表示された URL を使ってください。終了は `Ctrl + C` です。

| コマンド | 動作 |
| --- | --- |
| `npm ci` | ロックファイルに従って依存パッケージをインストール |
| `npm run dev` | Next.js 開発サーバーを起動 |
| `npm run lint` | ESLint でコードを確認 |
| `npm run build` | 公開画像を再生成し、webpack で本番用にビルド |
| `npm start` | ビルド済みのサイトを手元で起動 |

## 記事の書き方

`npm run new` を実行し、タイトルと記事IDを入力すると、日本時間の当日の日付と `draft: true` が入った下書きを作成できます。既存のIDは上書きできません。引数でも指定できます。

```bash
npm run new -- "実験の紹介" my-experiment
```

`npm run dev` で記事一覧を開くと、下書きには「下書き」と表示されます。本文・画像を確認し、公開するときに `draft: false` に変更します。

### 原稿のチェック

`npm run check:articles` で原稿を確認できます。開発サーバーの起動前と本番ビルド前にも自動で実行します。編集中は必要に応じて再実行してください。

- 日付、設定名、画像・サムネイルのパス、内部リンクを確認します。公開記事のエラーは起動やビルドを止めます。
- 未使用画像と下書きのリンク・画像切れは警告です。表示テスト用の下書きには、意図的に存在しない画像があります。
- Markdownの個数や形式、タイトル、`draft` の型など、記事を読み込めないエラーは下書きでも修正してください。

### フォルダと原稿の例

`content/articles/` の下に、記事ごとにフォルダを作ります。フォルダ名（`slug`）が記事 URL の末尾になります。たとえば `my-experiment` なら、確認先は `/articles/my-experiment` です。公開後にフォルダ名を変えると記事と画像の URL も変わります。

フォルダの直下に好きな名前の `.md` を1つだけ置きます。画像は同じフォルダ内に保存してください。

> [!IMPORTANT]
> **記事の画像は `content/articles/<slug>/` に保存してください。**
> `public/article-assets/` は自動生成され、Git の管理対象外です。ここに直接ファイルを置いたり上書きしたりすると、次のビルド時に保存先のエラーが表示されます。
> 表示された移動先を確認し、記事フォルダに画像を移してください。同名の原本がある場合は別名で保存し、Markdown のパスも合わせてください。修正後にビルドを再実行してください。

```text
content/articles/my-experiment/
├─ 実験.md
└─ images/
   ├─ thumbnail.webp
   └─ setup.webp
```

```md
---
title: "実験の紹介"
date: "2026-10-03"
draft: false
thumbnail: "./images/thumbnail.webp"
---

本文をここに書きます。

![センサーを取り付けた実験台](./images/setup.webp "測定に使った実験装置")

[参考動画](https://www.youtube.com/)
```

### 記事の設定

冒頭の `---` で囲んだ部分を frontmatter と呼びます。

- `title` は公開記事で必須です。本文側の先頭の `# タイトル` は不要です。
- `date` は任意。指定する場合は `YYYY-MM-DD`（例: `"2026-10-03"`）。YAMLの日付は文字列に変換します。記事チェックで形式と実在する日付かを確認します。一覧は日付の新しい順、日付なしは末尾です。
- `draft` は省略すると `false`。下書きは開発時だけ表示され、本番の一覧・記事ページ・画像配信から除外されます。
- `thumbnail` は任意。サムネイルは記事フォルダ内の相対パスです。

フォルダがない場合は404、Markdownが0個または複数の場合、公開記事の `title` が空か文字列以外の場合、`date` が文字列・YAMLの日付以外の場合は原稿エラーです。

### 画像と埋め込み

- 本文画像も記事フォルダ基準の相対パスを使えます。外部URLや `/` 始まりのURLはそのまま扱います。
- 本文画像の `[]` 内は代替テキストです。画像パスの後に引用符で囲んだ説明を書くと、画像の下に表示されます。
- PNG・JPEG・WebP・GIF・AVIFを配信します。Markdown、HTML、SVG、動画、PDFなどはコピー対象外です。
- 本文には `<details>`・`<summary>`・`<kbd>` などの許可されたHTMLを書けます。表示時にスクリプト、インラインスタイル、イベント属性、危険なURLを除外します。
- `<iframe>` は共有メニューなどの埋め込みコードを本文に貼り付けて使います。`width`・`height`・`allow`・`allowfullscreen`・`referrerpolicy` などは、記述した値で表示します。埋め込み先のサイトが iframe 表示を許可している必要があります。
- HTTP または HTTPS の URL を段落に単独で貼ると、タイトル・ドメイン・OGP画像のリンクカードになります。YouTube の動画URLは本文幅のプレーヤーになります。

## フォルダ構成

```text
.
├── app/
│   ├── layout.tsx                 全ページ共通のヘッダー、フッター、フォント
│   ├── globals.css                共通の色、背景、アニメーション
│   ├── page.tsx                   トップページ
│   ├── dev-images/                開発中に記事の画像を読み込むルート
│   └── articles/
│       ├── layout.tsx             記事一覧と記事ページの共通レイアウト
│       ├── page.tsx               記事一覧
│       └── [slug]/
│           ├── page.tsx           記事ページ
│           └── _components/       本文、目次、コード、リンクカード
├── components/
│   ├── articles/                  記事カード、一覧、サムネイル、日付
│   ├── layout/                    ヘッダー、メニュー、フッター、SNS
│   └── ui/                        共通ボタンとページ幅の設定
├── content/articles/              記事の原稿と画像の原本
├── lib/articles/                  記事の読み込み、公開判定、URL 生成
├── public/
│   ├── article-assets/            公開記事の画像（自動生成、Git 管理外）
│   ├── hero.jpg                   トップページの写真
│   └── 物理部ロゴ.svg             サイト共通のロゴ
├── scripts/copy-article-images.mjs  本番ビルド用の画像コピー
├── next.config.ts                 サーバーに同梱するファイルの設定
└── package.json                   実行コマンドと依存パッケージ
```

## サイトの仕組み

### 記事の読み込みと表示

1. [read-article.mjs](lib/articles/read-article.mjs) が `gray-matter` で原稿を設定と本文に分け、公開してよい記事かを判定します。画像のコピーにも同じ判定を使います。
2. [article-files.ts](lib/articles/article-files.ts) の `listArticles()` が公開記事の概要（`ArticleSummary`）を新着順に返します。ビルド時にトップページと記事一覧を生成し、トップには先頭6件を表示します。両ページで `ArticleList` と `ArticleCard` を使います。
3. 記事ページでは、アクセス時に `getArticle(slug)` が本文付きの記事（`Article`）を読み込みます。記事が見つからない場合や本番環境で下書きにアクセスした場合は `null` が返り、ページは404になります。
4. `ArticleBody.tsx` が `content` に入った Markdown 本文を表示します。`markdown-settings.ts` に HTML の許可ルール、数式、コードの色分け、見出し ID の設定があります。本文専用の CSS は `article-body.css` にまとめています。

目次の現在位置の更新とコードのコピーは、ブラウザ側で動作します。URL を単独で貼ったときのリンクカードは、[link-preview.ts](lib/articles/link-preview.ts) がサーバー側で取得した情報を使います。取得できない場合は URL とドメインを表示します。

### 画像の配信

[urls.ts](lib/articles/urls.ts) の `getArticleImageUrl(slug, imagePath)` が、サムネイル（`thumbnailUrl`）と本文画像の相対パスを配信用 URL に変換します。たとえば上の原稿の `./images/setup.webp` は次のように配信されます。

```text
原本      content/articles/my-experiment/images/setup.webp
コピー先  public/article-assets/my-experiment/images/setup.webp
公開URL   /article-assets/my-experiment/images/setup.webp
```

`npm run dev` では `next.config.ts` が画像のリクエストを `/dev-images/` に転送します。公開判定を行い、記事フォルダの原本を直接返します。ローカルで本番ビルドした画像が残っていても原本を優先します。画像を差し替えたらブラウザを再読み込みしてください。

本番ビルド時には、公開記事のフォルダにある対応画像は、本文で使っていないものも含めて `public/article-assets/<slug>/` にコピーされます。サブフォルダの構成も維持されます。ビルドごとに生成先を作り直すため、原本は `content/articles/` に保存してください。Git に追加するのも原本だけです。

## 検索結果とリンクのプレビュー

公開記事のタイトルと本文の冒頭から検索用のタイトルと説明文を設定します。リンクを貼ったときに表示される画像（OGP）には記事のサムネイルを使います。未指定の場合は `public/hero.jpg` を使います。

本番の基準 URL は環境変数 `SITE_URL`（例 `https://example.org`）で指定できます。省略時は Vercel の `VERCEL_PROJECT_PRODUCTION_URL`、`VERCEL_URL`、`http://localhost:3000` の順で使います。

## Vercel での公開

Next.js プリセットでビルドコマンドに `npm run build` を使います。出力先は既定のままにします。コピー処理に続いて Next.js がビルドされ、記事ページはサーバーで Markdown を読み込み、画像は `/article-assets/` から静的に配信されます。

記事を削除したり下書きに戻したりすると、次回のビルドでその記事の画像が生成先から外れます。以前のデプロイや取得済みのコピーには反映されません。
