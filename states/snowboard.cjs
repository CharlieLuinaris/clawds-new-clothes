// clawds-new-clothes · states/snowboard.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 滑雪板：他踩一块钴蓝紫的滑雪板往下冲，地在脚底下往后滚，板尾的雪沫一路往后飞；身子压低、两手一高一低地压平衡，过一个弯起一下身；
// 蓄力一蹲，一帧蹬起来，人带板子在半空往后翻一整圈——四个 90° 的整转（转 90°、180°、270°、回正），每个朝向停两三帧，
// 帽子每转一下晚半拍、往转来的那边偏一格，下一帧跟上；落地一蹲，两边雪沫炸开，站直，再压低滑回第一帧。
// 第三批（1223 圣诞那一批）。她 12/23 递的录屏里别处的 Clawd 在滑雪板上空翻，只拿了动作的点子和节拍，像素、比例、画风照我们家的小家伙。
//
// 护目镜（只这一支有）：琥珀镜片 gogglesAmber #f0b443，一整副外框 90×30、黑框 5，当中一道 10 宽的黑梁分成左右两片，各带一格 white 高光，
// 两边各一截带子接到身子两边：10 高，上一行板面紫、下一行板底钴蓝，和板子同一副两色撞边。第一版带子是 5 高的一道黑，
// 和黑框连成一气，正脸读起来像一副方框黑眼镜 / 面罩（复审说的）；带子一宽、一上颜色，两边那两截一眼是绑在头上的松紧带，镜框还是那圈黑。
// 压在眼睛那一行：眼睛是小方点（dot 10×10），落在镜片里、四周都隔着一圈琥珀——
// 第一稿是一整块 90×25 的琥珀面罩，70pt 下整张脸成了一条黄带，认不出是他；第二稿是两片 30×30 的小方镜，像一副方框眼镜不像雪镜；
// 现在这副一眼是雪镜，脸两边、镜梁上下还露得出肉色。睁眼（10×20）放进 20 高的镜片会上下顶着黑框，整支只用小方点，眨眼是闭眼往上挪 5（gazeY −5），
// 正好是小方点的下半截。镜片只画在帽檐底下：帽子沉、帽子被起跳压下来的帧，帽檐盖住顶框，从不压帽檐（verify 逐像素量）；
// 压到 10 的帧（蓄力、落地）脸只剩 25 高，整副往上挪 5、顶框藏进帽檐底下，眼睛也 gazeY −5 跟上去，镜片和眼睛在画面上一个像素不动。
//
// 板（props 层，跟着人转）：板面 boardViolet #8a5bd6、板底 boardCobalt #5b6cd6，两色上下撞边；160 长、10 厚，头尾各往上翘一格。
// 踩在板上整个人离地 10（jump −10，板底贴着雪面 273），和指挥站台子、弹琴坐凳子一样，整支登记 airborne。
// 地：雪面一道 snowIce 虚线（paper 层，273–278），每帧往左滚 10，48 帧正好 24 个周期，循环接得上。
//
// 雪（复审后重画）：一团雪三个色——左上沿受光那一两格 earWhite，身子冰蓝 snowIce，右下最暗那一两格 snowDeep，最小那粒整粒冰蓝。
// 第一版是白雪只在右下垫一格 blue（指挥棒垫影子的老办法）：深底上是一团白，可放到白底、冷蓝的亮底上白的整团没了，
// 只剩几粒零散的青点，「雪沫往后飞」「落地炸开」都读不出来。现在白的只是左上那道亮边，浅底上缺一个角、还是圆圆的一团冰蓝；
// 深底上是一团带亮边的雪。灰白底带蓝灰花纹的亮底上三个色都认得出：白的比底亮、冰蓝偏蓝、深蓝暗一大截。
// 两个蓝都往钴蓝那边偏一点、灰一点，比板底的钴蓝浅，不跟板子的钴蓝紫抢，也不是老 blue 那种青。
// 雪面那道虚线也从 earShade 换成了 snowIce：earShade 落在白底上淡得快没了，地一没，「在往下冲」就少了一半。
//
// 空翻用引擎第三批开的口子 tool.spin（engine.cjs，整只按 90° 的整数倍绕身子中心转）：人和身上的每一层跟着转，
// paper（地）、effects（雪）两层留在原地；转 90° 时宽高对调，5px 的块还落在 5 格上，像素一个不糊。他往右滑，往后翻是逆时针：
// 先头朝后（左）、再倒过来（板在上）、再头朝前（右）、回正。翻的那几帧眼睛都是小方点（10×10），转过来还是 10×10，check-art 的眼睛尺寸白名单不用改。
// 离地高度按转出来的外框排：转 90° / 270° 时人竖起来 160 高（板长），要离地 50 以上才不落进雪里；转 180° 帽子在最底下。verify 量「人一个像素都不落到雪面 273 以下」。
//
// 帽子、挎包、怀表都照引擎的差分走（换装自动接上）：起跳那一帧帽子被压下来 5、往上冲还压着，别的帧一律扣在头上。
// 引擎收尾按上一帧的起落自动给帽子加 0.5·(上一帧 jump − 这一帧 jump)，这一支起落一帧就是 15–35，自动算出来的 17.5、7.5 不在 5 格上，
// 还会把帽檐压到离眼睛只剩 1px（镜片挤成一条线），所以 pose 先把它算出来抵掉，帽子落后多少照这里定的整格数走。
// 空翻每转到一个新朝向的头一帧，帽子在身子的坐标里往右挪 10（hatShift，逆时针转时这是转来的方向——帽子还留在半拍以前），下一帧跟上；转完回正那一帧也偏一下。
// 第一版那一帧还让帽子离头 10（被甩出去一格）、回正往下落又浮起来 5：礼帽底下那道缝是背景色，穿风雪帽时缝夹在米色毛圈和雪镜的黑顶框中间，
// 深底上读成一条加厚的黑面罩。现在帽子只往转来的那边偏、不离头，整支每一帧头顶那一行都被帽子盖着（verify 第七条，空中、转着的帧也量）。
//
// 手：滑着两手张开压平衡，一高一低（左高右低 / 左低右高，高低差 15），每过一个弯（8 帧）起一下身、两手端平再换边；
// 右手一律放在挎包外头（画在 x 225 起，包到 224 为止），左手贴着身子左边——第一版右手画在 215，滑着盖住包盖一角、落地往下按时压住包的上半截。
// 空中两手抬到脸两边（左 65–85、右 215–235），比包顶高出一截：转 270° 那几帧右边朝下，右手要是往外挪，人就落进雪里，所以空中右手不挪、往上抬。
//
// 节拍（48 帧，3.2 秒）：
//   0–7    滑（第一个弯）：0–4 压低、左手高右手低，5–7 起身（压 0、拉长 5、压 0）、两手端平
//   8–10   蓄力：压 10、两手往下收、抬眼
//   11     蹬：一帧从 −10 到 −45、拉长 5，两手甩上去，板底下的雪炸开——全片那一下一帧到位的大步
//   12     往上冲（−60），帽子还被压着
//   13–15  转 90°（逆时针，头朝后）　16–18 转 180°（倒过来，板在上）　19–21 转 270°（头朝前）
//   22–23  回正、往下落
//   24–26  落地：一帧砸回板上压 10，两手往下按，两边雪沫炸开往外往上飞
//   27–31  站直：压 5、压 0、拉长 5 停两帧、压 0
//   32–39  再压低滑（第二个弯，左手高）：34–35 眨眼，37–39 起身
//   40–47  第三个弯（换成右手高）：45–47 起身端平，接回第一帧
// 滑着的那 24 帧是三个 8 帧的弯：每个弯压低五帧（帽檐底 208），再起身三帧（203、198、203）、颠 10 又落回去，两手每个弯换一次边、起身那三帧端平——
// 第一版这 24 帧只有两下小包和一次眨眼，70pt 下读成「站在一条紫线上」。帽子拉下来 5 是跟着头走的：压 5 拉 5 和压 10 不拉，帽子、雪镜、眼睛
// 在画面上一个像素不差（只有手跟着头顶挪 5），所以颠是靠起身，不靠再往下压。板尾的雪沫也大了一档（最大那团 20 见方）。
//
// 首帧（静图）：压低身子滑着、左手高右手低、板尾甩雪——暂停、省电、减少动态效果时就是他踩着板往前冲。
// 表情包定帧第 11 帧：蹬起来那一下——正脸、两手甩上去、板底下两团雪炸开，30pt 下一眼是他在玩雪。
// 第一版定的是 17（倒过来、板在头顶）：30pt 下帽子在底、板在顶，认他得靠马甲和包；雪改完以后两张并排比过，11 更一眼是他。
// 眨眼 34–35：一起出圣诞那一批里摇铃铛 40、送礼物 45，提灯 44，待机 12 / 36，都错开。
// 接线：整圈 0–47 循环（滑 → 翻 → 落地 → 滑；末帧是第三个弯起身端平那一下，接回首帧压低、换回左手高，和片里每个弯换手那一步一样大——
// 接缝 10，片里最大一步是蹬起来那一下 75；地和雪按自己的周期接着走），不做放一遍回待机的段——
// 他踩着板、戴着雪镜，切回 idle 那一下板子和雪镜会凭空没了。
const RIDE = -10;
const N = 48;

