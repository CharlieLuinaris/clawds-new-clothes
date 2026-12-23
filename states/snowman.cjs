// clawds-new-clothes · states/snowman.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 堆雪人：脚边一团小雪，他侧过身推着它往前滚，地在脚底下往后走，雪球每滚半圈大一号，身后压出一道印子；
// 再从大雪球脚边抓一把雪，倒退着往回拉、滚出小一号的那颗，抱起来、踮着脚搬过去摞上，当脑袋；
// 插一根胡萝卜鼻子、按两颗煤球眼睛、两颗煤球扣子；然后摘下自己头上那顶帽子，踮脚给雪人戴上——
// 往后退几步，光着脑袋眯眼笑，两只手举到他和雪人中间「啪、啪」拍两下；雪人脑袋往左一滑，帽子滑下来，一路飞回他头上；
// 雪人塌成一小堆，他走回去低头看，又是脚边那一团雪，接回第一帧。
// 她 12/23 递的录屏里别处的 Clawd 在堆雪人（短的那段、塌了再堆的那段），只拿了动作的点子和节拍，像素、比例、画风照我们家的他。
// 接入方整圈循环：最后那一小堆就是首帧脚边那团雪，塌了再堆，一圈 90 帧 6 秒；放一遍回待机的话，末帧那团雪会在切回 idle 时凭空没了。
//
// 帧段（90 帧，70/60/70ms）：
//   0      首帧（静图）：正面站着、帽子戴着，右脚边一团小雪（235–260 × 253–273）
//   1–3    低头看它，侧过身去
//   4–23   推：地往左滚，每帧 5（20 帧 100，雪地上的雪粒 50 一圈，滚完正好对回首帧的位置）；雪球 4 帧滚半圈、大一号：
//          小团 → 30 → 40 → 50 → 60 → 24 帧停下成了雪人的身子 70×50（215–285，中线 250，和首帧那团雪同一条中线）；
//          他的手一直按在雪球左上，球大一号他就退一步（dx 10 → −10），四帧一步，踩着地的脚和地一个速度往后滑
//   24–25  停住，拍一下
//   26–37  退开；27 在大雪球脚边抓一把雪，28–35 倒退着往回拉、滚出第二颗（30 → 40 → 50，右缘一直挨着大雪球，左缘跟着他往回走）
//   38–46  抱起来、踮脚搬过去（39–43）、44 一蹿把它举过身子顶上（全片一帧到位最大的那一下）、45 摞上去当脑袋（225–275 × 188–228），转回正面
//   47–55  插胡萝卜（48 手里拿着、49 戳进去）、按左眼、右眼、两颗扣子：手先盖住那一块，挪开时东西已经在了
//   56–61  伸手捏住帽檐（56）、摘下来（57，原大）、踮脚举过去（58，换成 0.5：右手正好盖在帽子当中）、戴到雪人头上（59，0.5）、往后退两步（60、61）
//   62–71  退到 dx −65，光着脑袋眯眼笑，两只手举到他和雪人中间拍两下（63、65），一蹦，再看一眼雪人；62–66 是表情包那一段（66 和 62 逐像素全等）
//   72–76  雪人脑袋往左一滑（72 往左 5、73 起再沉 5，不转角），帽子跟着歪、73 滑下来、74 飞在半空（换回原大）、75 正在他头顶、76 扣回他头上；
//          他往右迎几步接住，只走到 dx −30
//   77–81  雪人塌下去：身子压扁、脑袋陷进去 → 一堆（雪块往外迸）→ 一小堆 → 81 只剩首帧那团雪；压痕 79 断成一截一截、80 被落下来的雪盖平；
//          77 他吓得往后一缩（dx −45），78–80 一步一步走回 dx 0，低头看那一团
//   82–89  眨一下眼，接回首帧（84–89 和 0 逐像素全等）
//
// 帽子：摘的是他此刻戴着的那一顶——穿着衣服就是那件衣服的帽子。这里不另画一顶礼帽，用引擎的 tool.hatAt（这一支加的口子，见 engine.cjs）
// 把帽子框挪到任意位置、给大小和转角，衣服的帽子和礼帽走同一个 putOnHat，四套衣服（和往后的新衣服）自己就接上了。
// 戴在雪人头上是 0.5：雪人脑袋 50 宽、帽子 70 宽，和他 120 宽的身子戴 140 宽的帽子差不多一个比例。路上只有原大和 0.5 两档：
// 57 原大 → 58 换 0.5（右手正好盖在帽子当中，换大小那一下看不出来）；回来那一路 72、73 还是 0.5，74 一下飞出去 90 多、同一帧换回原大。
// [复审] 第一版路上夹了一档 0.75（58、74）：5px 的细部压成 3.75px，边上发毛，逐帧看得出帽子在一点点缩，拿掉了。
// 56 只伸手捏住帽檐、不抬帽：第一版抬了 5（hatLift），风雪帽被抬的时候只有圆顶走、毛圈留在头上（outfits/winter-fur.cjs 有意这么画），
// 圆顶浮起来和毛圈之间开一道缝，像帽顶被掀开；这一帧只是预备，不抬也看得出要摘，57 整顶摘下来。
// 帽子不在他头上那几帧（57–75）他光着脑袋：眼睛只平着或往下看——光头时 gazeY −5 眼睛顶到头顶那一行，70pt 下像头上缺了两个口。
//
// 拍手（62–66）：两只手都举到他身子右边、他和雪人中间那块空地上拍。
//   拍的那帧（63、65）左手 155–175、右手 180–200，并排在 188–208 那一行，中间夹一条 5 宽的 skinSide 缝（props 层，两只手一个像素都不盖），
//   缝的正上方、正下方各炸一把三根的金线（gold，往外张开的扇形）——两把金线一上一下夹着那条缝，是「啪」的那一下；
//   张开那帧（62、64、66）两只手一起往上抬 10、往两边各让 5：左手 150–170、右手 185–205，都在 178–198，中间空 15——
//   一张一合是两只手从上头、从两边并下来拍上。试过顺着斜线一上一下分开，70pt 下是两级台阶，不像要拍。
//   他整个人退到 dx −65（身子 25–145）才让得出这块地方：拍的时候左手离身子 10、右手离雪人的帽檐 15，张开时右手离帽檐 10，金线也不碰帽子、鼻子。
//   [复审] 第一版两只手各转 25° 在头顶正中合成一个 V、两边各一颗金星，拍的那帧（也是表情包那一帧）单看是光头上扎了个蝴蝶结。
//   又试了几种：头顶上方不转角（张开像一对猫耳朵、合上像头上浮着一块砖）、马甲前面（一块补丁）、竖着一上一下拍（一根柱子）、
//   侧过身对着雪人拍（读得出来，可只剩一只眼睛，眯眼笑弱了一半）——都不如正面拍在他和雪人中间：70pt 下一眼是两只手「啪」地合上，还是冲着雪人拍的。
//   没有胳膊的小家伙两只手本来就是浮在身边的两块，左手跨到右边来拍不显得怪；张开、合上一帧一换，动起来就是拍手。
//
// 雪：三种冷白都是补色（snowmanWhite #eef2f7 / snowmanShade #c3cfdf / snowmanDeep #9fb2cc），光从左上来，右下一弯 shade、最右下那圈边 deep；
// 整个轮廓最外一圈也压成 shade——不描这一圈的话，贴到白底聊天、纸色浅底上，雪球只剩右下那一弯影子，左上半个球是空的（第三稿就是这样）。
// 胡萝卜是补色 snowmanCarrot #e0782f，煤球用 ink。补色名字都带 snowman 前缀：这一批同时有人在画圣诞衣服，动作的补色和衣服的补色撞名会直接报错。
// 雪人朝左看着他：两颗眼睛、鼻子、扣子都偏在左半边。雪人画在最底的 paper 层，他的手、包、脚、帽子都压在雪人前面。
// 地是 273–278 一条雪（30–295），推的时候雪粒往左滚；压痕是 deep 的一段，从推的起点（随着地往左走）连到雪球底下。
// 雪人脑袋那一滑（72–76）整颗平移、眼睛鼻子跟着挪，不转角。[复审] 第一版绕脑袋底边转 −15°~−25°，一格 5 的雪球转角碎成一圈锯齿、
// 煤球眼睛转成了小星星；帽子的歪照旧用 hatAt 的 angle（帽子一直是画在转过的框里的）。

