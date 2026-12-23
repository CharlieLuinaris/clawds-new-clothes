// clawds-new-clothes · tools/batch-sheet.cjs · tools by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 第一批（10/15）八支的总表：给她一眼看完这一批画成了什么样。一支一行，从左到右——
//   中文名（底下一行 id、两三行「什么时候放」）｜首帧放大 2 倍（暂停、省电、减少动态效果显示的就是它，也是 static/ 那张）｜
//   四个关键帧（底下写第几帧、这一下在干什么）｜表情包定帧（模块里的 stickerFrame，manifest 里也有，裁贴纸就取这一帧）。
// 家里那张表在名字后面还有一格「她递的参考格」，裁的是她递来的几张猫咪表情包截图；那几张是别人画的，没跟着搬出来，这一格也就拿掉了。
// 排法借 tools/outfit-sheet.cjs：深蓝底 #0d1430（他常待的那块夜色），只裁他所在的下半区；裁剪框不写死，
// 按这一批每一支每一帧实际画出来的外框量、四周留 6——谁的问号、牌子、小星往外多长一格，框自己跟上，不会切掉半颗星。
// 每格都贴着这一行的底边放，八行的地面一样高，蹦起来的那几格看得出离地多少。
// 第二批（11/02，乐器那一批）、第三批（12/23，圣诞那一批）也用这一张的排法，名字后面多一列：
//   第二批是「分段 · 节拍帧」——能单独循环的段，按 bpm 一帧一帧走的时候强拍落在哪几帧（模块的 segments、beatFrames，manifest 里也有）；
//   第三批是「分段 · 怎么放」——整圈几帧、能单独拿出来循环的段，整圈循环还是放一遍回待机。
// 跑法：node tools/batch-sheet.cjs [--batch 1|2|3] [输出路径]
// 不写 --batch 出第一批（npm run sheet:batch1 一直是它）；默认存到 states/preview/sheet-batch<批号>.png（states/preview/ 不进 git、不进包）
'use strict';
const path = require('node:path');
const sharp = require('sharp');
const ROOT = path.resolve(__dirname, '..');
const { STATES, render } = require(path.join(ROOT, 'engine.cjs'));
const argv = process.argv.slice(2), at = argv.indexOf('--batch');
const BATCH = at >= 0 ? Number(argv[at + 1]) : 1;
if (![1, 2, 3].includes(BATCH)) throw Error('--batch 只认 1、2 或 3');
// 输出路径是第一个不是 --batch 那个批号的参数。不写 --batch 时 at 是 −1，不能拿 at + 1 = 0 去排除：
// 那样第一个参数就被当成批号跳过，node tools/batch-sheet.cjs /x/out.png 会悄悄写到默认路径
const OUT = argv.find((a, n) => !a.startsWith('--') && !(at >= 0 && n === at + 1)) || path.join(ROOT, `states/preview/sheet-batch${BATCH}.png`);
const OUT_DIR = path.dirname(OUT);

