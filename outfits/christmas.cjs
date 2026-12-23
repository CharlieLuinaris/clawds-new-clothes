// clawds-new-clothes · outfits/christmas.cjs · design, pixels & animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// 圣诞 · 第五套（1223）：她 12/23 发来几段别家 Clawd 的录屏，说「想给我们家自己的小家伙做这些动作和新的一套圣诞衣服」。
// 录屏里那只戴着一顶红帽白边的圣诞帽——这里只借「圣诞帽」这个点子，像素、比例、画法全照他自己的格子：主轮廓 10px、细部 5px，
// 帽子坐在礼帽那个 140×40 的框里，外套坐在马甲的位置上。这一套没有原稿：是我照他的身板直接起的稿，正面、背面都是。
//
// 他是圣诞夜还在送信的信差：戴圣诞帽、穿红短外套，挎包照背，包盖上别一小枝冬青。
// - 帽子：红帽身（亮边两格、右边一道暗面），帽口一圈白绒（下沿一行冷灰影，上沿冒三撮毛，不是一条齐边），
//   帽尖往他身后（画面左后方）翻过去，尖上坠一颗白绒球；绒球跟着帽子的落后（hatLag）晚半拍晃。
// - 外套：比帽子暗半阶的红，领口、下摆一圈白绒，腰上一条黑皮带、正中一颗金扣；外套罩住了马甲，挂在马甲上的表链和怀表就摘了。
// - 背面（侧身露出后背的那几帧）：外套后背整片红、下摆白绒照画；帽尖和绒球本来就在左后方，侧身时正好甩在背后。
// 70pt 下要一眼读成「戴圣诞帽、穿红外套的小信差」：帽口那圈白绒和领口那道白绒把帽子、外套两块红隔开，中间是他的脸。
'use strict';
// 绒球要看上一帧帽子怎么动，得拿上一帧的姿势：和 states/bass-playing.cjs 的 verify 一样直接借 motion.cjs 的 pose()。
// pose() 只看帧号，叫几次都一样（states/README：pose 每帧会被叫两次，只能看 i）
const { STATES, pose } = require('../motion.cjs');

// 颜色名都带 santa 前缀：新动作的补色和衣服的补色撞了名会直接报错，第三批的几支新动作也在画红的、绿的
const palette = {
  santaRed: '#b8323c',        // 帽身
  santaRedDark: '#8c2430',    // 帽身暗面：右边那道斜坡、帽尖翻过来的底面
  santaRedLight: '#d4484f',   // 帽身亮边：帽顶左头两格（光从左上来，和贝雷帽那颗金扣一个方向）
  santaFur: '#f0ece4',        // 白绒：帽口、绒球、领口、下摆
  santaFurShade: '#c8ccd6',   // 白绒的冷灰影：帽口下沿那一行和两头、绒球右下、领口下摆两头
  santaCoat: '#a32b36',       // 外套：比帽子暗半阶（帽身主色和暗面中间那一档）
  santaCoatDark: '#7d1f29',   // 外套暗面：正面右边一列、侧身时背后 20 列
  santaBelt: '#26211f',       // 黑皮带
  santaBuckle: '#e2b04a',     // 金扣
  santaHolly: '#2f6b3e',      // 冬青叶（深的那片）
  santaHollyLight: '#3f8a50', // 冬青叶（亮的那片）
  santaBerry: '#d23a3a'       // 冬青红果
};

// 一格一个字母，'.' 空；同色连着的格子并成一块画（rect 少，转角光栅化也不在格子缝里漏像素）。
// tag 只记在画的第一块上（meta.parts 里一样东西一条，引擎替它加 outfit- 前缀）
const INK = { R: 'santaRed', D: 'santaRedDark', L: 'santaRedLight', W: 'santaFur', G: 'santaFurShade', H: 'santaHolly', h: 'santaHollyLight', b: 'santaBerry' };
function paint(ctx, rows, x0, y0, unit = 5, tag = null) {
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length;) {
      const ch = row[i]; if (ch === '.') { i++; continue; }
      let k = i; while (k < row.length && row[k] === ch) k++;
      ctx.rect(x0 + i * unit, y0 + j * unit, (k - i) * unit, unit, INK[ch], tag);
      tag = null; i = k;
    }
  });
}