// ── 节拍表 ──
// arms：A 左高右低、B 左低右高、M 端平（起身那三帧）、wind 往下收、air 抬到脸两边、land 往下按、stand 站直垂在两边
const PLAN = [];
for (let i = 0; i < N; i++) PLAN.push({ phase: 'ride', jump: RIDE, squash: 5, spin: 0, arms: 'A' });
const set = (i, o) => Object.assign(PLAN[i], o);
// 三个弯：0–7、32–39 左手高，40–47 右手高；每个弯前五帧压低，后三帧起身（压 0、拉长 5、压 0）、两手端平
const RISE = [0, -5, 0];
for (const [from, arms] of [[0, 'A'], [32, 'A'], [40, 'B']]) {
  for (let k = 0; k < 8; k++) set(from + k, k < 5 ? { arms } : { squash: RISE[k - 5], arms: 'M' });
}
for (const i of [8, 9, 10]) set(i, { phase: 'wind', squash: 10, arms: 'wind' });
set(11, { phase: 'pop', jump: -45, squash: -5, arms: 'air' });
set(12, { phase: 'air', jump: -60, squash: 5, arms: 'air' });
[[13, -65], [14, -70], [15, -70]].forEach(([i, j]) => set(i, { phase: 'air', jump: j, squash: 5, spin: -90, arms: 'air' }));
[[16, -70], [17, -70], [18, -65]].forEach(([i, j]) => set(i, { phase: 'air', jump: j, squash: 5, spin: -180, arms: 'air' }));
[[19, -60], [20, -55], [21, -50]].forEach(([i, j]) => set(i, { phase: 'air', jump: j, squash: 5, spin: -270, arms: 'air' }));
set(22, { phase: 'air', jump: -40, squash: 5, arms: 'air' });
set(23, { phase: 'air', jump: -25, squash: 0, arms: 'air' });
for (const i of [24, 25, 26]) set(i, { phase: 'land', squash: 10, arms: 'land' });
[[27, 5], [28, 0], [29, -5], [30, -5], [31, 0]].forEach(([i, s]) => set(i, { phase: 'stand', squash: s, arms: 'stand' }));