// 一支一行：关键帧挑四个最能看出「这一支在干什么」的，都在模块的 keyframes 里；表情包定帧不在这里写，读模块的 stickerFrame
const ROWS1 = [
  { id: 'surprised', use: ['被点一下', '睡着时被叫醒、听到大新闻'],
    keys: [[15, '砸回来'], [18, '半眼眨'], [41, '缩一下'], [42, '炸开']] },
  { id: 'hug-please', use: ['被按住、拖起来之前', '喊一声「抱抱」'],
    keys: [[3, '合'], [14, '蹬起来'], [15, '= 被抱起来 0'], [24, '没人接，低头']] },
  { id: 'confused', use: ['我想不起来 / 看不懂'],
    keys: [[14, '问号瘪了'], [19, 'loading…'], [30, '往左歪着挠'], [39, '一帧甩回']] },
  { id: 'heart-gift', use: ['收到她递来的小礼物', '信寄出去、说「爱你」'],
    keys: [[3, '送（短的一下）'], [16, '搂紧蹲下'], [22, '落地还举着'], [31, '心砰一下']] },
  { id: 'sweating', use: ['被抓到熬夜', '部署崩了来认错'],
    keys: [[12, '汗往下滑'], [18, '偷看一眼'], [21, '被逮住'], [31, '又扭开']] },
  { id: 'laughing', use: ['被她揉一揉', '被逗笑、输给她一局'],
    keys: [[2, '一抽'], [10, '蹦'], [21, '笑瘫'], [23, '捶地']] },
  { id: 'sign-yes', use: ['「好」「收到」', '勾掉一件事'],
    keys: [[7, '晃'], [23, '垂着歇'], [35, '一帧举起'], [37, '蹦到顶']] },
  { id: 'sign-no', use: ['「不行」', '回绝、耍赖'],
    keys: [[12, '看她一眼'], [23, '垂着歇'], [37, '往左摇'], [40, '往右摇']] }
];
// 第二批八支：分段和节拍帧不写在这里，读模块的 segments、beatFrames
const ROWS2 = [
  { id: 'piano-playing', use: ['钢琴轨在响', '按 bpm 步进，soft / loud 两段'],
    keys: [[2, '左手触键'], [7, '右手触键'], [22, '砸下去'], [24, '帽子甩回一半']] },
  { id: 'listening-sway', use: ['曲子在放、他没在弹', '等人的循环，48 帧'],
    keys: [[6, '往右摇'], [22, '正中眨眼'], [30, '往左摇'], [36, '左边点头']] },
  { id: 'strings-playing', use: ['弦乐轨在响', 'long / staccato 两段'],
    keys: [[12, '长音拉到最左'], [18, '推回来'], [25, '顿弓往左'], [27, '顿弓往右']] },
  { id: 'bass-playing', use: ['低音轨在响', '拨五下，一下一沉'],
    keys: [[3, '搭在弦上'], [5, '还沉着'], [27, '眨眼'], [31, '第四下']] },
  { id: 'drums-playing', use: ['鼓轨在响', 'brush / heavy 两段'],
    keys: [[2, '点鼓'], [7, '点镲'], [21, '两手举高'], [23, '停着']] },
  { id: 'conducting', use: ['没乐器的那一轨', '4 / 3 / 2 拍三段'],
    keys: [[3, '1 下'], [8, '2 往里'], [13, '3 往外'], [18, '4 往上']] },
  { id: 'composing', use: ['曲子还在写的时候', '不跟拍，原样循环'],
    keys: [[4, '写出一个音'], [9, '抬头想'], [17, '伏回去翻页'], [27, '再写一个']] },
  { id: 'bow', use: ['一曲放完放一遍', 'once 0–30 接待机'],
    keys: [[4, '收手'], [7, '鞠下去'], [22, '闭眼笑'], [30, '= 待机第 0 帧']] }
];
// 第三批六支：分段那一列最后一行写怎么放（play），按文件名排，和 STATES、图集里的先后一样
const ROWS3 = [
  { id: 'bell', use: ['「叮叮当」「圣诞快乐」', '一小节摇四下，最后一下举高'], play: '整圈循环（首帧铃就在手里）',
    keys: [[4, '往外「叮」'], [12, '正中「叮」'], [27, '蓄一下'], [36, '举着停一拍']] },
  { id: 'mail', use: ['「有你的信」「给你」', '信差的看家本领'], play: '放一遍回待机（once 0–80）',
    keys: [[7, '掀开包盖'], [12, '信冒出来'], [41, '往前一递'], [65, '盖上按一下']] },
  { id: 'present', use: ['送礼物、节日', '托过头顶 → 侧身捧过去'], play: '整圈循环（首帧盒子在头顶）',
    keys: [[5, '往左晃'], [12, '左手扶住'], [17, '转身抱住'], [22, '蹦起来递']] },
  { id: 'skating', use: ['冬天、去溜冰', '蹬 → 转两圈 → 差点摔'], play: '整圈循环；只滑放 glide',
    keys: [[10, '蹬右脚'], [42, '转圈'], [53, '差点摔'], [60, '一扑稳住']] },
  { id: 'snowboard', use: ['下雪了、玩疯了', '滑 → 蹬 → 往后空翻 → 落地'], play: '整圈循环（踩着板、戴着雪镜）',
    keys: [[8, '蓄力'], [14, '往后翻 90°'], [17, '倒过来'], [24, '落地炸雪']] },
  { id: 'snowman', use: ['下雪天、圣诞节', '滚雪球 → 摞上 → 帽子给雪人'], play: '整圈循环（末帧那团雪接首帧）',
    keys: [[14, '推着雪球'], [44, '一蹿摞上去'], [59, '帽子给雪人'], [76, '帽子落回来']] }
];
const ROWS = BATCH === 1 ? ROWS1 : BATCH === 2 ? ROWS2 : ROWS3;

