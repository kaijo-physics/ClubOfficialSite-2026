# 海城中学高等学校 物理部 公式サイト

[海城中学高等学校 物理部の公式サイト](https://kaijo-physics.club) のソースコードと記事を管理するリポジトリです。サイトでは、部員が制作した作品や実験の記録、活動時間、入部・見学に関する情報を紹介しています。

- [物理部について・よくある質問](https://kaijo-physics.club/articles/about)
- [記事一覧](https://kaijo-physics.club/articles)

サイトは Next.js 16（App Router）、React 19、TypeScript、Tailwind CSS 4 で構築しています。記事は Markdown で書き、写真や図も原稿と同じフォルダで管理します。

## サイトを更新する方へ

| やりたいこと | 編集する場所 |
| --- | --- |
| 記事を追加する | [記事の書き方](#記事の書き方) |
| 活動時間や入部・見学の FAQ を更新する | [物理部について](content/articles/about/index.md) |
| トップの紹介文や新着記事の件数を変える | [app/page.tsx](app/page.tsx) |
| トップの写真を変更する | 公開記事の `thumbnail` を編集 |
| メニューや SNS のリンクを変える | [components/layout/links.ts](components/layout/links.ts) |

## 手元で起動する

Node.js と npm を用意し、リポジトリのルートで次のコマンドを実行します。自作の TypeScript スクリプトを直接実行するため、Node.js 24 を推奨します。

```bash
npm ci
npm run dev
```

[トップページ](http://localhost:3000) を開きます。別のポートで起動した場合はターミナルに表示された URL を使ってください。終了は `Ctrl + C` です。

| コマンド | 動作 |
| --- | --- |
| `npm ci` | ロックファイルに従って依存パッケージをインストール |
| `npm run dev` | Next.js 開発サーバーを起動 |
| `npm run new` | 対話形式で記事の下書きを作成 |
| `npm run check:articles` | 記事の設定、画像、内部リンクを確認 |
| `npm run typecheck` | TypeScript の型を確認 |
| `npm test` | 一時フォルダで記事の公開判定、画像の生成、原稿の検証などをテスト |
| `npm run lint` | ESLint でコードを確認 |
| `npm run build` | 公開画像を再生成し、webpack で本番用にビルド |
| `npm start` | ビルド済みのサイトを手元で起動 |

## 記事の書き方

`npm run new` を実行し、タイトルと記事IDを入力すると、日本時間の当日の日付と `draft: true` が入った下書きを作成できます。既存のIDは上書きできません。

```bash
npm run new
記事タイトル：実験の紹介
記事ID（例 led-cube）：my-experiment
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
> 公開記事のフォルダに置いた対応形式の画像は、本文に載せていないものも公開されます。写真に写っている人や個人情報を確認し、公開しない画像は記事フォルダから外してください。
>
> `draft: true` はサイトへの掲載を制御します。リポジトリを閲覧できる人には下書きの原稿や画像も見えます。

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

- `title` は下書きでも必須です。本文側の先頭の `# タイトル` は不要です。
- `date` は任意。指定する場合は `YYYY-MM-DD`（例: `"2026-10-03"`）。YAMLの日付は文字列に変換します。記事チェックで形式と実在する日付かを確認します。一覧は日付の新しい順、日付なしは末尾です。
- `draft` は省略すると `false`。下書きは開発時だけ表示され、本番の一覧・記事ページ・画像配信から除外されます。
- `thumbnail` は任意。サムネイルは記事フォルダ内の相対パスです。

### 画像を追加・差し替えする

1. `content/articles/<記事ID>/` に画像を保存します。上の例なら `images/setup.webp` が本文の写真です。
2. Markdown に原稿からの相対パスを書きます。同名の画像を置き換える場合は、原稿の変更は不要です。
3. 開発中はブラウザを再読み込みして表示を確認します。公開サイトには、変更した原本を含むビルドをデプロイすると反映されます。

`public/article-assets/` はビルドのたびに作り直されます。ここでの編集は原本に反映されません。誤って保存した場合は、次のビルド前に記事フォルダへ移してください。同名の原本を残す場合は別名で保存し、原稿のパスも変更します。

### 画像と埋め込み

- 本文画像も記事フォルダ基準の相対パスを使えます。外部 URL や `/` で始まるパスも指定できます。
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
│   ├── ogp/                       共有用画像のプレビュー（開発時のみ）
│   ├── dev-images/                開発中に記事の画像を読み込むルート
│   └── articles/
│       ├── page.tsx               記事一覧とページ送り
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
│   ├── ogp.png                    全公開ページ共通のOGP画像
│   └── 物理部ロゴ.svg             サイト共通のロゴ
├── scripts/                       記事作成、原稿チェック、画像の生成と編集通知
├── tests/                         記事と画像の回帰テスト
├── .article-image-manifest.json   本文画像のサイズと識別子（自動生成、Git 管理外）
├── instrumentation.ts             開発サーバーでのみ画像の監視を開始
├── next.config.ts                 サーバーに同梱するファイルの設定
└── package.json                   実行コマンドと依存パッケージ
```

## サイトの仕組み

### 記事の読み込みと表示

[記事の読み込み処理](lib/articles/article-files.ts) は、記事フォルダごとに [原稿の設定と本文](lib/articles/read-article.ts) を読み取ります。開発時は下書きも確認できます。本番では下書きを一覧から除外し、記事の URL に直接アクセスしても 404 を返します。

| ページ | 表示の仕組み |
| --- | --- |
| [トップページ](app/page.tsx) | 新着6件を表示します。スライドショーには公開記事のサムネイルを重複なく使い、ページを開くたびに順番を決めて、通常は5秒ごとに切り替えます。 |
| [記事一覧](app/articles/page.tsx) | 1ページに[30件](lib/articles/pagination.ts)ずつ表示します。URL は `/articles` のまま、同じタブでは `sessionStorage` に保存したページ番号を復元します。 |
| [記事詳細](app/articles/%5Bslug%5D/page.tsx) | アクセス時に `getArticle(slug)` で本文を取得し、Markdown を HTML に変換します。数式、コードの色分け、目次、画像のキャプションに対応しています。 |

トップページと記事一覧は本番ビルド時に生成します。どちらも `listArticles()` で本文を除いた記事情報を取得し、[共通の一覧コンポーネント](components/articles/ArticleList.tsx) で表示します。

目次の現在位置の更新とコードのコピーは、ブラウザ側で動作します。URL を単独で貼ったときのリンクカードは、[link-preview.ts](lib/articles/link-preview.ts) がサーバー側でページを取得し、[preview-html.ts](lib/articles/preview-html.ts) がタイトルと画像を読み取ります。取得できない場合は URL とドメインを表示します。

### 画像の配信

[urls.ts](lib/articles/urls.ts) の `getArticleImageUrl(slug, imagePath)` が、サムネイル（`thumbnailUrl`）と本文画像の相対パスを配信用 URL に変換します。たとえば上の原稿の `./images/setup.webp` は次のように配信されます。

```text
原本      content/articles/my-experiment/images/setup.webp
コピー先  public/article-assets/my-experiment/images/setup.webp
原画像URL /article-assets/my-experiment/images/setup.webp
```

**開発時**は [Next.js の設定](next.config.ts) で画像のリクエストを `/dev-images/` に転送し、記事フォルダの原本を直接返します。前回のビルドで生成した画像が残っていても、編集した原本を確認できます。

**本番環境**では次の手順で本文画像を配信します。

1. ビルド時に[記事チェック](scripts/check-articles.ts)を実行し、公開記事の画像をフォルダ構成ごと `public/article-assets/` にコピーします。
2. [コピー処理](scripts/copy-article-images.ts)で静止画の縦横サイズを取得し、ファイルの内容から識別子を計算します。結果は `.article-image-manifest.json` に保存します。
3. 記事を表示するときに[画像情報を読み取り](lib/articles/image-manifest.ts)、原画像の URL に `?v=識別子` を付けて `next/image` に渡します。ブラウザは表示幅や画面の解像度に応じた画像を取得します。

本文の静止画は、同じ名前で差し替えても内容が変わると識別子が変わり、以前のキャッシュと区別できます。GIF、複数フレームの画像、外部画像、サイズを取得できなかった画像はそのまま表示します。トップのスライドショーや記事一覧のサムネイルにはこの識別子が付かないため、差し替えを確実に反映したい場合はファイル名と `thumbnail` を更新してください。

## 検索結果とリンクのプレビュー

検索用の説明文は全ページで [lib/metadata.ts](lib/metadata.ts) の `SITE_DESCRIPTION` を使います。OGP画像には全公開ページで [public/ogp.png](public/ogp.png)（1200×630px）を使います。記事のサムネイルとは独立しています。開発中は [OGP 画像のプレビュー](http://localhost:3000/ogp) を開いて撮影できます。

サイトの公開 URL は [lib/metadata.ts](lib/metadata.ts) の `SITE_URL` に `https://kaijo-physics.club` として定義しています。Next.js の `metadataBase` にこの値を設定し、ページの正規 URL を絶対 URL に変換します。

## Vercel での公開

Next.js プリセットでビルドコマンドに `npm run build` を使います。出力先は既定のままにします。このコマンドには原稿のチェックと画像の生成が含まれます。`next build` だけを実行すると、これらの処理が省略されます。

記事を削除したり下書きに戻したりすると、次回のビルドでその記事の画像が生成先から外れます。以前のデプロイや取得済みのコピーには反映されません。
