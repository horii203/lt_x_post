# 即タグ

LT会や勉強会の参加者に、ハッシュタグ付きでXに投稿してもらうためのツールです。

**https://sokutag.vercel.app/**

参加者がQRコードをスマホで読み取ると、ハッシュタグが入った状態でXの投稿画面を開けます。

## 使い方（主催者向け）

1. [即タグ](https://sokutag.vercel.app/)を開き、ハッシュタグを入力します。複数あるときはスペースで区切ります（例：`LT会 JavaScript`）。
2. 「QRコードを作る」を押します。
3. 「大きく表示」を押して、会場のスクリーンに映します。

SNSや告知ページに載せるときは、「URLをコピー」で参加者用ページのURLをコピーできます。

## 参加者の操作

1. スマホでQRコードを読み取ります。
2. 「Xで投稿」を押します。
3. 感想や写真を付けて投稿します。

## 使用ライブラリ

[QR Code Generator for JavaScript](https://github.com/kazuhikoarase/qrcode-generator)（Kazuhiko Arase、MIT License）
