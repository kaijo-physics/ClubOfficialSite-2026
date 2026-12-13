---
title: "Markdown表示テスト"
date: "2026-11-28"
draft: true
thumbnail: "test.jpg"
---

# Markdown表示テスト

この記事はMarkdownビュワーの動作確認を目的としたテスト記事です。

## 1. 見出し

# 見出し1

## 見出し2

### 見出し3

#### 見出し4

##### 見出し5

###### 見出し6

## 2. テキスト装飾

通常のテキストです。

**太字のテキスト**

_斜体のテキスト_

_**太字かつ斜体のテキスト**_

~~取り消し線のテキスト~~

これは `インラインコード` を含む文章です。

## 3. 段落と改行

これは最初の段落です。
同じ段落内で改行しています。

これは2番目の段落です。

ここで強制改行します。  
次の行に表示されます。

## 4. 箇条書き

- 物理
- 化学
- 数学
  - 微分積分
  - 確率
    - 条件付き確率
    - 確率分布

## 5. 番号付きリスト

1. 実験の準備
2. 実験の実施
3. データの分析
4. 結果の考察

## 6. チェックリスト

- [x] 実験器具の準備
- [x] 回路の設計
- [ ] プログラムの作成
- [ ] 動作確認

## 7. 引用

> 科学において重要なのは、疑問を持ち続けることである。
>
> 複数行の引用も確認します。
>
> > 入れ子になった引用です。

## 8. リンク

