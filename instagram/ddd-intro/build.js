// インスタ投稿用（4:5 / 1080x1350）DDD解説カルーセルのHTML生成スクリプト
// 手描き水彩風デザイン。キャラクターはオリジナルのSVGマスコット
// （現場役キツネ「げんばさん」＋ 開発役ヘッドホン猫「かいはつくん」）。
// 使い方: node build.js  →  html/slide-01.html 〜 slide-08.html を出力
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'html');

// ---- パレット ----
const INK = '#4a3b2e';
const RED = '#dd6a5a';
const GREEN = '#7fa477';
const BLUE = '#7396c4';
const AMBER = '#e0a84e';

// ---- オリジナルマスコット（自作SVG・絵文字/既存キャラ不使用） ----
// expr: 'happy'(にこにこ) | 'worried'(困り顔) | 'cheer'(目を閉じて笑顔)
const eyes = (expr) => {
  if (expr === 'worried')
    return `<path d="M67 74 L83 69" class="ln" stroke-width="3.5"/><path d="M133 74 L117 69" class="ln" stroke-width="3.5"/>
            <circle cx="78" cy="85" r="6" fill="${INK}"/><circle cx="122" cy="85" r="6" fill="${INK}"/>`;
  if (expr === 'cheer')
    return `<path d="M68 84 Q78 74 88 84" class="ln"/><path d="M112 84 Q122 74 132 84" class="ln"/>`;
  return `<circle cx="78" cy="83" r="6.5" fill="${INK}"/><circle cx="122" cy="83" r="6.5" fill="${INK}"/>
          <circle cx="80.5" cy="80.5" r="2" fill="#fff"/><circle cx="124.5" cy="80.5" r="2" fill="#fff"/>`;
};
const mouth = (expr) => {
  if (expr === 'worried') return `<path d="M90 108 Q95 104 100 108 Q105 112 110 108" class="ln"/>`;
  if (expr === 'cheer') return `<path d="M88 104 Q100 118 112 104" class="ln" fill="#f2b09e"/>`;
  return `<path d="M91 105 Q100 113 109 105" class="ln"/>`;
};
const sweat = (expr) => expr === 'worried'
  ? `<path d="M152 62 q10 14 0 20 q-10 -6 0 -20" fill="#a8c8e8" stroke="none"/>` : '';

// 現場役：キツネの「げんばさん」（ピンクのセーター）
const fox = (expr = 'happy', w = 200) => `
<svg width="${w}" viewBox="0 0 200 210" fill="none">
  <style>.ln{stroke:#6b4f3a;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;fill:none}</style>
  <path d="M62 58 L42 14 L88 40 Z" fill="#efa25d" class="ln" style="fill:#efa25d"/>
  <path d="M138 58 L158 14 L112 40 Z" fill="#efa25d" class="ln" style="fill:#efa25d"/>
  <path d="M60 52 L50 26 L78 42 Z" fill="#f8d3a8" stroke="none"/>
  <path d="M140 52 L150 26 L122 42 Z" fill="#f8d3a8" stroke="none"/>
  <circle cx="100" cy="86" r="54" fill="#efa25d" class="ln" style="fill:#efa25d"/>
  <ellipse cx="100" cy="106" rx="32" ry="21" fill="#fdf1de" stroke="none"/>
  ${eyes(expr)}
  <ellipse cx="58" cy="99" rx="9" ry="5.5" fill="#f3b3a4" stroke="none"/>
  <ellipse cx="142" cy="99" rx="9" ry="5.5" fill="#f3b3a4" stroke="none"/>
  ${mouth(expr)}${sweat(expr)}
  <path d="M62 136 Q100 122 138 136 L146 196 Q100 210 54 196 Z" fill="#f2c4cc" class="ln" style="fill:#f2c4cc"/>
  <path d="M84 148 Q100 156 116 148" class="ln" stroke-width="3"/>
</svg>`;