const prev = i => (i + N - 1) % N;
const firstOfTurn = i => PLAN[i].phase === 'air' && PLAN[i].spin !== PLAN[prev(i)].spin;
const POP = 11, LAND = 24, BLINK = 34;
const AIR = PLAN.map((f, i) => i).filter(i => PLAN[i].phase === 'air' || PLAN[i].phase === 'pop');
const FLUNG = AIR.filter(firstOfTurn);
// 帽子想要落后多少（引擎自动算的那一份在 pose 里抵掉）：起跳被压下来 5、往上冲还压着 5，别的帧扣在头上
const HAT_LAG = { [POP]: 5, [POP + 1]: 5 };

// 手（姿势坐标，引擎收尾再左 x−10、右 x+10、都 y+5）：by 是这一帧的头顶
const ARMS = {
  A: by => [{ x: 75, y: by }, { x: 215, y: by + 15 }],
  B: by => [{ x: 75, y: by + 15 }, { x: 215, y: by }],
  M: by => [{ x: 75, y: by + 10 }, { x: 215, y: by + 10 }],
  wind: by => [{ x: 80, y: by + 15 }, { x: 215, y: by + 20 }],
  air: by => [{ x: 75, y: by - 5 }, { x: 205, y: by - 5 }],
  land: by => [{ x: 80, y: by + 20 }, { x: 215, y: by + 20 }],
  stand: by => [{ x: 75, y: by + 10 }, { x: 215, y: by + 10 }]
};