const N = 90, C = 250;
// 雪球、雪人、塌下来的雪堆：一格 5，'1' 是雪
const BALL = {
  lump: ['01110', '11111', '11111', '01110'],                                   // 25×20 首帧脚边那团雪，塌完剩下的也是它
  b30: ['011110', '111111', '111111', '111111', '011110'],                       // 30×25
  b40: ['00111100', '01111110', '11111111', '11111111', '11111111', '01111110', '00111100'],   // 40×35
  b50: ['0011111100', '0111111110', '1111111111', '1111111111', '1111111111', '1111111111', '0111111110', '0011111100'],   // 50×40 雪人的脑袋
  b60: ['001111111100', '011111111110', '111111111111', '111111111111', '111111111111', '111111111111', '111111111111', '011111111110', '001111111100'],   // 60×45
  base: ['00011111111000', '01111111111110', '11111111111111', '11111111111111', '11111111111111', '11111111111111', '11111111111111', '11111111111111', '01111111111110', '00011111111000'],   // 70×50 雪人的身子
  squat: ['0000111111110000', '0011111111111100', '0111111111111110', '1111111111111111', '1111111111111111', '1111111111111111', '1111111111111111', '0111111111111110'],   // 80×40 塌下去压扁的身子
  heap: ['00000011000000', '00001111110000', '00111111111100', '01111111111110', '11111111111111', '11111111111111'],   // 70×30 一堆
  pile: ['00011111000', '01111111110', '11111111111', '11111111111'],             // 55×20 一小堆
  pile2: ['0011100', '0111110', '1111111']                                        // 35×15 更小一堆
};
const dims = key => ({ w: BALL[key][0].length * 5, h: BALL[key].length * 5 });
// 每一格涂哪种白：w 亮面、s 影子（右下一弯，加上整个轮廓最外一圈）、d 最右下那圈边
function shading(rows) {
  const h = rows.length, w = rows[0].length, on = (c, r) => r >= 0 && r < h && c >= 0 && c < w && rows[r][c] === '1';
  return rows.map((row, r) => [...row].map((v, c) => {
    if (v !== '1') return '.';
    const nx = (c + 0.5) / w * 2 - 1, ny = (r + 0.5) / h * 2 - 1, s = 0.55 * nx + 0.8 * ny;
    const edgeBR = !on(c + 1, r) || !on(c, r + 1), edgeTL = !on(c - 1, r) || !on(c, r - 1);
    if (edgeBR && s > 0.3) return 'd';
    if (s > 0.35 || edgeTL || edgeBR) return 's';
    return 'w';
  }).join(''));
}
const SHADE = Object.fromEntries(Object.keys(BALL).map(k => [k, shading(BALL[k])]));
const INK = { w: 'snowmanWhite', s: 'snowmanShade', d: 'snowmanDeep' };
const at = (key, left, bottom = 273) => ({ key, x: left, y: bottom - dims(key).h, ...dims(key) });
const centered = (key, bottom = 273) => at(key, Math.floor((C - dims(key).w / 2) / 5) * 5, bottom);