// 開発役：ヘッドホン猫の「かいはつくん」（グレーのパーカー）
const cat = (expr = 'happy', w = 200) => `
<svg width="${w}" viewBox="0 0 200 210" fill="none">
  <style>.ln{stroke:#5a5560;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;fill:none}</style>
  <path d="M64 52 L52 16 L92 38 Z" fill="#d7dde8" class="ln" style="fill:#d7dde8"/>
  <path d="M136 52 L148 16 L108 38 Z" fill="#d7dde8" class="ln" style="fill:#d7dde8"/>
  <circle cx="100" cy="86" r="54" fill="#d7dde8" class="ln" style="fill:#d7dde8"/>
  ${eyes(expr)}
  <ellipse cx="58" cy="99" rx="9" ry="5.5" fill="#f3b3a4" stroke="none"/>
  <ellipse cx="142" cy="99" rx="9" ry="5.5" fill="#f3b3a4" stroke="none"/>
  <path d="M96 100 L100 104 L104 100" class="ln"/>
  ${expr === 'worried' ? '' : `<path d="M100 104 Q100 109 96 111 M100 104 Q100 109 104 111" class="ln" stroke-width="3"/>`}
  ${sweat(expr)}
  <path d="M44 82 Q46 30 100 28 Q154 30 156 82" stroke="${RED}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <rect x="34" y="72" width="22" height="34" rx="10" fill="${RED}" class="ln" style="fill:${RED}"/>
  <rect x="144" y="72" width="22" height="34" rx="10" fill="${RED}" class="ln" style="fill:${RED}"/>
  <path d="M62 136 Q100 122 138 136 L146 196 Q100 210 54 196 Z" fill="#b9c2cf" class="ln" style="fill:#b9c2cf"/>
  <path d="M78 138 Q100 152 122 138 M100 148 L100 168" class="ln" stroke-width="3"/>
</svg>`;

// キラキラ（4点星）
const spark = (x, y, s, c = AMBER) =>
  `<path transform="translate(${x},${y}) scale(${s})" d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill="${c}"/>`;

// 線画ミニアイコン
const mini = (paths, c, size = 52) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${paths}</svg>`;
const IC = {
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="13" cy="10" r=".8" fill="currentColor"/>',
  list: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5"/><circle cx="17.5" cy="9" r="2.6"/><path d="M16.5 14.7c2.8.2 4.7 2 4.7 4.8"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  follow: '<circle cx="10" cy="8" r="3.5"/><path d="M4 20c0-3.8 2.9-6 6-6s6 2.2 6 6"/><path d="M18 8v6M15 11h6"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
};

// 人物アイコン（部署カード用・フラット自作）
const person = (c) => `
<svg width="72" height="72" viewBox="0 0 72 72">
  <circle cx="36" cy="36" r="34" fill="${c}" opacity=".16"/>
  <circle cx="36" cy="28" r="11" fill="${c}"/>
  <path d="M14 60 C14 44 26 40 36 40 C46 40 58 44 58 60 Z" fill="${c}"/>
</svg>`;

// ---- 共通シェル ----
const shell = (num, body, extraCss = '') => `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<style>
@font-face{font-family:'Zen Maru Gothic';font-weight:400;src:url('../fonts/zen-maru-gothic-japanese-400-normal.woff2') format('woff2');}
@font-face{font-family:'Zen Maru Gothic';font-weight:700;src:url('../fonts/zen-maru-gothic-japanese-700-normal.woff2') format('woff2');}
@font-face{font-family:'Zen Maru Gothic';font-weight:900;src:url('../fonts/zen-maru-gothic-japanese-900-normal.woff2') format('woff2');}
*{margin:0;padding:0;box-sizing:border-box;}
html,body{width:1080px;height:1350px;overflow:hidden;}
body{font-family:'Zen Maru Gothic',sans-serif;color:${INK};background:#faf4e6;position:relative;}
.blob{position:absolute;border-radius:50%;filter:blur(70px);pointer-events:none;}
.b1{width:460px;height:460px;left:-140px;top:-120px;background:rgba(242,196,204,.5);}
.b2{width:420px;height:420px;right:-120px;top:60px;background:rgba(235,214,160,.45);}
.b3{width:520px;height:520px;left:40%;bottom:-200px;background:rgba(178,205,170,.4);}
.grain{position:absolute;inset:0;opacity:.5;pointer-events:none;}
.frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:76px 78px;min-height:0;overflow:hidden;}
.titlebar{display:flex;align-items:center;justify-content:center;gap:26px;margin-bottom:40px;}
.badge{flex:none;width:78px;height:78px;border-radius:50%;background:${RED};color:#fff;
  font-size:44px;font-weight:900;display:flex;align-items:center;justify-content:center;
  box-shadow:0 6px 0 rgba(120,70,50,.15);}