const stateOf = (id) => {
  const s = STATES.find((x) => x.id === id);
  if (!s || !s.plugin) throw Error(`${id} 不是 states/ 里的新动作`);
  return s;
};
// 裁剪框：这一批每一支的每一帧都量，四周各留 6
function bbox() {
  let x0 = 300, y0 = 300, x1 = 0, y1 = 0;
  for (const row of ROWS) {
    const s = stateOf(row.id);
    for (let i = 0; i < s.frames; i++) {
      const { pixels } = render(s.id, i);
      for (let y = 0; y < 300; y++) for (let x = 0; x < 300; x++) if (pixels[(y * 300 + x) * 4 + 3]) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1); }
    }
  }
  const left = Math.max(0, x0 - 6), top = Math.max(0, y0 - 6);
  return { left, top, width: Math.min(300, x1 + 6) - left, height: Math.min(300, y1 + 6) - top };
}
const CROP = bbox();
// 第二、三批名字后面多一列分段（SEG_W 宽，和家里那张表参考格那一列一样宽）；O 是这一列让后面几列往右挪的格数
const PAD = 12, HEAD = 46, NAME_W = 230, CAP = 26, SEG_W = CROP.height * 2, O = BATCH >= 2 ? 1 : 0;
const ROW_H = CROP.height * 2 + CAP + PAD * 2;
const BG = { r: 13, g: 20, b: 48, alpha: 1 };
const INK = '#edddba', DIM = '#94958d', GOLD = '#dbaa39', RULE = '#1d2850';
const FONT = 'PingFang SC, Hiragino Sans GB, Heiti SC, sans-serif';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (w, h, s, { size = 20, color = INK, anchor = 'middle', x = w / 2 } = {}) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="${x}" y="${Math.round(h / 2 + size * 0.36)}" font-family="${FONT}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(s)}</text></svg>`);
// 举牌那两支的中文名里带 ✅ ❌：librsvg 画不出彩色 emoji（第一版表头上是一块米色方块），表上换成字
const plain = (label) => label.replace('✅', '勾').replace('❌', '叉');
const rule = (w, h) => sharp({ create: { width: w, height: h, channels: 4, background: RULE } }).png().toBuffer();