// 手写「画出来的左上角」，这里换成姿势坐标（收尾时左手画到 x−10、右手画到 x+10，两只都往下 5）
const LH = (x, y, a = 0, color) => ({ x: x + 10, y: y - 5, a, ...(color ? { color } : {}) });
const RH = (x, y, a = 0, color) => ({ x: x - 10, y: y - 5, a, ...(color ? { color } : {}) });
const sides = (dx, y = 223) => [LH(70 + dx, y), RH(210 + dx, y)];

const PUSH = [4, 23];
const scrollAt = i => 5 * Math.max(0, Math.min(i, PUSH[1]) - (PUSH[0] - 1));
const ball1Key = i => i < 8 ? 'lump' : i < 12 ? 'b30' : i < 16 ? 'b40' : i < 20 ? 'b50' : i < 24 ? 'b60' : 'base';
const BASE = centered('base');                         // 215–285 × 223–273
const HEAD = at('b50', 225, 228);                      // 225–275 × 188–228，压在身子顶上一格
const HAT_ON_SNOWMAN = { x: 215, y: 168, scale: 0.5, angle: 0 };   // 帽子框 215–285 × 168–188，檐底贴着雪人头顶
const ball2Key = i => i < 28 ? 'lump' : i < 31 ? 'b30' : i < 34 ? 'b40' : 'b50';
const BALL2_RIGHT = 215;                               // 第二颗滚的时候右缘一直挨着大雪球
// 搬第二颗：每一帧雪球的左缘、底边
const CARRY = { 38: [165, 273], 39: [165, 258], 40: [180, 248], 41: [195, 238], 42: [205, 228], 43: [215, 223], 44: [225, 213], 45: [225, 228] };
// 拍手：他站在 dx −65；两只手「画出来的左上角」。拍的那帧左手、右手中间夹一条 5 宽的缝（paint 里跟着左手画），张开那帧一起往上抬、往两边分
const CLAP_DX = -65;
const CLAP_HANDS = [[155, 188], [180, 188]];           // 155–175 | 缝 175–180 | 180–200，188–208
const OPEN_HANDS = [[150, 178], [185, 178]];           // 一起往上 10、往两边各让 5，中间空 15
// 拍出来的那一下：缝的正上方、正下方各一把三根的金线（7 格宽，正中那根对着缝），往外张开
const FAN_UP = ['1001001', '0101010'];
const FAN_DOWN = ['0101010', '1001001'];
// 雪人脑袋往左滑（72–76）：整颗平移 [往右, 往下]，眼睛鼻子跟着走
const HEAD_SLIP = { 72: [-5, 0], 73: [-5, 5], 74: [-5, 5], 75: [-5, 5], 76: [-5, 5] };
const FACE = { nose: [215, 213, 25, 5], 'coal-eye-1': [230, 198, 5, 5], 'coal-eye-2': [245, 198, 5, 5] };
const BUTTONS = [[240, 238], [240, 253]];
// 塌的那一下迸出去的雪块：78、79 两帧在半空（往外上方飞），80 落到地上。全在 x ≥ 215，不往他身上飞；
// [复审] 最右那一颗第一版 79 帧画到 290–299，贴着画布右边，往里收了 10，落地的几颗跟着挪开、不叠成一块
const BITS = [[[225, 213], [220, 198], 215], [[245, 203], [250, 183], 250], [[260, 208], [265, 193], 265], [[275, 223], [280, 208], 280]];

// 这一帧的雪：pose 算好塞进 tool.snow，paint 照着画（pose 每帧会被叫两次，只能看 i）
function scene(i) {
  const s = { scroll: scrollAt(i), ball1: null, ball2: null, rot1: null, rot2: null, head: false, nose: i >= 49 && i <= 76, eyes: 0, buttons: 0, carrot: i === 48, trail: null, slip: HEAD_SLIP[i] || [0, 0], wreck: -1, bits: -1, lump: i >= 81 || i <= 3, puff: i === 45 || i === 46 ? i - 45 : -1 };
  if (i >= 4 && i < 24) s.ball1 = centered(ball1Key(i));
  else if (i >= 24 && i <= 76) s.ball1 = BASE;
  if (i >= PUSH[0] && i <= PUSH[1]) s.rot1 = 45 * (i - PUSH[0] + 1);
  if (i >= PUSH[0] && i <= 79) s.trail = { from: C - s.scroll, to: C, broken: i === 79 };
  if (i >= 27 && i <= 37) {
    const k = ball2Key(i);
    s.ball2 = at(k, BALL2_RIGHT - dims(k).w);
    if (i >= 28 && i <= 35) s.rot2 = -60 * (i - 27);
  } else if (i >= 38 && i <= 45) s.ball2 = at('b50', CARRY[i][0], CARRY[i][1]);
  else if (i >= 46 && i <= 76) { s.ball2 = HEAD; s.head = true; }
  s.eyes = i > 76 ? 0 : i >= 53 ? 2 : i >= 51 ? 1 : 0;
  s.buttons = i > 76 ? 0 : i >= 55 ? 2 : 0;
  if (i >= 77 && i <= 80) s.wreck = i - 77;
  if (i >= 78 && i <= 80) s.bits = i - 78;
  return s;
}

