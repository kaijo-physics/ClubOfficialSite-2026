---
title: "Markdown表示テスト"
date: "2026-11-28"
draft: false
thumbnail: "test.jpg"
summary: "Markdownの表示を確認するための記事です。"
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

*斜体のテキスト*

***太字かつ斜体のテキスト***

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

![テスト画像](https://placehold.co/800x450)

![記事内の相対画像](./test.jpg)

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

## 11. 表

| 部品名 | 個数 | 単価 |
| :--- | :---: | ---: |
| LED | 16 | 20円 |
| 抵抗 | 16 | 5円 |
| マイコン | 1 | 800円 |
| 合計 | 33 | 1,200円 |

### 2列の表

| 項目 | 内容 |
| :--- | :--- |
| 名前 | 物理部 |
| 活動日 | 毎週土曜日 |
| 活動場所 | 物理室 |

## 11-2. 崩れやすい表のストレステスト

### 列数が多い表

| ID | カテゴリ | 部品名 | 型番 | メーカー | 個数 | 単価 | 在庫 | 購入先 | 電圧 | 消費電力 | 寸法 | データシート | 更新日 | 担当 | 備考 |
| :--- | :--- | :--- | :--- | :--- | ---: | ---: | :--- | :--- | ---: | ---: | :--- | :--- | :--- | :--- | :--- |
| P-001 | センサー | 温度センサー | TMP36GT9Z | Analog Devices | 12 | 280円 | あり | 秋月電子 | 2.7-5.5V | 50uA | TO-92 | https://example.com/datasheet/TMP36GT9Z | 2026-11-01 | 田中 | Arduinoと接続して温度を測定 |
| P-002 | マイコン | 開発ボード | RaspberryPiPicoW | Raspberry Pi | 8 | 1,200円 | 残りわずか | Switch Science | 5V USB | 0.5W | 51x21mm | https://example.com/docs/RaspberryPiPicoW | 2026-11-02 | 鈴木 | Wi-Fi通信に対応 |
| P-003 | ディスプレイ | 有機ELディスプレイ | 0.96inch128x64I2C | Waveshare | 4 | 980円 | あり | Amazon | 3.3V | 0.08W | 27x27mm | https://example.com/display/0.96inch128x64I2C | 2026-11-03 | 佐藤 | 長い型番と英数字が含まれます |
| P-004 | コネクタ | ピンヘッダ | 2x20Pin2.54mm | Generic | 32 | 50円 | あり | 秋月電子 | - | - | 50.8x2.54mm | https://example.com/parts/2x20Pin2.54mm | 2026-11-04 | 山田 | 予備を含めて多めに購入 |

### セル内に長い英数字がある表

| 項目 | 内容 |
| :--- | :--- |
| 長い識別子 | `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789` |
| 長いURL | https://example.com/products/very-long-product-name/ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789?source=markdown-test&campaign=responsive-layout |
| 長い日本語 | これはセルの中に非常に長い文章を入れた場合でも、表の幅が画面外にはみ出さず、適切な位置で折り返されるかを確認するためのテスト文です。 |
| 混在文字列 | `RaspberryPiPicoW` と日本語の説明文、https://example.com/long-link を同じセルに入れます。 |

### 空欄・記号・長い数値を含む表

| 項目 | 値 | 状態 | 詳細 |
| :--- | ---: | :---: | :--- |
| 空欄 |  | 未設定 | 値が空の場合の表示 |
| 0 | 0 | 無効 | `0` や `false` が正しく表示されるか |
| 大きな数値 | 999999999999999999 | 要確認 | 桁数が多い数値の表示 |
| 記号 | `&lt;&gt; &amp; &quot; &#39; / \\` | 特殊 | Markdownの特殊文字を含むセル |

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
