---
title: Firebaseでウェブアプリづくりしてみませんか
date: "2021-11-06"
thumbnail: "./index.jpg"
description: "Firebaseというサービスを使ったウェブアプリづくりについて解説します。"
---

# Firebaseでウェブアプリづくりしてみませんか?

「Firebase」というものを知っているでしょうか？

FirebaseはFirebase,inc.が開発したモバイル・Webプラットフォームで、その後2014年にGoogleに買収されたサービスです。

Firebaseには19の製品(機能)があり、分析や開発、AIなどが使えるようになります。

この記事ではこの中でも「開発」に分類されるFirebase Realtime Databaseを紹介させていただきます。

## Realtime Databaseでできること

Firebase Realtimeデータベースとは名前の通りクラウドのデータベースです。しかし、Realtime Databaseはブラウザ側でリロード(再接続)をしなくてもデータベースの内容をすぐに反映させることができるので、チャットアプリなどが容易に作れるようになります。

## 実際に使うと

Firebaseは管理を「Firebase Console」というサイトで行うのですが、直感的にわかりやすいため簡単に操作できます。

また、FirebaseアプリケーションでGoogle Analyticsを有効にしておくと、作ったアプリケーションの利用者についての統計を見ることができます。

![](./index.jpg)

また、Firebaseを使ってウェブアプリを作る際のコードは延々と長いのを書く必要はなく、

```js
const firebaseApp = initializeApp({
  apiKey: "APIKEY",
  authDomain: "AUTHDOMAIN",
  databaseURL: "DATABASEURL",
  projectId: "PROJECTID",
  storageBucket: "STRAGEBUCKET",
  messagingSenderId: "MESSAGINSENDERID",
  appId: "APPID",
  measurementId: "MEASUREMENTID"
});
```

でFirebaseアプリと連携させて

```js
import { 使う機能名 } from "firebase/使う機能の部類";
```

で関数を読み込むことですぐに使うことができます。

## 使う際の注意

Firebaseは毎年(毎月)のようにアップデートが行われており、一般の方のブログから学ぶとバージョンが異なっていて使えない、という場合が多くあります(僕もこれに悩まされていました)。なので、使う際は[Firebase公式ドキュメント](https://firebase.google.com/docs)で学ぶのがいいと思います。