[海城中学高等学校](https://www.kaijo.ed.jp/)

[GitHub](https://github.com/)

https://example.com

## 9. 画像

![テスト画像](https://placehold.co/800x450 "800x450のテスト画像")

![記事内の相対画像](./test.jpg "記事内の相対画像")

![存在しない画像](./not-found.png)

## 10. コードブロック

### JavaScript

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet("Physics Club");
```

### Python

```python
import math

for i in range(10):
    print(math.sqrt(i))
```

### TypeScript

```typescript
type Article = {
  title: string;
  date: string;
  tags: string[];
};
```

### 長い1行のコード

```text
https://example.com/articles/markdown-test?parameter=ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&another_parameter=very-long-value
```

### JSON

```json
{
  "title": "Markdown表示テスト",
  "features": ["gfm", "math", "highlight", "relative-image"],
  "enabled": true
}
```

## 10-2. 長いコードブロック

### TypeScript：記事データの集計処理

```typescript
type ArticleRecord = {
  id: string;
  title: string;
  category: "electronics" | "programming" | "experiment";
  tags: string[];
  publishedAt: Date;
  views: number;
  likes: number;
  readingTimeMinutes: number;
  isPublished: boolean;
};

type ArticleSummary = {
  category: string;
  articleCount: number;
  totalViews: number;
  averageViews: number;
  averageReadingTime: number;
  engagementRate: number;
  popularTags: string[];
};

const articles: ArticleRecord[] = [
  {
    id: "article-001",
    title: "Arduinoで温度センサーを使う",
    category: "electronics",
    tags: ["Arduino", "sensor", "temperature"],
    publishedAt: new Date("2026-01-12"),
    views: 1280,
    likes: 84,
    readingTimeMinutes: 8,
    isPublished: true,
  },
  {
    id: "article-002",
    title: "TypeScriptで小さなゲームを作る",
    category: "programming",
    tags: ["TypeScript", "game", "Canvas"],
    publishedAt: new Date("2026-02-03"),
    views: 2140,
    likes: 156,
    readingTimeMinutes: 15,
    isPublished: true,
  },
  {
    id: "article-003",
    title: "ばね振り子の周期を測定する実験",
    category: "experiment",
    tags: ["physics", "measurement", "experiment"],
    publishedAt: new Date("2026-03-21"),
    views: 760,
    likes: 42,
    readingTimeMinutes: 11,
    isPublished: true,
  },
];

function summarizeByCategory(
  records: readonly ArticleRecord[],
): ArticleSummary[] {
  const groups = new Map<string, ArticleRecord[]>();

  for (const record of records) {
    if (!record.isPublished) continue;
    const group = groups.get(record.category) ?? [];
    group.push(record);
    groups.set(record.category, group);
  }

  return [...groups.entries()]
    .map(([category, group]) => {
      const totalViews = group.reduce((sum, item) => sum + item.views, 0);
      const totalLikes = group.reduce((sum, item) => sum + item.likes, 0);
      const totalReadingTime = group.reduce(
        (sum, item) => sum + item.readingTimeMinutes,
        0,
      );
      const tagCounts = new Map<string, number>();

      for (const item of group) {
        for (const tag of item.tags) {
          tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
        }
      }

      const popularTags = [...tagCounts.entries()]
        .sort((left, right) => right[1] - left[1])
        .slice(0, 5)
        .map(([tag]) => tag);

      return {
        category,
        articleCount: group.length,
        totalViews,
        averageViews: totalViews / group.length,
        averageReadingTime: totalReadingTime / group.length,
        engagementRate: totalViews === 0 ? 0 : totalLikes / totalViews,
        popularTags,
      };
    })
    .sort((left, right) => right.totalViews - left.totalViews);
}

console.table(summarizeByCategory(articles));
```

### Python：実験データの統計処理

```python
from __future__ import annotations

from dataclasses import dataclass
from math import sqrt
from statistics import mean, median
from typing import Iterable


@dataclass(frozen=True)
class Measurement:
    trial: int
    elapsed_seconds: float
    distance_meters: float
    temperature_celsius: float


measurements = [
    Measurement(1, 1.42, 0.87, 21.4),
    Measurement(2, 1.38, 0.86, 21.5),
    Measurement(3, 1.45, 0.89, 21.6),
    Measurement(4, 1.41, 0.88, 21.5),
    Measurement(5, 1.39, 0.87, 21.7),
    Measurement(6, 1.44, 0.90, 21.8),
    Measurement(7, 1.37, 0.85, 21.6),
    Measurement(8, 1.43, 0.88, 21.9),
]


def sample_standard_deviation(values: Iterable[float]) -> float:
    numbers = list(values)
    if len(numbers) < 2:
        return 0.0
    average = mean(numbers)
    variance = sum((value - average) ** 2 for value in numbers) / (
        len(numbers) - 1
    )
    return sqrt(variance)


times = [item.elapsed_seconds for item in measurements]
ndistances = [item.distance_meters for item in measurements]
temperatures = [item.temperature_celsius for item in measurements]

average_time = mean(times)
average_distance = mean(distances)
average_temperature = mean(temperatures)
average_speed = average_distance / average_time

print("試行回数:", len(measurements))
print("時間の平均:", round(average_time, 3), "秒")
print("時間の中央値:", round(median(times), 3), "秒")
print("時間の標準偏差:", round(sample_standard_deviation(times), 3), "秒")
print("距離の平均:", round(average_distance, 3), "m")
print("温度の平均:", round(average_temperature, 2), "℃")
print("平均速度:", round(average_speed, 3), "m/s")
```

### CSS：長いスタイル定義

```css
.article-preview-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.5rem;
  width: min(100%, 72rem);
  min-height: 18rem;
  padding: clamp(1rem, 3vw, 2.5rem);
  color: #111827;
  background: linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%);
  border: 1px solid rgb(229 231 235);
  border-radius: 1.5rem;
  box-shadow: 0 1rem 3rem rgb(17 24 39 / 0.08);
  overflow: hidden;
}

.article-preview-card__title {
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 2.25rem);
  font-weight: 700;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

@media (max-width: 640px) {
  .article-preview-card {
    grid-template-columns: 1fr;
    gap: 1rem;
    border-radius: 1rem;
  }
}
```

## 11. 表

| 部品名   | 個数 |    単価 |
| :------- | :--: | ------: |
| LED      |  16  |    20円 |
| 抵抗     |  16  |     5円 |
| マイコン |  1   |   800円 |
| 合計     |  33  | 1,200円 |

### 2列の表

| 項目     | 内容       |
| :------- | :--------- |
| 名前     | 物理部     |
| 活動日   | 毎週土曜日 |
| 活動場所 | 物理室     |

## 11-2. 崩れやすい表のストレステスト

### 列数が多い表

| ID    | カテゴリ     | 部品名             | 型番              | メーカー       | 個数 |    単価 | 在庫       | 購入先         |     電圧 | 消費電力 | 寸法        | データシート                                  | 更新日     | 担当 | 備考                         |
| :---- | :----------- | :----------------- | :---------------- | :------------- | ---: | ------: | :--------- | :------------- | -------: | -------: | :---------- | :-------------------------------------------- | :--------- | :--- | :--------------------------- |
| P-001 | センサー     | 温度センサー       | TMP36GT9Z         | Analog Devices |   12 |   280円 | あり       | 秋月電子       | 2.7-5.5V |     50uA | TO-92       | https://example.com/datasheet/TMP36GT9Z       | 2026-11-01 | 田中 | Arduinoと接続して温度を測定  |
| P-002 | マイコン     | 開発ボード         | RaspberryPiPicoW  | Raspberry Pi   |    8 | 1,200円 | 残りわずか | Switch Science |   5V USB |     0.5W | 51x21mm     | https://example.com/docs/RaspberryPiPicoW     | 2026-11-02 | 鈴木 | Wi-Fi通信に対応              |
| P-003 | ディスプレイ | 有機ELディスプレイ | 0.96inch128x64I2C | Waveshare      |    4 |   980円 | あり       | Amazon         |     3.3V |    0.08W | 27x27mm     | https://example.com/display/0.96inch128x64I2C | 2026-11-03 | 佐藤 | 長い型番と英数字が含まれます |
| P-004 | コネクタ     | ピンヘッダ         | 2x20Pin2.54mm     | Generic        |   32 |    50円 | あり       | 秋月電子       |        - |        - | 50.8x2.54mm | https://example.com/parts/2x20Pin2.54mm       | 2026-11-04 | 山田 | 予備を含めて多めに購入       |

### セル内に長い英数字がある表

| 項目       | 内容                                                                                                                                                               |
| :--------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 長い識別子 | `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`                                     |
| 長いURL    | https://example.com/products/very-long-product-name/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789?source=markdown-test&campaign=responsive-layout |
| 長い日本語 | これはセルの中に非常に長い文章を入れた場合でも、表の幅が画面外にはみ出さず、適切な位置で折り返されるかを確認するためのテスト文です。                               |
| 混在文字列 | `RaspberryPiPicoW` と日本語の説明文、https://example.com/long-link を同じセルに入れます。                                                                          |

### 空欄・記号・長い数値を含む表

| 項目       |                                 値 |  状態  | 詳細                                |
| :--------- | ---------------------------------: | :----: | :---------------------------------- |
| 空欄       |                                    | 未設定 | 値が空の場合の表示                  |
| 0          |                                  0 |  無効  | `0` や `false` が正しく表示されるか |
| 大きな数値 |                 999999999999999999 | 要確認 | 桁数が多い数値の表示                |
| 記号       | `&lt;&gt; &amp; &quot; &#39; / \\` |  特殊  | Markdownの特殊文字を含むセル        |

## 12. 水平線

水平線の上です。

---

水平線の下です。

## 13. 数式

インライン数式：$E = mc^2$

ブロック数式：

$$
F = ma
$$

$$
\int_0^1 x^2 dx = \frac{1}{3}
$$

### 複雑な数式

複数の項を含む二次方程式の解の公式です。

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a},
\qquad a \ne 0
$$