// ── 雪 ──
// 1 = earWhite（左上那道亮边）、2 = snowIce（雪团的身子）、3 = snowDeep（右下最暗那一两格）。s 5、m 10、l 15、xl 20 见方
// 白的只占左上沿那一两格（受光的边），身子是冰蓝，最右下一两格深蓝：白底上缺的只是左上一个角，还是圆圆的一团；深底上是一团左上带亮边的雪。
// 试过只描右下一圈深蓝（白底上更硬、深底上雪团像描了蓝边）、上白下蓝两半（白底上只剩一道扁条）、左上白一整块（白底上剩一道斜条，像碎片），都不如这个
const SNOW = { s: ['2'], m: ['12', '23'], l: ['012', '122', '223'], xl: ['0120', '1222', '2223', '0230'] };
// 两个蓝往钴蓝那边偏、灰一点：冰蓝在白底、灰白花纹的亮底上都比底暗一截，深蓝在那块灰白上也认得出；都比板底的钴蓝浅、不跟板子连成一片
const SNOW_COLORS = { snowIce: '#a9bbe4', snowDeep: '#7186c6' };
function snow(ctx, kind, x, y) {
  const rows = SNOW[kind];
  for (const [ch, color] of [['1', 'earWhite'], ['2', 'snowIce'], ['3', 'snowDeep']])
    ctx.effects.pattern(rows.map(r => [...r].map(c => (c === ch ? '1' : '0')).join('')), x, y, color, 5);
}
// 滑的时候板尾往后甩的雪：每帧从板尾发一团，三条道轮着来（高、中、低，48 帧正好 16 轮），每团活 4 帧、一路往左上飞、先胀后散。
// 雪一粒都不出 x 10–290：贴纸按整圈的外框裁，碰到画布边的那一帧贴纸边上就被切平一条（--stickers 的四边核对过不了）；
// 也都在 x 65 以左：左手画在 65–85，雪不许压人（verify 第五条）
const SPRAY = [
  [['m', 50, 248], ['l', 35, 233], ['xl', 15, 218], ['m', 10, 223]],
  [['m', 50, 258], ['l', 30, 248], ['xl', 10, 238], ['s', 10, 258]],
  [['s', 55, 263], ['m', 40, 258], ['l', 20, 253], ['m', 10, 263]]
];
// 哪几帧板尾在甩雪：滑、蓄力，站直站稳以后（落地那一团炸完）
const emits = e => { const k = (e + N) % N, f = PLAN[k]; return f.phase === 'ride' || f.phase === 'wind' || (f.phase === 'stand' && k >= 28); };
// 蹬起来那一下板底下炸开的雪：头尾两团，地往左滚，一路往左挪着散
const KICK = [
  [['xl', 35, 253], ['m', 55, 263], ['xl', 235, 253], ['m', 225, 263]],
  [['xl', 15, 238], ['l', 35, 258], ['l', 225, 238], ['m', 210, 258]],
  [['l', 10, 223], ['m', 20, 253], ['m', 210, 233]],
  [['m', 10, 238], ['s', 200, 243]]
];
// 落地炸开：板头板尾两边各一团往外往上飞，再散开落下。右边那团从 x 250 起——右手往下按画在 225–245
const BURST = [
  [['xl', 40, 243], ['l', 25, 258], ['m', 55, 263], ['xl', 250, 243], ['l', 265, 258], ['m', 235, 263]],
  [['xl', 20, 228], ['l', 10, 248], ['m', 45, 238], ['s', 50, 263], ['xl', 265, 228], ['l', 275, 248], ['m', 250, 233], ['s', 245, 263]],
  [['l', 10, 213], ['m', 30, 228], ['m', 15, 243], ['s', 35, 253], ['l', 275, 213], ['m', 260, 223], ['m', 275, 243], ['s', 260, 253]],
  [['m', 10, 223], ['s', 25, 238], ['s', 15, 258], ['m', 280, 223], ['s', 270, 238], ['s', 280, 258]]
];
const FIGURE = ['body', 'costume', 'strap', 'strap-chain', 'eyes', 'hat', 'bag', 'hand-left', 'hand-right', 'letter', 'wax-seal', 'props', 'feet-1', 'feet-2', 'feet-3', 'feet-4', 'lettering'];