function him(i) {
  // 0–3：站着、低头看脚边那团雪、侧过身
  if (i === 0) return {};
  if (i <= 2) return { gazeX: 5, gazeY: 5 };
  if (i === 3) return { side: true, dx: 5, gazeX: 5, gazeY: 5, hands: sides(5), feet: [0, 5, 0, 5] };
  // 4–25：推大雪球。手按在雪球左上（小的时候按在顶上，大了按在左边偏上），他的身子右缘一直贴着手
  if (i <= 25) {
    const b = centered(i <= 23 ? ball1Key(i) : 'base'), dx = b.x - 225;
    const hy = { 20: 243, 25: 243, 35: 238, 40: 238, 45: 233, 50: 233 }[b.h];
    const walking = i <= PUSH[1], ph = (i - PUSH[0]) % 4;
    // 四帧一步、一步 20：踩着地的那对脚每帧往后滑 5，和地一个速度；抬起来的那对往前迈
    const feet = walking ? [[0, 0, 0, 0], [5, 0, 5, 0], [0, 0, 0, 0], [0, 5, 0, 5]][ph] : [0, 0, 0, 0];
    const footOffsets = walking ? [[-5, 5, -5, 5], [0, 0, 0, 0], [5, -5, 5, -5], [0, 0, 0, 0]][ph] : [0, 0, 0, 0];
    const swing = walking ? [0, -5, 0, 5][ph] : 0;
    // 雪球每大一号的那一帧（8、12、16、20、24）他往下多沉 5，像是又重了一截、使了一把劲
    const heave = i >= 8 && i <= 24 && i % 4 === 0;
    return {
      side: true, dx, squash: heave ? 10 : 5, gazeX: 5,
      hands: [LH(70 + dx + swing, 228), RH(b.x - 15, hy + (i === 25 ? -10 : 0))],
      feet, footOffsets, eyes: i === 25 ? 'closed' : 'open'
    };
  }
  // 26–37：退开、蹲下抓一把雪、倒退着往回拉（手按在第二颗顶上），站直
  if (i <= 37) {
    const dxs = { 26: -20, 27: -30, 28: -35, 29: -35, 30: -35, 31: -40, 32: -45, 33: -45, 34: -50, 35: -55, 36: -55, 37: -55 };
    const dx = dxs[i], k = i >= 27 ? ball2Key(i) : null, b = k ? at(k, BALL2_RIGHT - dims(k).w) : null;
    const crouch = i >= 27 && i <= 35, rolling = i >= 28 && i <= 35;
    return {
      side: true, dx, squash: crouch ? 10 : 0, hatDrop: crouch ? 5 : 0, gazeX: 5, gazeY: 5,
      hands: b ? [LH(Math.max(0, 70 + dx), 228), RH(b.x - 10, Math.min(243, b.y - 5))] : sides(dx),
      feet: rolling ? (i % 2 ? [5, 0, 5, 0] : [0, 5, 0, 5]) : i === 26 ? [0, 5, 0, 5] : [0, 0, 0, 0]
    };
  }
  // 38–46：两只手一上一下扣在雪球左边抱起来（上面那只叠在雪球的影子边上，用 skinSide 和下面那只分开），踮着脚搬，44 一蹿举过去，45 摞上、闭眼使劲
  if (i <= 46) {
    const dxs = { 38: -55, 39: -55, 40: -40, 41: -25, 42: -15, 43: -5, 44: 5, 45: 5, 46: -5 };
    const sq = { 38: 10, 39: -5, 40: -10, 41: -5, 42: -10, 43: -10, 44: -10, 45: 5, 46: 0 }[i];
    const dx = dxs[i], jump = i === 44 ? -10 : 0;
    const b = i <= 45 ? at('b50', CARRY[i][0], CARRY[i][1]) : HEAD;
    return {
      side: i <= 45, dx, squash: sq, jump, gazeX: 5, gazeY: i >= 42 && i <= 45 ? -5 : 0, eyes: i === 38 || i === 45 ? 'closed' : 'open',
      hands: i <= 45 ? [LH(b.x - 5, b.y + 2, 0, 'skinSide'), RH(b.x - 5, b.y + 20)] : sides(dx),
      feet: jump ? [5, 5, 5, 5] : [40, 42].includes(i) ? [5, 0, 5, 0] : [41, 43].includes(i) ? [0, 5, 0, 5] : [0, 0, 0, 0]
    };
  }
  // 47–55：正面挨着雪人，右手拿着胡萝卜戳进去、再一下一下按眼睛和扣子（手盖住那一块，挪开时东西已经在了）
  if (i <= 55) {
    const dx = -5;
    const reach = { 48: [205, 208], 49: [215, 208], 50: [225, 193], 51: [230, 188], 52: [240, 193], 53: [245, 188], 54: [230, 238], 55: [230, 233] }[i];
    return { dx, gazeX: 5, gazeY: i <= 53 ? -5 : 0, hands: [LH(70 + dx, 223), reach ? RH(reach[0], reach[1]) : RH(210 + dx, 223)] };
  }
  // 56–61：伸手捏住帽檐（56，不抬）、摘下来（57，原大）、踮脚举过去（58，0.5，右手盖在帽子当中）、戴到雪人头上（59）、往后退两步（60、61）
  if (i <= 61) {
    const f = {
      56: { dx: -5, hand: [200, 188] },
      57: { dx: -5, at: { x: 75, y: 145, scale: 1, angle: -10 }, hand: [210, 168] },
      58: { dx: -5, at: { x: 200, y: 155, scale: 0.5, angle: 8 }, hand: [220, 163], squash: -10 },
      59: { dx: -5, at: HAT_ON_SNOWMAN, hand: [210, 178], squash: -5 },
      60: { dx: -25, at: HAT_ON_SNOWMAN, feet: [5, 0, 5, 0] },
      61: { dx: -45, at: HAT_ON_SNOWMAN, feet: [0, 5, 0, 5] }
    }[i];
    const out = { dx: f.dx, squash: f.squash || 0, gazeX: 5, gazeY: f.at ? 0 : -5, hands: [LH(70 + f.dx, 223), f.hand ? RH(f.hand[0], f.hand[1]) : RH(210 + f.dx, 223)], feet: f.feet || [0, 0, 0, 0] };
    if (f.at) out.tool = { hatAt: f.at };
    return out;
  }
  // 62–71：站在 dx −65，眯眼笑（闭眼两头各补一格往下的脚，成一道「∩」）；两只手举到他和雪人中间拍两下（63、65），
  // 拍的那帧身子拉长 5，一下一颠；67 收手、68 一蹦（手跟着身子往上 10）、69 落地压一下，70–71 睁眼再看一眼雪人
  if (i <= 71) {
    const dx = CLAP_DX, smile = i <= 69;
    const clap = i === 63 || i === 65, open = i === 62 || i === 64 || i === 66;
    const hands = clap ? CLAP_HANDS.map(([x, y], n) => (n ? RH : LH)(x, y)) : open ? OPEN_HANDS.map(([x, y], n) => (n ? RH : LH)(x, y)) : sides(dx, i === 68 ? 213 : 223);
    return {
      dx, squash: clap || i === 67 ? -5 : i === 69 ? 5 : 0, jump: i === 68 ? -10 : 0, feet: i === 68 ? [5, 5, 5, 5] : [0, 0, 0, 0],
      eyes: smile ? 'closed' : 'open', gazeX: smile ? 0 : 5, hands, tool: { hatAt: HAT_ON_SNOWMAN, smile, clap }
    };
  }
  // 72–83：雪人脑袋一滑，帽子跟着歪、滑下来、飞过来，他往右迎几步（只到 dx −30）在底下接住；雪人一塌他吓得往后一缩，再一步一步走回去、低头看，眨眨眼
  // [复审] 第一版他一路走到 dx 0 去接，74–76 右手压在雪人的胡萝卜上（只剩半截橙色戳在手边）；现在帽子多飞一截，他的右手离胡萝卜 10 以上；
  // 77 塌的那一下雪人的胡萝卜往左下耷拉到 195，他往后缩到 dx −45，右手（165–185）也让开它
  // 76 扣回去那一下 squash 5、帽子沉 5（第一版 squash 10，脸压成一条缝，闭眼那一横落到脸最底一行、贴着马甲）
  if (i <= 83) {
    const f = {
      72: { dx: -65, at: { x: 210, y: 168, scale: 0.5, angle: -15 }, gazeX: 5 },
      73: { dx: -55, at: { x: 175, y: 181, scale: 0.5, angle: -40 }, gazeX: 5, eyes: 'dot', feet: [5, 0, 5, 0] },
      74: { dx: -45, at: { x: 90, y: 130, scale: 1, angle: -20 }, eyes: 'dot', feet: [0, 5, 0, 5] },
      75: { dx: -35, at: { x: 45, y: 148, scale: 1, angle: -12 }, eyes: 'dot', feet: [5, 0, 5, 0] },
      76: { dx: -30, squash: 5, hatDrop: 5, eyes: 'closed' },
      77: { dx: -45, squash: 5, eyes: 'dot', gazeX: 5, feet: [0, 5, 0, 5] },
      78: { dx: -30, eyes: 'dot', gazeX: 5, feet: [5, 0, 5, 0] },
      79: { dx: -15, eyes: 'dot', gazeX: 5, gazeY: 5, feet: [0, 5, 0, 5] },
      80: { dx: 0, gazeX: 5, gazeY: 5 },
      81: { dx: 0, gazeX: 5, gazeY: 5 },
      82: { dx: 0, eyes: 'closed' },
      83: { dx: 0, eyes: 'closed' }
    }[i];
    const out = { dx: f.dx, squash: f.squash || 0, hatDrop: f.hatDrop || 0, gazeX: f.gazeX || 0, gazeY: f.gazeY || 0, eyes: f.eyes || 'open', feet: f.feet || [0, 0, 0, 0], hands: sides(f.dx) };
    if (f.at) out.tool = { hatAt: f.at };
    return out;
  }
  // 84–89：和首帧一样
  return {};
}