行列の積と固有値問題です。

$$
\begin{bmatrix}
a_{11} & a_{12} & a_{13} \\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}
\begin{bmatrix}
x_1 \\
x_2 \\
x_3
\end{bmatrix}
=
\begin{bmatrix}
b_1 \\
b_2 \\
b_3
\end{bmatrix}
$$

マクスウェル方程式の微分形です。

$$
\begin{aligned}
\nabla \cdot \mathbf{E} &= \frac{\rho}{\varepsilon_0}, \\
\nabla \cdot \mathbf{B} &= 0, \\
\nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t}, \\
\nabla \times \mathbf{B} &= \mu_0\mathbf{J} + \mu_0\varepsilon_0\frac{\partial \mathbf{E}}{\partial t}.
\end{aligned}
$$

確率密度関数と期待値の例です。

$$
\begin{aligned}
f_X(x) &= \frac{1}{\sqrt{2\pi\sigma^2}}
\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \\
\mathbb{E}[X] &= \int_{-\infty}^{\infty} x f_X(x)\,dx = \mu, \\
\operatorname{Var}(X) &= \mathbb{E}\left[(X-\mu)^2\right] = \sigma^2.
\end{aligned}
$$

総和・極限・積分を含む長い式です。

$$
\lim_{n\to\infty}\sum_{k=1}^{n}
\frac{1}{k^2}
= \frac{\pi^2}{6},
\qquad
\int_{0}^{\infty} e^{-\lambda t}\,dt = \frac{1}{\lambda}
\quad (\lambda > 0)
$$

