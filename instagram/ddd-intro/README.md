# DDD解説 インスタ投稿用カルーセル（4:5 / 8枚）

「図解でわかるドメイン駆動設計（DDD）」のInstagramカルーセル投稿用画像です。
手描き水彩風デザインで、キャラクターはオリジナルのSVGマスコット
（現場役のキツネ＋開発役のヘッドホン猫）を使用しています。

## 構成

- `build.js` — スライドHTMLの生成スクリプト（デザイン・文言はすべてここで管理）
- `fonts/` — Zen Maru Gothic（丸ゴシック・SIL Open Font License）
- `html/` — 生成されたスライドHTML（1080×1350）
- `png/` — 投稿用PNG（1080×1350 / 4:5）

## 再生成の手順

```bash
node build.js
for i in 01 02 03 04 05 06 07 08; do
  chromium --headless=new --no-sandbox --hide-scrollbars \
    --force-device-scale-factor=1 --window-size=1080,1350 \
    --screenshot=png/slide-$i.png "file://$PWD/html/slide-$i.html"
done
```

文言やデザインを変えたいときは `build.js` を編集して上を再実行するだけです。