// verify 要拿别的帧来比（末帧比首帧、表情包段末比段首）：引擎懒着取，这个文件被读进来的时候引擎自己还没读完
let engine = null;
const frameOf = (i, outfit) => (engine ||= require('../engine.cjs')).render('snowman', i, outfit ? { outfit } : {}).pixels;

module.exports = {
  id: 'snowman',
  label: '堆雪人',
  frames: N,
  ms: [70, 60, 70],
  group: 'core',
  // 第三批（12/23 圣诞那一批）
  batch: 3,
  palette: { snowmanWhite: '#eef2f7', snowmanShade: '#c3cfdf', snowmanDeep: '#9fb2cc', snowmanCarrot: '#e0782f' },
  // 首帧 / 推到一半 / 大雪球滚成 / 一蹿把脑袋举上去 / 摘帽 / 给雪人戴上 / 光头拍手 / 帽子扣回他头上
  keyframes: [0, 14, 24, 44, 57, 59, 63, 76],
  // 表情包定帧：光着脑袋眯眼笑，两只手在他和雪人中间「啪」地合上，旁边的雪人戴着他的帽子——这一支要说的都在这一帧里
  stickerFrame: 63,
  // 表情包只放拍手那一下：张、拍、张、拍，第 66 帧和 62 逐像素全等
  segments: [{ id: 'sticker', from: 62, to: 66, loop: true }],

  pose(i) {
    const out = him(i);
    // 包随横移甩：这一支横着一步就是 5–20，引擎会把包转 10–40°，5px 格的包一转就碎成锯齿，这里整支抵消掉（包照背、不歪）
    const swing = (out.dx || 0) - (him((i + N - 1) % N).dx || 0);
    out.bag = { x: 0, y: 0, a: -2 * swing };
    out.tool = { ...(out.tool || {}), snow: scene(i) };
    return out;
  },

  paint(ctx, p) {
    const s = p.tool.snow;
    // 地：一条雪，雪粒推的时候往左滚
    ctx.paper.rect(30, 273, 265, 5, 'snowmanWhite', 'ground');
    for (const [o, w] of [[0, 10], [20, 5], [35, 5]]) {
      for (let x = 30 + ((o - s.scroll) % 50 + 50) % 50 - 50; x < 295; x += 50) {
        const x0 = Math.max(30, x), x1 = Math.min(295, x + w);
        if (x1 > x0) ctx.paper.rect(x0, 273, x1 - x0, 5, 'snowmanShade');
      }
    }
    if (s.trail) {
      const a = Math.max(30, s.trail.from), b = s.trail.to;
      // 塌的时候压痕先断成一截一截（隔一格留一格），下一帧整条没了，不是一下子凭空消失
      if (s.trail.broken) for (let x = a; x < b; x += 10) ctx.paper.rect(x, 273, 5, 5, 'snowmanDeep');
      else if (b > a) ctx.paper.rect(a, 273, b - a, 5, 'snowmanDeep', 'trail');
    }
    // 一颗雪球：三种白分开画；滚着的时候两粒 shade 的雪渣绕着球心转（对着的两粒，滚半圈正好换一下位置）
    const ball = (b, rot) => {
      for (const t of ['w', 's', 'd']) ctx.paper.pattern(SHADE[b.key].map(r => [...r].map(c => (c === t ? '1' : '0')).join('')), b.x, b.y, INK[t], 5);
      if (rot != null && b.w >= 30) {
        const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
        for (const k of [0, 180]) {
          const a = (rot + k) * Math.PI / 180;
          ctx.paper.rect(Math.round((cx + b.w * 0.28 * Math.cos(a) - 2.5) / 5) * 5, Math.round((cy + b.h * 0.28 * Math.sin(a) - 5.5) / 5) * 5 + 3, 5, 5, 'snowmanShade');
        }
      }
    };
    if (s.lump) ball(centered('lump'), null);
    if (s.ball1) ball(s.ball1, s.rot1);
    // 雪人的脑袋：72–76 整颗往左滑 5、再沉 5（平移，不转角），眼睛、鼻子跟着挪
    const [sx, sy] = s.slip;
    if (s.ball2) ball(s.head ? { ...s.ball2, x: s.ball2.x + sx, y: s.ball2.y + sy } : s.ball2, s.rot2);
    const face = (tag, color) => { const [x, y, w, h] = FACE[tag]; ctx.paper.rect(x + sx, y + sy, w, h, color, tag); };
    if (s.nose) face('nose', 'snowmanCarrot');
    if (s.eyes >= 1) face('coal-eye-1', 'ink');
    if (s.eyes >= 2) face('coal-eye-2', 'ink');
    BUTTONS.slice(0, s.buttons).forEach(([x, y], n) => ctx.paper.rect(x, y, 5, 5, 'ink', `coal-button-${n + 1}`));
    // 拿在手里的胡萝卜画在 props 层，压在手上露出来
    if (s.carrot) ctx.props.rect(205, 213, 25, 5, 'snowmanCarrot', 'carrot');
    // 脑袋摞上去那一下，接缝右边扬起一小撮雪（左边是他的手和脸，扬在那边像脸边上粘了一块白）
    if (s.puff >= 0) ctx.effects.pattern(['10', '11'], 280 + 5 * s.puff, 218 - 5 * s.puff, 'snowmanWhite', 5, 'puff');
    // 塌：0 身子压扁、脑袋陷进去还歪着；1 一堆（胡萝卜斜插着、煤球散在上面）；2 一小堆；3 更小一堆
    // 塌下去那一帧不转角：一格 5 的雪球转 30° 会碎成一圈锯齿，这里直接把脑袋挪到左下、陷进压扁的身子里，胡萝卜往下耷拉一格
    if (s.wreck === 0) {
      ball(centered('squat'), null);
      ball(at('b40', 215, 248), null);
      ctx.paper.rect(200, 233, 20, 5, 'snowmanCarrot');
      ctx.paper.rect(195, 238, 5, 5, 'snowmanCarrot');
      ctx.paper.rect(220, 223, 5, 5, 'ink');
      ctx.paper.rect(235, 223, 5, 5, 'ink');
    }
    if (s.wreck === 1) {
      ball(centered('heap'), null);
      ctx.paper.rect(230, 243, 20, 5, 'snowmanCarrot', { transform: { cx: 240, cy: 245, a: -35 } });
      for (const [x, y] of [[225, 258], [265, 253], [250, 263]]) ctx.paper.rect(x, y, 5, 5, 'ink');
    }
    if (s.wreck === 2) { ball(centered('pile'), null); ctx.paper.rect(245, 253, 15, 5, 'snowmanCarrot'); }
    if (s.wreck === 3) ball(centered('pile2'), null);
    // 迸出去的雪块 10×10，右下角一格 shade：白底聊天上全白的一块等于没有，带一格影子才认得出是一小团雪
    if (s.bits >= 0) BITS.forEach(([a, b, land], n) => {
      if (s.bits < 2) {
        const [x, y] = s.bits ? b : a;
        ctx.effects.pattern(['11', '11'], x, y, 'snowmanWhite', 5, `bit-${n + 1}`);
        ctx.effects.rect(x + 5, y + 5, 5, 5, 'snowmanShade');
      } else { ctx.paper.rect(land, 268, 10, 5, 'snowmanWhite'); ctx.paper.rect(land + 5, 268, 5, 5, 'snowmanShade'); }
    });
    // 眯眼笑：闭眼那一横两头各往下补一格，成一道「∩」（大笑那一支的画法），跟着画出来的眼睛走
    if (p.tool.smile) for (const e of ctx.eyes) if (e.drawn) {
      ctx.effects.rect(e.drawn.x - 5, e.drawn.y + 5, 5, 5, 'ink');
      ctx.effects.rect(e.drawn.x + 10, e.drawn.y + 5, 5, 5, 'ink');
    }
    // 拍的那一下：两只手中间夹一条 skinSide 的缝（props 层，正好填在两只手中间，一个像素都不盖手），
    // 缝的正上方、正下方各炸一把金线（gold：白底聊天、纸色浅底上也看得见），跟着画出来的手走
    if (p.tool.clap) {
      const [left] = ctx.hands, seamX = left.x + 20, y = left.y, fx = seamX + 2.5 - 17.5;
      ctx.props.rect(seamX, y, 5, 20, 'skinSide', 'clap-seam');
      ctx.effects.pattern(FAN_UP, fx, y - 15, 'gold', 5, 'clap-up');
      ctx.effects.pattern(FAN_DOWN, fx, y + 25, 'gold', 5, 'clap-down');
    }
  },

  check: {
    // 帽子不在他头上的帧：57 摘下来、58 举过去、59–71 戴在雪人头上、72–75 从雪人头上滑下来飞回来
    hatOffHead: [[57, 75]],
    // 这一支自己的几条（穿着衣服也查，check-art --outfit 和 --preview --outfit 走的都是这里）：
    //   一、帽子真的离开了他的头：59–73（戴在雪人头上、从雪人头上滑下来）他头顶那一行（body.y − 1）中段一粒帽子都没有——
    //       tool.hatAt 没接上的话帽子会照旧扣在头上，白名单却放行了；57–58、74–75 帽子就在他头顶上方，风雪帽的护耳会扫过这一行，不查；
    //   二、帽子戴好、手放下以后（60–71）帽子整顶露着、整顶在雪人头顶那一带：手、金线、雪块一粒都不压上去；
    //   三、同一段（60–71）鼻子、两颗眼睛、两颗扣子整颗露着：雪人的脸是这一支的意思，被手、包、帽子挡掉一角 70pt 下就没了
    //       （58 风雪帽往下罩的那一下护耳会扫过右眼，是对的）；
    //   四、拍的那两帧（63、65）：两只手整只露着、一粒不叠在他身上、也一粒不叠在雪人上（雪在 paper 层），左手离他身子右缘至少 5——
    //       贴上去就和身子连成一块；中间那条缝、上下两把金线整条露着；
    //   五、张开的那三帧（62、64、66）两只手之间至少空一格：不然张开和拍上分不出来；
    //   六、帽子从雪人头上滑下来、飞回他头上那几帧（72–76）他两只手离雪人的胡萝卜至少 10——
    //       第一版他走到 dx 0 去接，右手压在胡萝卜上只剩半截橙色，橙手挨着橙鼻子 70pt 下就连成一块；
    //   七、表情包那一段接得上：第 66 帧和第 62 帧逐像素全等（穿着哪件衣服就拿哪件的 62 比）；
    //   八、首尾接得上：第 89 帧和第 0 帧逐像素全等（穿着哪件衣服就拿哪件的首帧比；衣服的 name 和文件名对不上、拿名字找不到那件时这两条跳过）
    verify(i, { pixels, layers, meta, shown }) {
      const out = [], W = 300, b = meta.body, outfit = meta.outfit || null;
      if (i >= 59 && i <= 73) {
        const y = Math.round(b.y) - 1;
        let n = 0;
        for (let x = Math.round(b.x) + 30; x < Math.round(b.x + b.w) - 30; x++) if (layers.hat[(y * W + x) * 4 + 3]) n++;
        if (n) out.push(`帽子该离开他的头了，头顶那一行还有 ${n} 个像素的帽子（tool.hatAt 没接上？）`);
      }
      if (i >= 60 && i <= 71) {
        let covered = 0, x0 = W, x1 = 0, y0 = W, y1 = 0;
        for (let k = 0; k < pixels.length; k += 4) {
          if (!layers.hat[k + 3]) continue;
          if (pixels[k] !== layers.hat[k] || pixels[k + 1] !== layers.hat[k + 1] || pixels[k + 2] !== layers.hat[k + 2]) covered++;
          const x = (k / 4) % W, y = Math.floor(k / 4 / W);
          x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        }
        if (covered) out.push(`雪人头上的帽子被盖住 ${covered} 个像素`);
        if (x0 < 205 || x1 >= 295 || y0 < 145 || y1 >= 215) out.push(`帽子不在雪人头上：外框 ${x0}–${x1} × ${y0}–${y1}`);
        for (const [tag, need] of [['nose', 125], ['coal-eye-1', 25], ['coal-eye-2', 25], ['coal-button-1', 25], ['coal-button-2', 25]])
          if (shown(tag) < need) out.push(`雪人的 ${tag} 只露出 ${shown(tag)}/${need}`);
      }
      if (i === 63 || i === 65) {
        const edge = Math.round(b.x + b.w);
        for (const name of ['hand-left', 'hand-right']) {
          let onBody = 0, onSnow = 0, hidden = 0, left = W;
          for (let k = 0; k < pixels.length; k += 4) {
            if (!layers[name][k + 3]) continue;
            if (layers.body[k + 3]) onBody++;
            if (layers.paper[k + 3]) onSnow++;
            if (pixels[k] !== layers[name][k] || pixels[k + 1] !== layers[name][k + 1] || pixels[k + 2] !== layers[name][k + 2]) hidden++;
            left = Math.min(left, (k / 4) % W);
          }
          const which = name === 'hand-left' ? '左' : '右';
          if (onBody || onSnow || hidden) out.push(`拍手的${which}手没整只露在他和雪人中间（叠在他身上 ${onBody}、叠在雪人上 ${onSnow}、被盖住 ${hidden}）`);
          if (name === 'hand-left' && left - edge < 5) out.push(`拍手的左手离他身子右缘只有 ${left - edge}，贴上去就和身子连成一块`);
        }
        for (const [tag, need] of [['clap-seam', 100], ['clap-up', 150], ['clap-down', 150]])
          if (shown(tag) < need) out.push(`拍手的 ${tag} 只露出 ${shown(tag)}/${need}`);
      }
      if (i === 62 || i === 64 || i === 66) {
        const [l, r] = ['hand-left', 'hand-right'].map(tag => meta.parts.find(q => q.tag === tag));
        const gap = Math.max(r.x - (l.x + l.w), l.x - (r.x + r.w), r.y - (l.y + l.h), l.y - (r.y + r.h));
        if (gap < 5) out.push(`张开的两只手之间只空了 ${gap}，和拍上那一下分不出来`);
      }
      if (i >= 72 && i <= 76) {
        // 只量手：风雪帽歪着滑下来时护耳会扫过胡萝卜一两个像素（72），那是帽子罩下来，是对的
        const nose = meta.parts.find(q => q.tag === '@snowman/nose');
        if (!nose) out.push('帽子滑下来那几帧找不到雪人的胡萝卜');
        else for (const tag of ['hand-left', 'hand-right']) {
          const h = meta.parts.find(q => q.tag === tag);
          const gap = Math.max(nose.x - (h.x + h.w), h.x - (nose.x + nose.w), nose.y - (h.y + h.h), h.y - (nose.y + nose.h));
          if (gap < 10) out.push(`${tag === 'hand-left' ? '左' : '右'}手离雪人的胡萝卜只有 ${gap}，橙手挨着橙鼻子会连成一块`);
        }
      }
      for (const [at, from, what] of [[66, 62, '表情包那一段（62–66）接回去会跳一下'], [N - 1, 0, '循环接回去会跳一下']]) {
        if (i !== at) continue;
        let ref = null;
        try { ref = frameOf(from, outfit); } catch { ref = null; }
        if (ref && !pixels.equals(ref)) out.push(`第 ${at} 帧和第 ${from} 帧不是逐像素全等，${what}`);
      }
      return out;
    }
  }
};
