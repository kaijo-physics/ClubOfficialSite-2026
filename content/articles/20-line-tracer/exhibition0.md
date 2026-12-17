---
title: ライントレーサー
date: "2020-09-13"
thumbnail: "./index.jpg"
description: "ライントレーサーというのは、黒字の板の上に白いラインが引いてあり、そのラインに沿って走るロボットです。  ライントレーサーとはどんなものなのか、どんなライントレーサーを作ったのか、その仕組みなどについて解説します。"
---

# ライントレーサー

![IMG_2347](./index.jpg)

## ライントレーサーとは 
こんにちは。高一です。僕はライントレーサーというものを作りました。  
ライントレーサーというのは、黒字の板の上に白いラインが引いてあり、そのラインに沿って走るロボットです。  
大会も多く、大会では指定されたサイズの中でコースをいかに早く走るかを競います。  

## 今回作ったライントレーサーについて
### コンセプト
手軽に作れること、手に入れやすいパーツで作ること、をコンセプトにしました。
手軽に作れるというのは、ライントレーサーを作るのは初めてだったので、最初から難しいことをやろうとしない方がいいと思ったからです。  
また、ライントレーサーの作り方についてあまりインターネットでも本でも情報が不足しているように感じたので、自分の作ったものを参考にして後輩や一般の方がが簡単にライントレーサーを作れるようにしたい、という思いもあって、出来るだけ簡単にしました。

### 全体像

  ![全体像解説](./image0.jpg)

車体後ろの溝に電池ボックスを入れています。

車体中央にあるのがすべてのパーツをコントロールするマイコン、その前にあるのがモーターをマイコンから制御できるようにするモータードライバーです。

車体の一番前にあるのがフォトリフレクタというセンサーを搭載した基板です。

そしてボディの下にあるのがタミヤのギアボックスとタイヤです。

### パーツ
- PIC16F18877(32Mhz)
- モータードライバー（DRV8835)
- タミヤのギアボックス(モーター付き)
- タミヤのオフロードタイヤ
- ユニバーサル基板
- フォトリフレクタ
- LED
- 抵抗
- タクトスイッチ
- スペーサー
- (3Dプリンターで印刷した)ボディ
- 100均のキャスター

電子部品はすべて秋月電子というお店で買っています。

それ以外のタイヤやキャスターなどは他のお店で揃えました。

それぞれについて軽く説明します。
PIC16F18877はマイコンと呼ばれるものでライントレーサーの脳みそにあたります。マイコンでセンサーから得た情報を処理してモーターの回転数を決定します。  

マイコンからはモーターを動かすほどの大きな電流を流せないので、モータードライバーを使います。

タミヤのギアボックスとタイヤは、ライントレーサーの足にあたります。タミヤのモーターやギアボックスはとても入手性が良いので物理部ではよく使います。  

ユニバーサル基板は、電子部品を繋げ合わせる土台です。
スズメッキ線で半田付けしました。  

フォトリフレクタは赤外線を出して、その反射具合がわかるため、距離や黒さを測ることができます。  
ライントレーサーの場合は、距離が固定されているので、センサーの下がどれくらい黒いか、つまり今線の真ん中にいるのか、右にいるのか、左にいるのかがわかります。  

スペーサーはボディにユニバーサル基板をつけるのに使います。

メインのボディは3Dプリンターで印刷しました。  
丈夫で十分な精度があったため使いました。手軽で便利です。

キャスターは100均のものを瞬間接着剤でつけました。取れそうな気配もなく、滑りも良好です。  

### プログラム
ラインを認識するセンサーは左右2個ずつ合計4個あるのですが、基本方針としては外側二つの比重を内側の1.2倍ほど重くして右の値から左の値を引いてPIDで制御するという感じです。

PID制御についてはここでは割愛します。

```c
#include "mcc_generated_files/mcc.h"

int standardPower = 700;
uint16_t rightMotorDuty;
uint16_t leftMotorDuty;

int rightSensorValue;
int leftSensorValue;
int sensorDiff;
int beforeSensorDiff;
float p_k = 0.23; //0.2
float i_k = 0; // 0.05
float d_k = 2.5; // 1.5
int p;
int i;
int i_sum;
int d;

void steerCar(int angle) {
  PWM6_LoadDutyValue(standardPower - angle); // LEFT
  PWM7_LoadDutyValue(standardPower + angle); // RIGHT
}

void main(void)
{
    // initialize the device
    SYSTEM_Initialize();
    RED_LED_LAT = 1;


    MOTOR_1_SetLow();
    MOTOR_2_SetLow();
    adc_result_t values[6];
    adcc_channel_t SENSORS[6] = {
      RIGHT_MARKER,
      RIGHT_SENSOR_2,
      RIGHT_SENSOR_1,
      LEFT_SENSOR_1,
      LEFT_SENSOR_2,
      LEFT_MARKER
    };
    rightMotorDuty = 200;
    leftMotorDuty = 200;
    bool run = false;
    while (1)
    {
        // motor1 -> RIGHT
        // motor2 -> LEFT
        if(SWITCH_1_GetValue() == 0) {
            BLUE_LED_1_Toggle();
            printf("Toggled LED1\n\r");
            __delay_ms(200);
            if (run) { 
                run = false;
                PWM6_LoadDutyValue(0);
                PWM7_LoadDutyValue(0);
            } else {
                run = true;
            }
        }


        if (run) {
          for (int i = 0; i < 6; i++) {
              values[i] = ADCC_GetSingleConversion(SENSORS[i]);
          }
          rightSensorValue = values[2] + (values[1] * 1.2);
          leftSensorValue = values[3] + (values[4] * 1.2);

          sensorDiff = rightSensorValue - leftSensorValue;
          p = sensorDiff * p_k;
          i_sum += sensorDiff;
          i = sensorDiff * i_k;
          d = (sensorDiff - beforeSensorDiff) * d_k;

          steerCar(p + i + d);

          beforeSensorDiff = sensorDiff;
        }
    }
}
```

主なロジックを書いたらp_k,i_k,d_kの値をそれぞれ動かしては確認を繰り返して調整していきます。

動作としてはスイッチを押すと走りはじめ、スイッチをもう一度押すと止まります。

### 動作について
最初のライントレーサーとしてはまずまずのものになったと思います。緩いカーブでは綺麗に曲がれるのですが、半径10cmのカーブはブレてしまいます。ここは今後改善していきたいところです。  

手軽に作れる、入手しやすいパーツで作るという目標は概ね達成できていると思います。  

# 最後に
最後まで読んでいただきありがとうございました。  
全体雑な説明となってしまってすみません。  
今後、このライントレーサーに関する記事を[物理部公式ブログ](https://kaijo-physics-club.hatenablog.jp/)で公開していきたいと思います。  
また、物理部全体として、[Twitter](https://twitter.com/kaijo_physics)や[Facebook](https://www.facebook.com/KaijoPhysicsLab/)、[YouTube](https://www.youtube.com/channel/UCib1sCU6wLaMBx_gorjD0hw)でも配信していこうと思っているので、フォローやチャンネル登録をよろしくお願いします。