// ── 帽子（框里的坐标，28 列 × 5px = 140 宽；第 0 行是 y 0，帽口最底一行 y 35–40 正落在礼帽帽檐那一线、贴着他头顶）──
// 从上往下：
// - y 0  帽顶，只占 x 45–80：伸懒腰 14–22 两只手举在 x 25–45 和 95–115，顶行宽出去就按在帽子上；左头两格亮边。
// - y 5  帽身往左鼓出去一截（x 30–45）——帽尖从这里翻过去往左后方耷拉；右头一格暗面。
// - y 10 帽尖翻过来的底面一格暗红（x 30–35），绒球就挂在它左边；它和帽身之间空一格，看得出尖是「翻过去、垂下来」的，不是帽身鼓了个包。
//        x 10–15 这一列 y 12 以上必须空着：打伞时伞杆从画面 (90,165) 竖到 180，正好穿过这里（umbrellaDryBody 查的就是它）。
// - y 15–25 帽身一级一级往右下放宽，右边一道暗面斜下来；最低那一行 y 25 冒三撮白毛（1 格、2 格、1 格），帽口上沿不是一条齐边。
// - y 30 帽口白绒 x 5–135，比他两边各宽一格，两头一格冷灰收口；y 35 冷灰影 x 10–130，两头再收一格，帽口看着是圆的一圈。
//   白底聊天、纸色浅底上，白绒的边靠这几格灰才看得见——光是一道白，在白底上就成了帽子和脸中间的一道缝。
// 帽身整个不往 y 0 以上冒：伞面最底一行、晕乎乎绕到后面那几颗星、报错的「!」都贴着礼帽顶排（outfits/README「锚点数字」）。
// 眼睛最高顶到框里 y 40（x 25–115），帽子一格都不往 y 40 以下画。
const CAP = [
  '.........LLRRRRR............', // y 0
  '......RRRRRRRRRRRRD.........', // y 5
  '......D.RRRRRRRRRRRRD.......', // y 10
  '........RRRRRRRRRRRRRRD.....', // y 15
  '.......RRRRRRRRRRRRRRRRRD...', // y 20
  '....RRRWRRRRRRRWWRRRRWRRRRD.', // y 25
  '.GWWWWWWWWWWWWWWWWWWWWWWWWG.', // y 30
  '..GGGGGGGGGGGGGGGGGGGGGGGG..'  // y 35
];
// 绒球 15×15：左边上下两个角削掉，右边中间和底下一道冷灰——光从左上来，挂着的一颗球；白底上也靠这道灰认得出圆。
// 歇着时左上角在框里 (15, 10)，底下和帽口白绒之间隔一行红，70pt 下是帽子左上角单独一粒白，不和帽口那道白连成一片
const POMPOM = ['.WW', 'WWG', '.GG'];
const POM_X = 15, POM_Y = 10;
// 躺在地上（睡着、伸懒腰第 6 帧）是半大：5px 的细部缩成 2–3px 只剩一地碎渣，换成 10px 一格的简笔（缩下来每一笔还是 5px）——
// 帽身、往左翻的尖和一粒绒球、帽口白绒和冷灰影。绒球和帽口之间照样隔一行，躺着也认得出是一顶摘下来的圣诞帽
const CAP_ASIDE = [
  '.....LRRR.....', // y −10
  '.WDDRRRRRRD...', // y 0
  '....RRRRRRRRD.', // y 10
  '.WWWWWWWWWWWW.', // y 20
  '..GGGGGGGGGG..'  // y 30
];
for (const [rows, w] of [[CAP, 28], [POMPOM, 3], [CAP_ASIDE, 14]]) for (const r of rows) if (r.length !== w) throw Error(`christmas: row width ${r.length}: ${r}`);

