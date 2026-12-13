# 記事の追加と表示

1記事につき `content/articles/<slug>/` を作ります。直下に好きな名前の `.md` を1つだけ置き、画像も同じ記事フォルダに保存してください。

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

- `title` は公開記事で必須です。本文側の先頭の `# タイトル` は不要です。
- `date` は任意。指定する場合は `YYYY-MM-DD`（例: `"2026-10-03"`）。YAMLの日付は文字列に変換します。厳密な形式・実在日付の検証は行いません。一覧は日付の新しい順、日付なしは末尾です。
- `draft` は省略すると `false`。`true` の記事は一覧・記事URL・画像URLからアクセスできません。
- `thumbnail` は任意。サムネイルは記事フォルダ内の相対パスです。
- 本文画像も記事フォルダ基準の相対パスを使えます。外部URLや `/` 始まりのURLはそのまま扱います。
- 本文画像の `[]` 内は代替テキストです。画像パスの後に引用符で囲んだ説明を書くと、画像の下に表示されます。
- PNG・JPEG・WebP・GIF・AVIFを配信します。Markdown、HTML、SVG、動画、PDFなどは現在の画像ルートから配信しません。
- フォルダがない場合は404、Markdownが0個または複数の場合、公開記事の `title` が空か文字列以外の場合、`date` が文字列・YAMLの日付以外の場合は原稿エラーです。
- 本文には `<details>`・`<summary>`・`<kbd>` などの許可されたHTMLを書けます。表示時にスクリプト、インラインスタイル、イベント属性、危険なURLを除外します。
- `<iframe>` は共有メニューなどの埋め込みコードを本文に貼り付けて使います。`width`・`height`・`allow`・`allowfullscreen`・`referrerpolicy` などは、記述した値で表示します。埋め込み先のサイトが iframe 表示を許可している必要があります。
- HTTP または HTTPS の URL を段落に単独で貼ると、タイトル・ドメイン・OGP画像のリンクカードになります。YouTube の動画URLは本文幅のプレーヤーになります。

## 処理の役割

| 場所                                            | 役割                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| `lib/articles/repository.ts`                    | サーバー専用。Markdown探索、frontmatterの解析、公開判定、一覧、画像読み込み |
| `lib/articles/types.ts`                         | 一覧用の `ArticleSummary` と本文付きの `Article` の型                       |
| `lib/articles/urls.ts`                          | 記事リンクの組み立てと、相対画像パスから公開URLへの変換                     |
| `components/articles/`                          | トップと記事一覧で使う記事カード・行・サムネイル・日付の表示                |
| `app/articles/[slug]/_components/`              | Markdown本文の表示、本文画像URLの変換、コードのコピー                       |
| `app/articles/page.tsx`                         | 記事一覧ページ                                                              |
| `app/articles/[slug]/page.tsx`                  | 記事取得、404、タイトルと本文の表示                                         |
| `app/article-assets/[slug]/[...parts]/route.ts` | 画像の読み込み結果をHTTPレスポンスに変換                                    |

- `listPublishedArticles(): Promise<ArticleSummary[]>` は、公開記事の概要を新着順で返します。
- `getPublishedArticle(slug): Promise<Article | null>` は、公開記事を本文付きで返します。不在・下書きの場合は `null` を返します。
- `resolveArticleImageUrl(slug, imagePath): string | undefined` は、サムネイルと本文画像の相対パスを公開URLに変換します。
- `readPublishedArticleImage(slug, parts)` は、公開記事内の許可された画像を読み、データとContent-Typeを返します。

`thumbnailUrl` は表示用のURLです。`content` はfrontmatterを除いたMarkdown文字列です。ホームは `ArticleCardGrid`、記事一覧ページは `ArticleList` を使い、記事ごとの表示は `ArticlePreview` を共用します。

## Vercel

記事の更新はGitへ反映して再デプロイします。`next.config.ts` の `outputFileTracingIncludes` で記事ファイルをサーバー処理に同梱します。Route Handlerを利用するため、`output: 'export'` は使用しません。

画像は元ファイルを返します。最小構成では画像最適化や永続キャッシュを加えていません。公開済み画像を後から下書きにしても、以前取得されたコピーまで取り消すことはできません。