## 14. 特殊文字

&copy; &amp; &lt; &gt;

\*エスケープされたアスタリスク\*

## 15. 脚注

光の速さは一定です。[^1]

[^1]: 真空中の光速は299,792,458 m/sです。

## 16. 長い文字列

ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789

空白を含まない長い英数字は、画面幅を超えずに折り返されるか確認します。

ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789

長い識別子：`thisIsAnExtremelyLongVariableNameThatShouldWrapInsideTheArticleContentWithoutBreakingTheLayout`

長いURL：https://example.com/very-long-path/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789?query=long-value&another-query=another-long-value#section

## 17. 多言語・記号・絵文字

日本語、English、中文、한국어、العربية、Русский、Españolを同じ段落に含めます。

絵文字：🚀 🧪 ⚡️ 🎮 🛠️ 📐

記号：`!@#$%^&*()_+-=[]{}|;:',.<>/?~`

## 18. HTMLタグ

<details>
<summary>クリックして展開</summary>

ここに詳細な説明が表示されます。

</details>

### インラインHTML

<p><strong>太字</strong>、<em>強調</em>、キーボード操作の <kbd>Enter</kbd>、ルビの <ruby>物理<rp>（</rp><rt>ぶつり</rt><rp>）</rp></ruby> を表示します。</p>

### iframe

<iframe width="560" height="315" src="https://www.youtube.com/embed/JuJQAXy_El4?si=AufEnQyUA7m1o0tA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

https://www.youtube.com/watch?v=JuJQAXy_El4

### CSSアニメーション

<details>
<summary>開いて青いバーのアニメーションを確認</summary>
<span class="demo-css-animation" aria-hidden="true"></span>
</details>

### HTMLの許可リスト

<p><span style="color: red">この文字は本文と同じ色で表示されます。</span></p>

## 19. 入れ子要素

> 引用の中に **太字**、`コード`、[リンク](https://example.com/) を含めます。
>
> - 引用内のリスト
> - もう1つの項目

1. 番号付きリストの中に段落があります。

   継続行のインデントが正しく表示されるか確認します。

2. 次の項目です。

## 20. 長文テスト

物理部では、電子工作やプログラミング、物理実験など、さまざまな活動を行っています。文化祭では、日頃の活動をもとにした展示や体験型企画を実施しています。この記事では、長い文章が画面幅に応じて適切に折り返されるかどうかを確認します。

https://www.instagram.com/p/DeNZl-ETo9j/

https://x.com/kaijo_physics/status/2107957432525926732?a=p8ZTz9rQWkQtQbY9Am8&s=20

---

以上でMarkdownの表示テストは終了です。