// 绒球晚半拍：看上一帧帽子怎么动，这一帧绒球才甩过去。
// - 竖着：上一帧帽子落后（hatLag ≥ 3，身子往上冲、帽子被压低）→ 绒球再往下坠 5；上一帧帽子浮起来（≤ −3，往下落）→ 绒球往上甩 5。
//   所以蹦起来那一下绒球先坠着，落地那一帧帽子已经砸回头上了、绒球还往上翘一拍，下一帧才落回去。
// - 横着：只认一帧到位的大步——上一帧帽子整顶横挪了 10 以上（身子甩过去、hatShift 跟着甩），这一帧绒球往反方向拖 5。
//   摇头晃脑那种一帧 5 的小晃不跟，不然它一直在抖。
// 5 是一格；帽尖那一格跟着绒球走（见 hat()），甩出去时尖被拉长一格，球不会和尖断开。
// 下面这几帧不晃、绒球回到歇着的位置：每支的第 0 帧（静图、暂停、减少动态效果只画它，也是别的动作切过来接的那一帧），
// 每一段的头尾（能单独循环的段首尾逐像素全等；段末接 next 的那一帧要和下一支的第 0 帧逐像素全等），过渡（handoff）的末帧——接入方切过去才不跳
function restFrame(state, frame) {
  if (frame === 0) return true;
  for (const seg of state.segments || []) if (frame === seg.from || frame === seg.to) return true;
  return !!state.handoff && frame === state.frames - 1;
}
function pompomSwing(ctx) {
  const state = STATES.find((s) => s.id === ctx.state);
  if (!state || !Number.isInteger(ctx.frame) || restFrame(state, ctx.frame)) return [0, 0];
  const N = state.frames, prev = pose(state.id, (ctx.frame - 1 + N) % N), before = pose(state.id, (ctx.frame - 2 + N) % N);
  if (prev.sleep || before.sleep) return [0, 0];
  const lag = prev.hatLag, shift = (p) => p.dx + (p.tool.hatShift || 0), vx = shift(prev) - shift(before);
  return [vx >= 10 ? -5 : vx <= -10 ? 5 : 0, lag >= 3 ? 5 : lag <= -3 ? -5 : 0];
}

function hat(ctx) {
  if (ctx.aside) { paint(ctx, CAP_ASIDE, 0, -10, 10, 'santa-hat'); return; }
  paint(ctx, CAP, 0, 0, 5, 'santa-hat');
  const [dx, dy] = pompomSwing(ctx), px = POM_X + dx, py = POM_Y + dy;
  // 帽尖翻过来那一格跟着绒球走：歇着时就是 CAP 里 y 10 那格暗红，甩出去时多出一格，尖被拉长，球还挂在尖上
  ctx.rect(px + 15, py, 5, 5, 'santaRedDark');
  paint(ctx, POMPOM, px, py, 5, 'santa-pompom');
}