module.exports = {
  id: 'snowboard',
  label: '滑雪板',
  frames: N,
  ms: [70, 60, 70],
  group: 'locomotion',
  batch: 3,
  // 滑、蓄力、蹬、转 90°、转 180°、转 270°、落地、站直
  keyframes: [0, 8, 11, 14, 17, 20, 24, 29],
  stickerFrame: 11,
  palette: { gogglesAmber: '#f0b443', boardCobalt: '#5b6cd6', boardViolet: '#8a5bd6', ...SNOW_COLORS },

  pose(i, { closedAt }) {
    const f = PLAN[i], g = PLAN[prev(i)], s = f.squash;
    // 引擎收尾会给帽子加的那一份，先抵掉
    const auto = 0.5 * (g.jump - f.jump);
    let drop = 0, eyes = 'dot', gazeY = s >= 10 ? -5 : 0;
    // 滑着的时候帽子往下拉 5（压低身子迎风，起身那三帧也拉着）；站起来一半（压 5）的那一帧也拉着；压到 10 的帧脸只剩 25 高，帽子不沉
    if (f.phase === 'ride' || (f.phase === 'stand' && s === 5)) drop = 5;
    if (closedAt(BLINK)) { eyes = 'closed'; gazeY = -5; }
    const by = 208 + f.jump + s;
    return {
      jump: f.jump, squash: s, eyes, gazeY, hands: ARMS[f.arms](by),
      hatDrop: drop, hatShift: FLUNG.includes(i) ? 10 : 0, hatLag: (HAT_LAG[i] || 0) - auto,
      tool: { spin: f.spin }
    };
  },

  paint(ctx, p, i) {
    const b = ctx.body;
    // ── 地 ──
    const off = (i * 10) % 20;
    for (let x = 30 - off; x < 270; x += 20) {
      const x0 = Math.max(30, x), x1 = Math.min(270, x + 10);
      if (x1 > x0) ctx.paper.rect(x0, 273, x1 - x0, 5, 'snowIce');
    }
    // ── 板：板面 = 脚底 ──
    const top = ctx.bottom + 10;
    ctx.props.rect(b.x - 20, top, 160, 5, 'boardViolet', 'board');
    ctx.props.rect(b.x - 15, top + 5, 150, 5, 'boardCobalt', 'board-base');
    ctx.props.rect(b.x - 20, top - 5, 5, 5, 'boardViolet', 'tail');
    ctx.props.rect(b.x + 135, top - 5, 5, 5, 'boardViolet', 'nose');
    // ── 护目镜：一格一格画，帽檐底以上、马甲以下的不画，眼睛那几格挖空 ──
    const brim = ctx.hat.y + 40, vestTop = ctx.bottom - 20, clip = Math.max(b.y, brim);
    const gx = b.x + 15, gy = b.y + (p.squash >= 10 ? -5 : 0);
    const eyeBoxes = ctx.eyes.map(e => e.drawn).filter(Boolean);
    const hitsEye = (x, y) => eyeBoxes.some(e => x < e.x + e.w && x + 5 > e.x && y < e.y + e.h && y + 5 > e.y);
    const cell = (x, y, color) => { if (y >= clip && y < vestTop) ctx.props.rect(x, y, 5, 5, color); };
    for (let y = gy; y < gy + 30; y += 5) for (let x = gx; x < gx + 90; x += 5) {
      const frame = x === gx || x === gx + 85 || y === gy || y === gy + 25 || (x >= gx + 40 && x < gx + 50);
      if (frame) { cell(x, y, 'ink'); continue; }
      if (hitsEye(x, y)) continue;
      cell(x, y, (x === gx + 5 || x === gx + 50) && y === gy + 5 ? 'white' : 'gogglesAmber');
    }
    // 带子：镜框两边各一截 15 宽、10 高，上一行板面紫、下一行板底钴蓝，和板子同一副两色撞边
    for (const [x, w] of [[b.x, 15], [b.x + 105, 15]]) for (let k = 0; k < w; k += 5) {
      cell(x + k, gy + 10, 'boardViolet');
      cell(x + k, gy + 15, 'boardCobalt');
    }
    // ── 雪 ──
    for (let a = 0; a < 4; a++) {
      const e = i - a;
      if (!emits(e)) continue;
      const [k, x, y] = SPRAY[((e % 3) + 3) % 3][a];
      snow(ctx, k, x, y);
    }
    if (i >= POP && i < POP + KICK.length) for (const [k, x, y] of KICK[i - POP]) snow(ctx, k, x, y);
    if (i >= LAND && i < LAND + BURST.length) for (const [k, x, y] of BURST[i - LAND]) snow(ctx, k, x, y);
  },

  check: {
    // 踩在板上离地 10，整支都不在 273 上
    airborne: [[0, 47]],
    // 这一支自己的几条（check-art --outfit、--preview --outfit 穿上衣服也走这里）：
    //   一、板整块露着：板面 800、板底 750、头尾各 25，雪、手一粒都不压在板上；
    //   二、不转的帧四只脚底正好踩在板面上；
    //   三、板和护目镜（props 层）一个像素都不压在头顶以上的帽子上（帽檐、帽身、绒球；转过的帧转回身子的坐标再量）——镜片从帽檐底下才开始画；
    //       头顶以下挂在脸两边的（风雪帽的护耳）雪镜带子横过去是对的；
    //   四、两只眼睛外面那一圈 1px 全是镜片（琥珀或高光），不挨着黑框、镜梁、帽檐，小方点在 70pt 下才是一双眼睛不是一块黑；两格高光都露全；
    //   五、雪不压人：effects 一粒都不叠在人和板上（paper、effects 以外的每一层）；
    //   六、人不落进雪里：人那几层最低的一行不过 272（板底贴着雪面 273）；
    //   七、帽子扣在头上：每一帧（空中、转着的也算，转过的帧转回身子的坐标）头顶上面那一行中段不许透明——
    //       帽子离头那道缝穿风雪帽时夹在毛圈和雪镜黑顶框中间，深底上是一条加厚的黑面罩，这一支一帧都不许有；
    //   八、转的角度对得上节拍表：meta.spin 记的是顺时针度数，往后翻 −90 记成 270；
    //   九、手不压包：两只手一个像素都不盖在挎包上（摘了包的衣服不查）；
    //   十、浅底上看得见雪：每一团雪都至少有一格不是白的（冰蓝或深蓝），白的那几格贴到白底上就没了
    verify(i, { pixels, layers, meta, shown, part }) {
      const out = [], W = 300, f = PLAN[i], at = (x, y) => (y * W + x) * 4;
      for (const [tag, n] of [['board', 800], ['board-base', 750], ['tail', 25], ['nose', 25]]) if (shown(tag) !== n) out.push(`${tag} 只露出 ${shown(tag)}/${n}`);
      if (!meta.spin) {
        const top = part('board').y, feet = meta.parts.filter(q => q.tag.startsWith('foot-'));
        if (feet.some(q => q.y + q.h !== top)) out.push(`脚底 ${feet.map(q => q.y + q.h).join(' / ')} 没踩在板面 ${top} 上`);
      }
      // 转过的帧在身子自己的坐标和画面坐标之间来回换：local 画面 → 身子，world 身子 → 画面（和引擎 tool.spin 那一段同一组式子）
      const [cx, cy] = meta.spin?.pivot || [0, 0], q = (meta.spin?.angle || 0) / 90;
      const local = (x, y) => q === 1 ? [y - cy + cx, cx + cy - 1 - x] : q === 2 ? [2 * cx - 1 - x, 2 * cy - 1 - y] : q === 3 ? [cx + cy - 1 - y, x - cx + cy] : [x, y];
      const world = (x, y) => q === 1 ? [cx + cy - 1 - y, cy - cx + x] : q === 2 ? [2 * cx - 1 - x, 2 * cy - 1 - y] : q === 3 ? [cx - cy + y, cx + cy - 1 - x] : [x, y];
      const headTop = 208 + meta.pose.jump + meta.pose.squash, bodyX = 90 + meta.pose.dx;
      let onHat = 0, onFigure = 0, lowest = -1, white = 0, onBag = 0;
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
        const k = at(x, y) + 3;
        if (layers.props[k] && layers.hat[k] && local(x, y)[1] < headTop) onHat++;
        const figure = FIGURE.some(name => layers[name][k]);
        if (figure) lowest = Math.max(lowest, y);
        if (layers.effects[k] && figure) onFigure++;
        if (layers.bag[k] && (layers['hand-left'][k] || layers['hand-right'][k])) onBag++;
        if (layers.props[k] && layers.props[k - 3] === 0xff && layers.props[k - 2] === 0xf7 && layers.props[k - 1] === 0xdf) white++;
      }
      if (onHat) out.push(`板或护目镜压在头顶以上的帽子上 ${onHat} 个像素`);
      if (onFigure) out.push(`雪压在人或板上 ${onFigure} 个像素`);
      if (lowest > 272) out.push(`人落到雪面以下：最低一行 ${lowest}`);
      if (white !== 50) out.push(`护目镜两格高光只露出 ${white}/50`);
      if (onBag) out.push(`手盖在挎包上 ${onBag} 个像素`);
      const AMBER = [0xf0, 0xb4, 0x43], WHITE = [0xff, 0xf7, 0xdf];
      const lens = (x, y) => { const k = at(x, y); return [AMBER, WHITE].some(c => pixels[k] === c[0] && pixels[k + 1] === c[1] && pixels[k + 2] === c[2]); };
      for (const e of meta.parts.filter(q => q.tag.startsWith('eye-'))) {
        let bad = 0;
        for (let x = e.x - 1; x <= e.x + e.w; x++) for (const y of [e.y - 1, e.y + e.h]) if (!lens(x, y)) bad++;
        for (let y = e.y; y < e.y + e.h; y++) for (const x of [e.x - 1, e.x + e.w]) if (!lens(x, y)) bad++;
        if (bad) out.push(`${e.tag} 外面那一圈有 ${bad} 个像素不是镜片（挨着黑框或帽檐了）`);
      }
      // 七：头顶上面那一行（身子坐标里 headTop − 1），中段 x bodyX+30 到 bodyX+90，转回画面坐标逐个看
      let gap = 0;
      for (let x = bodyX + 30; x < bodyX + 90; x++) { const [X, Y] = world(x, headTop - 1); if (!pixels[at(X, Y) + 3]) gap++; }
      if (gap) out.push(`帽子离头：头顶上面那一行露出 ${gap} 个透明像素`);
      // 十：effects 层里一团一团地数（四连通），每团至少一格冰蓝或深蓝
      const ICE = Object.values(SNOW_COLORS).map(h => [1, 3, 5].map(n => parseInt(h.slice(n, n + 2), 16)));
      const seen = new Uint8Array(W * W);
      let pale = 0;
      for (let s0 = 0; s0 < W * W; s0++) {
        if (seen[s0] || !layers.effects[s0 * 4 + 3]) continue;
        let blue = false; const stack = [s0]; seen[s0] = 1;
        while (stack.length) {
          const s = stack.pop(), x = s % W, y = (s - x) / W, k = s * 4;
          if (ICE.some(c => layers.effects[k] === c[0] && layers.effects[k + 1] === c[1] && layers.effects[k + 2] === c[2])) blue = true;
          for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
            if (nx < 0 || ny < 0 || nx >= W || ny >= W) continue;
            const n = ny * W + nx;
            if (!seen[n] && layers.effects[n * 4 + 3]) { seen[n] = 1; stack.push(n); }
          }
        }
        if (!blue) pale++;
      }
      if (pale) out.push(`有 ${pale} 团雪整团是白的，贴到白底上就没了`);
      const want = ((f.spin % 360) + 360) % 360;
      if ((meta.spin?.angle || 0) !== want) out.push(`转角 ${meta.spin?.angle || 0}，节拍表上是 ${want}`);
      return out;
    }
  }
};