h1{font-size:64px;font-weight:900;letter-spacing:.02em;}
.lead{font-size:38px;font-weight:700;line-height:1.7;text-align:center;}
.lead .rd{color:${RED};}
.lead .soft{font-weight:400;}
.note{font-size:33px;font-weight:700;line-height:1.65;text-align:center;color:#6d5c4b;}
.card{background:rgba(255,255,255,.72);border:3px solid #e7d9bf;border-radius:30px;padding:36px 42px;
  box-shadow:0 8px 0 rgba(120,70,50,.06);}
.bub{position:relative;background:#fff;border:3px solid #e0cfae;border-radius:26px;padding:26px 30px;
  font-size:32px;font-weight:700;line-height:1.55;box-shadow:0 6px 0 rgba(120,70,50,.07);}
.bub::after{content:'';position:absolute;bottom:-19px;left:56px;width:30px;height:30px;background:#fff;
  border-right:3px solid #e0cfae;border-bottom:3px solid #e0cfae;transform:rotate(45deg) skew(12deg,12deg);}
.tag{position:absolute;top:-24px;left:26px;padding:5px 22px;border-radius:999px;color:#fff;font-size:26px;font-weight:900;}
.chk{display:flex;align-items:center;gap:22px;font-size:36px;font-weight:700;}
.chk .ico{flex:none;width:52px;height:52px;border-radius:50%;background:${GREEN};display:flex;align-items:center;justify-content:center;}
${extraCss}
</style></head>
<body>
  <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
  <svg class="grain" width="1080" height="1350"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2"/><feColorMatrix values="0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0 0.32 0 0 0 0.05 0"/></filter><rect width="1080" height="1350" filter="url(#n)"/></svg>
  <div class="frame">${body}</div>
</body></html>`;

const titlebar = (num, title) =>
  `<div class="titlebar"><div class="badge">${num}</div><h1>${title}</h1></div>`;

// ---- 各スライド ----
const slides = [];

// 1. 表紙
slides.push(shell(1, `
<div style="display:flex;justify-content:center;margin-bottom:8px;"><div class="badge">1</div></div>
<div style="position:relative;background:#fff;border:3px solid #efdfc2;border-radius:64px;padding:64px 56px;text-align:center;box-shadow:0 10px 0 rgba(120,70,50,.07);margin-top:26px;">
  <div style="font-size:47px;font-weight:900;line-height:1.65;">
    よくある開発のすれ違い、<br>原因は<br>
    <span style="font-size:76px;color:${RED};">“言葉のズレ”</span><br>
    かもしれません
  </div>
</div>
<div style="display:flex;justify-content:center;margin-top:44px;">
  <div style="background:${GREEN};color:#fff;font-size:36px;font-weight:900;padding:18px 52px;border-radius:20px;box-shadow:0 6px 0 rgba(90,120,80,.25);">
    図解でわかる ドメイン駆動設計（DDD）
  </div>
</div>
<div style="flex:1;display:flex;align-items:flex-end;justify-content:center;gap:30px;">
  <svg width="120" height="200" viewBox="0 0 120 200">${spark(30, 60, 1.6)}${spark(80, 140, 1.1, RED)}</svg>
  ${fox('happy', 300)}
  ${cat('happy', 300)}
  <svg width="120" height="200" viewBox="0 0 120 200">${spark(60, 50, 1.3, GREEN)}${spark(30, 150, 1.0)}</svg>
</div>`));

// 2. あるある
slides.push(shell(2, `
${titlebar(2, 'あるある')}
<div style="display:flex;gap:36px;">
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;">
    <div class="bub" style="min-height:170px;"><span class="tag" style="background:${AMBER};">現場</span>予約を<br>キャンセルしたいです</div>
    ${fox('happy', 190)}
  </div>
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;">
    <div class="bub" style="min-height:170px;"><span class="tag" style="background:${BLUE};">開発</span>レコードを<br>論理削除ですね</div>
    ${cat('happy', 190)}
  </div>
</div>
<div style="display:flex;justify-content:center;margin:10px 0 22px;">
  <svg width="70" height="56" viewBox="0 0 70 56"><path d="M35 4 V38 M18 26 L35 46 L52 26" stroke="${AMBER}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
</div>
<div class="card" style="text-align:center;">
  <div style="font-size:38px;font-weight:900;margin-bottom:26px;">できたものが、微妙に違う…</div>
  <div style="display:flex;align-items:center;justify-content:center;gap:30px;">
    <svg width="240" height="160" viewBox="0 0 240 160">
      <rect x="4" y="4" width="232" height="152" rx="14" fill="#fff" stroke="#d8c6a4" stroke-width="3"/>
      <rect x="4" y="4" width="232" height="38" rx="14" fill="#f2c4cc"/>
      <text x="120" y="86" text-anchor="middle" font-size="26" font-weight="700" fill="${RED}" font-family="Zen Maru Gothic">キャンセル済み</text>
      <rect x="30" y="108" width="180" height="10" rx="5" fill="#e8ddc6"/><rect x="30" y="128" width="120" height="10" rx="5" fill="#e8ddc6"/>
    </svg>
    <div style="font-size:60px;font-weight:900;color:${RED};">≠</div>
    <svg width="240" height="160" viewBox="0 0 240 160">
      <rect x="4" y="4" width="232" height="152" rx="14" fill="#fff" stroke="#d8c6a4" stroke-width="3"/>
      <rect x="4" y="4" width="232" height="38" rx="14" fill="#bcd3b4"/>
      <text x="120" y="86" text-anchor="middle" font-size="26" font-weight="700" fill="${GREEN}" font-family="Zen Maru Gothic">削除フラグ : 1</text>
      <rect x="30" y="108" width="180" height="10" rx="5" fill="#e8ddc6"/><rect x="30" y="128" width="120" height="10" rx="5" fill="#e8ddc6"/>
    </svg>
  </div>
</div>
<div style="flex:1;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;">
  <p class="lead">同じ会議に出ていたのに、<span class="rd">認識がズレる。</span></p>
</div>`));

// 3. 原因
slides.push(shell(3, `
${titlebar(3, '原因')}
<p class="lead">業務の言葉と、システムの言葉が<br><span class="rd" style="font-size:46px;">別物</span>だから。</p>
<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:14px;">
  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
    <div class="bub" style="font-size:30px;">キャンセル</div>
    ${fox('worried', 230)}
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;">
    <div style="font-size:30px;font-weight:900;color:#6d5c4b;margin-bottom:8px;">翻訳</div>
    <svg width="200" height="260" viewBox="0 0 200 260">
      ${[0,1,2,3,4,5].map(r => [0,1,2].map(c => {
        const off = (r % 2) ? -30 : 0;
        return `<rect x="${28 + c * 50 + off}" y="${20 + r * 38}" width="46" height="34" rx="5" fill="#d9c6a8" stroke="#b49b78" stroke-width="2.5"/>`;
      }).join('')).join('')}
      <path d="M6 130 L26 130 M174 130 L194 130" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M18 122 L26 130 L18 138 M186 122 L194 130 L186 138" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
    <div class="bub" style="font-size:30px;">論理削除</div>
    ${cat('worried', 230)}
  </div>
</div>
<p class="note" style="font-size:37px;">翻訳が挟まるたびに、<br>意味が少しずつ<span style="color:${RED};">削れていく。</span></p>`));

// 4. DDDとは
slides.push(shell(4, `
${titlebar(4, 'DDDとは')}
<p class="lead">業務のやり方をそのまま<br>システムの形にする考え方。</p>
<div style="display:flex;justify-content:center;margin:48px 0 40px;">
  <svg width="640" height="240" viewBox="0 0 640 240">
    <rect x="330" y="30" width="280" height="180" rx="22" fill="#adc4e2" stroke="#7d99c0" stroke-width="4"/>
    <rect x="30" y="30" width="280" height="180" rx="22" fill="#f2cf8d" stroke="#d3a955" stroke-width="4"/>
    <circle cx="310" cy="120" r="44" fill="#f2cf8d" stroke="#d3a955" stroke-width="4"/>
    <text x="170" y="108" text-anchor="middle" font-size="38" font-weight="900" fill="#6b5327" font-family="Zen Maru Gothic">業務の</text>
    <text x="170" y="158" text-anchor="middle" font-size="38" font-weight="900" fill="#6b5327" font-family="Zen Maru Gothic">やり方</text>
    <text x="482" y="108" text-anchor="middle" font-size="38" font-weight="900" fill="#33517c" font-family="Zen Maru Gothic">システムの</text>
    <text x="482" y="158" text-anchor="middle" font-size="38" font-weight="900" fill="#33517c" font-family="Zen Maru Gothic">形</text>
  </svg>
</div>
<p class="lead">ツールでも、技術でもなく<br><span class="rd" style="font-size:48px;">「作り方の姿勢」</span>です。</p>
<div style="flex:1;display:flex;align-items:flex-end;justify-content:center;gap:40px;">
  ${fox('happy', 240)}
  <div style="padding-bottom:36px;">${mini(IC.bulb, AMBER, 92)}</div>
  ${cat('happy', 240)}
</div>`));

// 5. 打ち手①
slides.push(shell(5, `
${titlebar(5, '打ち手① : 言葉を揃える')}
<p class="lead">現場も開発も同じ単語を使う。<br><span class="soft">「削除」ではなく</span><span class="rd">「キャンセル」</span>。</p>
<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;">
  ${fox('cheer', 250)}
  <div class="bub" style="font-size:40px;color:${GREEN};border-color:${GREEN};font-weight:900;transform:translateY(-70px);">キャンセル！</div>
  ${cat('cheer', 250)}
</div>
<div class="card" style="display:flex;flex-direction:column;gap:28px;">
  <div class="chk"><span class="ico">${mini(IC.check, '#fff', 32)}</span>会話も、資料も、</div>
  <div class="chk"><span class="ico">${mini(IC.check, '#fff', 32)}</span>システム内部も</div>
  <div class="chk"><span class="ico">${mini(IC.check, '#fff', 32)}</span>全部同じ名前にする。</div>
</div>`, `h1{font-size:52px;}`));

// 6. 打ち手②
slides.push(shell(6, `
${titlebar(6, '打ち手② : 領域を分ける')}
<p class="note" style="margin-top:-18px;margin-bottom:26px;">（境界づけられたコンテキスト）</p>
<p class="lead" style="font-size:34px;">同じ「お客様」でも、見たい情報は違う。<br>無理に1つにまとめず、<span class="rd">部署ごとに分けて</span>考える。</p>
<div style="display:flex;gap:26px;align-items:stretch;margin-top:38px;">
  ${[
    { t: '営業', c: GREEN, items: ['連絡先', '商談履歴', '興味・関心'] },
    { t: '経理', c: RED, items: ['請求情報', '支払い状況', '与信情報'] },
    { t: 'サポート', c: BLUE, items: ['問合せ履歴', '対応状況', '満足度'] },
  ].map(d => `
  <div class="card" style="flex:1;padding:30px 26px;display:flex;flex-direction:column;align-items:center;gap:16px;">
    <div style="font-size:33px;font-weight:900;color:${d.c};border-bottom:4px solid ${d.c};padding:0 14px 6px;">${d.t}</div>
    ${person(d.c)}
    <div style="font-size:29px;font-weight:700;line-height:1.9;color:#5d4c3b;">${d.items.map(i => `・${i}`).join('<br>')}</div>
  </div>`).join('')}
</div>
<div style="flex:1;"></div>
<div class="card" style="text-align:center;border-color:${BLUE};background:rgba(173,196,226,.25);">
  <span style="font-size:34px;font-weight:900;color:#33517c;">それぞれに必要な情報だけを、<br>それぞれの形で扱う。</span>
</div>`, `h1{font-size:52px;}`));

// 7. 何が変わる？
slides.push(shell(7, `
${titlebar(7, '何が変わる？')}
<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:32px;">
  ${[
    { ic: IC.chat, c: GREEN, t: '「これ直せますか」に即答できる', s: '迷いが減り、スピードが上がる' },
    { ic: IC.list, c: AMBER, t: '仕様の認識ズレが減る', s: '手戻りやムダなやり直しが減る' },
    { ic: IC.people, c: BLUE, t: '担当者が変わっても引き継げる', s: '知識がつながり、安心して運用できる' },
  ].map(b => `
  <div class="card" style="display:flex;align-items:center;gap:30px;border-color:${b.c};">
    <div style="flex:none;width:96px;height:96px;border-radius:26px;background:${b.c};display:flex;align-items:center;justify-content:center;">${mini(b.ic, '#fff', 56)}</div>
    <div>
      <div style="font-size:36px;font-weight:900;margin-bottom:8px;">${b.t}</div>
      <div style="font-size:29px;font-weight:700;color:#6d5c4b;">${b.s}</div>
    </div>
  </div>`).join('')}
</div>
<div style="display:flex;align-items:flex-end;justify-content:center;gap:24px;">
  <svg width="90" height="150" viewBox="0 0 90 150">${spark(40, 60, 1.5)}${spark(70, 120, 1.0, RED)}</svg>
  ${fox('cheer', 230)}
  <svg width="90" height="150" viewBox="0 0 90 150">${spark(50, 50, 1.3, GREEN)}${spark(20, 120, 1.0)}</svg>
</div>`));

// 8. まとめ + CTA
slides.push(shell(8, `
${titlebar(8, 'まとめ + CTA')}
<p class="lead">DDD＝<span class="rd">業務を正しく写し取る</span>設計。</p>
<div class="card" style="margin-top:36px;padding:44px 48px;text-align:center;position:relative;">
  <svg width="100%" height="26" viewBox="0 0 800 26" preserveAspectRatio="none" style="position:absolute;top:-14px;left:0;">
    ${Array.from({length:13},(_,i)=>`<circle cx="${44+i*60}" cy="13" r="10" fill="none" stroke="#b49b78" stroke-width="5"/>`).join('')}
  </svg>
  <div style="font-size:38px;font-weight:700;line-height:1.75;">
    第一歩は<br><span style="font-size:48px;font-weight:900;color:${RED};border-bottom:6px solid ${AMBER};">「社内用語集をつくる」</span><br>だけ。
  </div>
</div>
<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:36px;">
  ${fox('cheer', 230)}
  <div style="text-align:center;font-size:30px;font-weight:700;line-height:1.9;white-space:nowrap;">今日からできる、<br>小さな一歩を、<br>一緒に始めましょう！</div>
  ${cat('cheer', 230)}
</div>
<div style="display:flex;gap:30px;">
  <div style="flex:1;display:flex;align-items:center;justify-content:center;gap:18px;background:#fff;border:4px solid ${INK};border-radius:22px;padding:24px;font-size:34px;font-weight:900;">${mini(IC.bookmark, INK, 44)}保存する</div>
  <div style="flex:1;display:flex;align-items:center;justify-content:center;gap:18px;background:${BLUE};border:4px solid ${BLUE};border-radius:22px;padding:24px;font-size:34px;font-weight:900;color:#fff;">${mini(IC.follow, '#fff', 44)}フォローする</div>
</div>`));

// ---- 出力 ----
fs.mkdirSync(OUT, { recursive: true });
slides.forEach((html, i) => {
  fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.html`), html);
});
console.log(`generated ${slides.length} slides in ${OUT}`);