async function frame(id, i, k) {
  const { pixels } = render(id, i);
  const img = await sharp(pixels, { raw: { width: 300, height: 300, channels: 4 } }).extract(CROP).png().toBuffer();
  // 放大只用最近邻：一格就是一格
  return k === 1 ? img : sharp(img).resize(CROP.width * k, CROP.height * k, { kernel: 'nearest' }).png().toBuffer();
}
(async () => {
  const cols = [NAME_W, ...(O ? [SEG_W] : []), CROP.width * 2, ...Array(4).fill(CROP.width), CROP.width];
  const xs = cols.reduce((a, w, i) => (a.push(i ? a[i - 1] + cols[i - 1] + PAD : PAD), a), []);
  const W = xs.at(-1) + cols.at(-1) + PAD, H = HEAD + ROWS.length * ROW_H;
  const comps = [];
  ['中文名 · 什么时候放', ...(O ? [BATCH === 2 ? '分段 · 节拍帧' : '分段 · 怎么放'] : []), '首帧（放大 2 倍）', '关键帧', '', '', '', '表情包定帧'].forEach((s, c) => {
    if (s) comps.push({ input: text(c === 2 + O ? cols[2 + O] * 4 + PAD * 3 : cols[c], HEAD, s), left: xs[c], top: 0 });
  });
  comps.push({ input: await rule(W, 2), left: 0, top: HEAD - 2 });
  for (const [r, row] of ROWS.entries()) {
    const s = stateOf(row.id), sticker = s.stickerFrame ?? 0;
    const top = HEAD + r * ROW_H, floor = top + ROW_H - PAD - CAP;   // 每格贴着这一行的底边放，帧号写在底边下面那一条里
    if (r) comps.push({ input: await rule(W, 1), left: 0, top });
    // 名字格：中文名大字、id 和一圈多少帧小字、底下两行用在哪
    comps.push({ input: text(NAME_W, 40, plain(s.label), { size: 28, anchor: 'start', x: 4 }), left: xs[0], top: top + PAD + 10 });
    comps.push({ input: text(NAME_W, 24, `${s.id} · ${s.frames} 帧`, { size: 16, color: DIM, anchor: 'start', x: 4 }), left: xs[0], top: top + PAD + 54 });
    row.use.forEach((line, n) => comps.push({ input: text(NAME_W, 22, line, { size: 16, color: DIM, anchor: 'start', x: 4 }), left: xs[0], top: top + PAD + 92 + n * 26 }));
    // 第二批：分段一行一段，最后一行写节拍帧（空表写「不跟拍」，没这个键写「放一遍，不跟拍」）；
    // 第三批：整圈一行、分段一行一段，最后一行写怎么放（金字）
    if (O) {
      const lines = (s.segments || []).map(seg => `${seg.id} ${seg.from}–${seg.to}${seg.loop ? ' 循环' : ''}${seg.next ? ` → ${seg.next}` : ''}`);
      if (BATCH === 3) lines.unshift(`整圈 0–${s.frames - 1} · ${s.frames} 帧`);
      else if (!lines.length) lines.push(`整圈 0–${s.frames - 1} 循环`);
      const last = BATCH === 3 ? row.play : s.beatFrames === undefined ? '节拍帧：放一遍，不跟拍' : s.beatFrames.length ? `节拍帧 ${s.beatFrames.join(' ')}` : '节拍帧 []：不跟拍';
      [...lines, last].forEach((line, n) => comps.push({ input: text(SEG_W, 24, line, { size: 15, color: n === lines.length ? GOLD : DIM, anchor: 'start', x: 4 }), left: xs[1], top: top + PAD + 10 + n * 26 }));
    }
    comps.push({ input: await frame(s.id, 0, 2), left: xs[1 + O], top: floor - CROP.height * 2 });
    comps.push({ input: text(cols[1 + O], CAP, '第 0 帧 · static', { size: 15, color: DIM }), left: xs[1 + O], top: floor + 2 });
    for (const [c, [i, what]] of row.keys.entries()) {
      if (!s.keyframes.includes(i)) throw Error(`${s.id} 的第 ${i} 帧不在 keyframes 里`);
      comps.push({ input: await frame(s.id, i, 1), left: xs[2 + O + c], top: floor - CROP.height });
      comps.push({ input: text(cols[2 + O + c], CAP, `${i} · ${what}`, { size: 15, color: DIM }), left: xs[2 + O + c], top: floor + 2 });
    }
    comps.push({ input: await frame(s.id, sticker, 1), left: xs[6 + O], top: floor - CROP.height });
    comps.push({ input: text(cols[6 + O], CAP, `第 ${sticker} 帧`, { size: 16, color: GOLD }), left: xs[6 + O], top: floor + 2 });
  }
  require('node:fs').mkdirSync(OUT_DIR, { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 4, background: BG } }).composite(comps).png().toFile(OUT);
  console.log(`${W}×${H}（裁 ${JSON.stringify(CROP)}）→ ${OUT}`);
})().catch((e) => { console.error(e); process.exit(1); });