// ── 外套：画布绝对坐标、跟身子一起歪（lean 时套身子的 transform）──
// 顶边醒着取 max(body.y+30, bottom−30)（眼睛最低到 body.y+30，布不爬到眼睛那一行），睡着取 bottom−20（闭眼在 body.y+11–16）。
// 站直 25 高，五行从上往下：领口白绒 · 黑皮带（正中金扣）· 红 · 红 · 下摆白绒；拉长到 30 高时领口、腰带照旧贴着顶，红的那截变长。
// 腰带挨着领口、不放在正中那一行，是让着包带：引擎的包带从左腰 vestTop+2 斜到右边 vestTop+11 再接到包上（vestTop = bottom−20），
// 正中那一段落在 bottom−14 到 bottom−7——腰带放在第三行的话，金扣整个压在包带底下；挨着领口那一行（站直时 bottom−20 到 bottom−15）
// 包带只在最左头擦过，金扣一个像素都不被压。
// 压扁的时候（outfits/README「压扁的时候衣服上的浅色细节会挤成一张嘴」那一条）：
// - 不足 20 高（压 10 以上：大笑笑瘫那 15 帧、委屈抽泣、各种落地那一下）领口白绒不画、那一行是红的——脸底下紧挨着一道白，
//   配上大笑的「∩」眼就是一排牙；腰带、下摆照画，金扣这时会被包带压住大半，站起来就露出来。
// - 不足 15 高（谢幕鞠躬深深鞠下去、求抱抱蹲下去只剩 10 高，蓄力高跳落地 13 高）腰带也不画，只留一截红和下摆白绒——
//   腰带黑、下摆白挤在 10 高里，眼睛底下又是一张嘴；鞠躬第 9 帧还是表情包定帧。
function costume(ctx, { body, bottom }) {
  const x = body.x, w = body.w, side = ctx.side;
  // 背面：侧身而且眼睛藏起来的帧（转身背对着她）——外套后背整片红，只画领口和下摆的白绒，腰带、金扣在前面看不见
  const back = side && [].concat(ctx.p.eyes).every((k) => k === 'hidden');
  const top = ctx.sleep ? bottom - 20 : Math.max(body.y + 30, bottom - 30), h = bottom - top;
  // 按顶边、底边量的几样在压扁时会互相叠：一律剪进 [top, bottom)
  const R = (xx, y, ww, hh, c, tag = null) => {
    const y0 = Math.max(y, top), y1 = Math.min(y + hh, bottom);
    if (y1 > y0 && ww > 0) ctx.rect(xx, y0, ww, y1 - y0, c, tag);
  };
  R(x, top, w, h, 'santaCoat', 'coat');
  // 暗面：正面光从左上来，右边一列压暗（待机时藏在包后面，包甩开的帧露出来）；侧身时背后 20 列压暗，和身子的 skinSide 一个意思
  if (side) R(x, top, 20, h, 'santaCoatDark');
  else R(x + w - 5, top, 5, h, 'santaCoatDark');
  if (h >= 20) {
    // 领口白绒：两头一格冷灰，看着是绕过去的一圈
    R(x, top, w, 5, 'santaFur', 'collar');
    R(x, top, 5, 5, 'santaFurShade'); R(x + w - 5, top, 5, 5, 'santaFurShade');
  }
  if (h >= 15 && !back) {
    // 腰带：正面整条横过去、金扣 20×5 在正中（站直时 x 140–160，正对他两眼中间）；
    // 侧身只画前半截（背后那 20 列暗面之后），金扣转到前头——后背被挎包挡着，露出来的那一截是整片红
    if (side) { R(x + 20, top + 5, w - 20, 5, 'santaBelt', 'belt'); R(x + w - 25, top + 5, 15, 5, 'santaBuckle', 'buckle'); }
    else { R(x, top + 5, w, 5, 'santaBelt', 'belt'); R(x + w / 2 - 10, top + 5, 20, 5, 'santaBuckle', 'buckle'); }
  }
  // 下摆白绒最后画，压扁的时候它在最上面；两头一格冷灰
  R(x, bottom - 5, w, 5, 'santaFur', 'hem');
  R(x, bottom - 5, 5, 5, 'santaFurShade'); R(x + w - 5, bottom - 5, 5, 5, 'santaFurShade');
}

// ── 包盖上的冬青：包的局部坐标（左上角 0,0，宽 35、高 30，包盖是最上面 9 行），引擎套包同一个 transform（engine.cjs 给衣服开的 bag() 口子）──
// 两片叶子一深一亮、往两边张开，两颗红果夹在中间；整枝在包这一块里头（x 1–21、y 0–10），一格都不冒出包顶：
// 身子一压，包顶就贴到右眼底下、害羞的红脸也挨着包顶（第一稿叶尖冒出包顶 5，捧心比心那几帧压了右眼、害羞的红脸也被盖掉）。
// 只占包盖的左半边：待机时右手（画面 210–230）正搭在包盖右半边上
const HOLLY = ['Hbbh', '.Hh.'];
function bag(ctx) {
  paint(ctx, HOLLY, 1, 0, 5, 'holly');
}

module.exports = {
  name: 'christmas',
  label: '圣诞',
  palette,
  hat,
  costume,
  bag,
  // 包照背（不写 hideBag）：他是圣诞夜还在送信的信差。表链和怀表挂在马甲上，外套罩住了马甲，摘了
  hideWatch: true
};
