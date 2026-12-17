---
title: 電子工作(扇風機を作る)
date: "2020-09-13"
thumbnail: "./index.jpg"
description: "何故、作ろうと思ったか？　購入したもの　プログラム　回路図　感想 終わりに　参考にしたサイト"
---
# 電子工作(扇風機を作る)

## 1.何故、作ろうと思ったか

今年の夏は(最近は毎年ですが)、とても暑かったので少しでも涼しくなろうと、机にも置ける小型扇風機を作ることにしました。

## 2．購入したもの

[秋月電子通商](https://akizukidenshi.com/catalog/)で必要なものを購入しました。

①[Arduino Uno Rev3](https://akizukidenshi.com/catalog/g/gM-07385/)　 ￥2,940

②[サーミスタ](https://akizukidenshi.com/catalog/g/gP-07258/)                ￥50

③[トランジスタ](https://akizukidenshi.com/catalog/g/gI-08746/)　　　  ￥100

④単三電池×２

⑤[電池のケース](https://akizukidenshi.com/catalog/g/gP-10196/)　         ¥50



他にも抵抗(10kΩと220Ω)、モーター、プロペラが必要です。ですが、これは物理部にあったのでそこから使いました。

<img src="./index.jpg" />

## 3．プログラム

ArduinoにArduino IDEでプログラムを書き込み、ある一定の温度になったら扇風機がまわるようにしました。

```c
void setup()
{
    pinMode(9, OUTPUT);
}

void loop()
{
    if (analogRead(0)>500) {
        digitalWrite(9, HIGH);
    } else {
        digitalWrite(9, LOW);
    }
}
```

## 4．回路図

今回作った電子工作の回路図です。

<img src="./image0.jpg" />

<img src="./image1.jpg" />

## 5．感想

今回、初めて電子工作をしました。始めて最初のころは上のようなプログラムが全く理解できず、何を作ればいいのかわかりませんでしたが、参考書を読んだり、先輩に聞いたりすることで少しずつ分かるようになりました。今回の電子工作で一番大変だったことは、プログラムの仕組みを理解することでした。今回は、パソコンで調べて作ったので、このプログラムはサイトを作った人が書いたものです。なので、自分で考えたのではないので、この部分は、こういう動作をさせるプログラミングだということを理解するのが一番大変でした。

## 6．終わりに

今回は、ある一定以上の温度になると自動で羽が回ってくれる仕組みの扇風機を作りました。皆さんも、作ってみたい！と、思いましたか？この装置は、`if (analogRead(0)>500`の500の値を変えると、もっと低い温度でも扇風機が回るようにすることもできます。来年の暑い夏もこれで乗り切ることができると思いました。

### 6.参考にしたサイト

このサイトは、僕がこのサイトを作るのに参考にしたサイトです。

[https://n.mtng.org/ele/arduino/samples/sample25.html](https://n.mtng.org/ele/arduino/samples/sample25.html)
