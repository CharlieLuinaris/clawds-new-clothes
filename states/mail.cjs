// clawds-new-clothes · states/mail.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 送信：他是信差，这一支是他的看家本领。右手搭在挎包盖上，掀开包盖，从包里抽出一封火漆信，
// 先举过头顶亮一下（一颗小星），再两只手捧到身前、往前一递（像递到看的人手里），轻轻点一下头；
// 信收回包里，合上包盖，拍两下，冲她笑一下，手放回身侧。90 帧 6 秒。
// 12/23 她递了几段别处的 Clawd 录屏，说想给我们家自己的小家伙做这些动作；这一支的点子取自举信那一段（侧身举信过头顶再放下），
// 只拿「举起来亮给你看」这个节拍，像素、比例、正面的画法都照我们家的小家伙。
//
// 帧段（90 帧）：
//   0–3   右手搭在合着的包盖上，看着她（首帧，也是静图：信差手按着自己的包）
//   4–5   低头看包；6 手往下按 5，捏住盖子边
//   7     一帧掀盖：包盖整块翻上去立在包口上头，手在盖子右上角往上挑
//   8     盖子翻到包后面去了，包口黑着，手伸进包口
//   9–13  信一格一格从包口冒出来：先露顶边和折线，再露半颗火漆，再露整颗（手捏着信的右边，跟着信往上走）
//   14–15 蹲一下憋劲：压 10、帽子沉 5、闭眼
//   16    一帧把信从包里拔出来举过头顶（全片最大的一步，手一帧跨 88）：身子拉长 10，抬眼往右上看信，左手抬到身子左上角
//   17–20 信角上亮一颗小星：小、大、大、小
//   21–29 举着亮一会儿：23–24 信晃一下，27–28 眨眼
//   30    一帧落回包口上头（和 11–13 拔出来时同一个样子）：上去走两步，下来也走两步
//   31    一帧收到身前：身子站直拉长 5，两只手捧着，信立在肚子前
//   32–38 捧着看她
//   39–40 往下沉一下攒劲：身子回到原来高，抬眼看她
//   41    一帧往前一递：一下拉长 10、抬眼看她，信近了（40×30 → 60×35），两只手往外开到信的两边外头
//   42–45 递着
//   46–48 轻轻点一下头：身子回落 5、帽子沉 5、眯成半眼——信还递在那儿没动
//   49–52 抬起头看她
//   53    一帧收回来，信回到原来大小；54–56 捧着
//   57–62 右手把信送回包口，一格一格沉下去
//   63    手在包口里
//   64    一帧把包盖翻回来（立在包口上头）
//   65    一帧盖上、手按下去：压 5、帽子沉 5
//   66–69 拍两下包盖（手抬 5、落回去，两回）
//   70–79 手搭在包盖上看她，71–74 眯眼笑「∩」——送到了
//   80    手放回身侧：和待机第 0 帧逐像素全等，once 段在这里收，接入方切 idle/0 一点不跳
//   81–86 待机（84–85 眨眼），87–89 手又搭回包盖上，接第 0 帧（只给整圈 GIF）
//
// 包盖怎么开：包是引擎画的那只（189–224 × 238–268，顶上 9 行 paperEdge 就是盖），paint 只能画在它上面那几层。
// 开着的时候在 letter 层把盖那一块盖成「包口」：上 5 行 ink 是包里头的黑、下 5 行 leatherDark 是包前片的口沿；盖子翻到包后面，看不见了。
// 只有翻的那一帧（7 和 64）盖子立在包口上头 35×10，像被手挑起来 / 正往下合。包的坐标从 ctx.bag 取，所以这几块和包对齐在 189，
// 不在 5px 格上——包本身就在 189，跟着它走是对的，预览会照实提醒三条、check-art 记一百来条格子提醒（每个开着的帧各一条）。
// 这一支不跳、不横移，包整支一动不动（收尾只会随 jump 颠、随 dx 甩）。
// 右手在包口前面的那几帧，包口那两块挖掉手那一块再画，手在包前头。
//
// 没有包的衣服（睡衣、风雪帽、飞行帽写了 hideBag）：手的姿势一样（pose 不知道穿的哪件），信改从身后拿——
// 冒出来、塞回去那几帧画在最底的 paper 层，身子、衣服、护耳都压在它前面，从身子右边、手的左边和上头露出来；拔到头顶那一下才整封出来。
// 第一版和有包时同一个位置（190–230），风雪帽的护耳和大衣到 220、手从 225 起，只剩中间 5px 一条；现在往右挪 15、往上提 15，多露出来一截。
//
// 信：米白 #efe6d2、边线 #b9ab8e、红火漆 #c0392b，这一支自己的补色。
// 平时那封 40×30（8×6 格，和读信那张纸一样大）：外框一圈边线，里头 6×4 格——上两行左右各两格封口折线、正中 2×2 火漆，其余 16 格全是米白。
// 第一版是 40×20（8×4 格）：框和折线占了 24 格、米白只剩 4 格，量出来 800 个像素里米白 100、边线色 600，
// 白底、纸色浅底上缩到 70 是一块灰褐小牌带一粒红点，捧在身前和皮马甲糊成一路褐色。现在里头三分之二是米白，先读成「一张浅色的纸」再读到红点。
// 往前一递那一下换 60×35（12×7 格，近了一大圈，折线跟着长到四格）。
// 捧在身前的时候身子拉长 5（站直了亮给她看）：眼睛那一格落在 208–228，信顶在 233，中间隔一行皮肤；信底齐身子底 263，不碰脚。
// 往前递、点头那几帧身子拉长 10 / 5，眼睛的底最低到 223，大信的顶在 228，也隔一行——
// 第一版点头闭眼那两道横正贴在大信的两个上角，缩小了是一张咧开的嘴加红舌头。
// 小星用 gold 不用 goldLight（纸色浅底上 goldLight 看不见）。

const PALETTE = { mailCream: '#efe6d2', mailEdge: '#b9ab8e', mailSeal: '#c0392b' };
const ENVELOPE = {
  small: ['EEEEEEEE', 'EECCCCEE', 'ECERRECE', 'ECCRRCCE', 'ECCCCCCE', 'EEEEEEEE'],
  big: ['EEEEEEEEEEEE', 'EECCCCCCCCEE', 'ECECCCCCCECE', 'ECCECCCCECCE', 'ECCCERRECCCE', 'ECCCCRRCCCCE', 'EEEEEEEEEEEE']
};
const INK = { E: 'mailEdge', C: 'mailCream', R: 'mailSeal' };
const STAR_SMALL = ['010', '111', '010'], STAR_BIG = ['00100', '00100', '11111', '00100', '00100'];
// 一封信多大、火漆在哪：都从上面那几行字里数出来，verify 和 paint 用同一份
const envelopeOf = big => {
  const rows = ENVELOPE[big ? 'big' : 'small'], sealRows = rows.flatMap((row, r) => row.includes('R') ? [r] : []);
  return { rows, w: rows[0].length * 5, h: rows.length * 5, seal: { dx: rows[sealRows[0]].indexOf('R') * 5, dy: sealRows[0] * 5, h: sealRows.length * 5 } };
};

// 手画出来的左上角（姿势坐标由 pose() 换算：左手 x+10、右手 x−10、都 y−5）
const R_FLAP = [210, 233];    // 搭在包盖右半截上
const R_LID = [210, 208];     // 掀盖：在立起来的盖子右上角
// 伸进包口：手贴着身子右边、压在包口右半截前面（包口那两块挖掉手那一块）——第一版在包右边 225–245 悬两帧，
// 离身子隔着一整只包，像飘着的一块；现在只一帧，没有包的衣服上就是垂在身侧的手往下 5
const R_REACH = [210, 228];
const L_FRONT = [115, 238], R_FRONT = [165, 238];   // 捧在身前：两只手夹着信的两边
const L_PUSH = [100, 238], R_PUSH = [180, 238];     // 往前一递：信大了，手跟着往外开，整只露在信的两边外头
const SMALL_FRONT = { at: 'front', x: 130, y: 233 }, BIG_FRONT = { at: 'front', big: true, x: 120, y: 228 };
// 信在包口：T 是信的顶，手捏着信的右边，比信顶高 5
const inBag = T => ({ R: [225, T - 5], flap: 'open', letter: { at: 'bag', x: 190, y: T } });
const lookBag = { gazeX: 5, gazeY: 5 };

function plan(i) {
  const s = { R: [210, 223], L: [70, 223], flap: 'closed', letter: null, star: null, smile: false, squash: 0, hatDrop: 0, gazeX: 0, gazeY: 0, eyes: 'open', hands: 'skin' };
  const set = o => Object.assign(s, o);
  const front = { flap: 'open', hands: 'skinSide' };
  if (i <= 3 || i >= 87) set({ R: R_FLAP });
  else if (i <= 5) set({ R: R_FLAP, ...lookBag });
  // 掀之前手先往下按 5，捏住盖子边
  else if (i === 6) set({ R: [210, 238], ...lookBag });
  else if (i === 7) set({ R: R_LID, flap: 'up', gazeY: 5 });
  else if (i === 8) set({ R: R_REACH, flap: 'open', ...lookBag });
  else if (i === 9) set({ ...inBag(233), ...lookBag });
  else if (i === 10) set({ ...inBag(228), ...lookBag });
  else if (i <= 13) set({ ...inBag(223), ...lookBag });
  // 蹲：闭眼那道横落在 238，眼睛往右看的话右眼那一列会碰到包口，所以平视
  else if (i <= 15) set({ ...inBag(223), R: [225, 223], squash: 10, hatDrop: 5, eyes: 'closed' });
  else if (i <= 29) {
    // 举着：手和信跟着头顶走（身子拉长多少，手就高多少），手在帽顶右半截上头、离帽顶那一行至少 3；信的底压着手的顶 5，像捏着信的下沿
    const squash = i <= 17 ? -10 : -5, t = 208 + squash, wig = i === 23 || i === 24 ? 5 : 0;
    // 左手抬到身子左上角、贴着身子（往外一摊）：试过离身 5 不转（70pt 下是左边飘着一粒点）、转 30°（缩下去是一撮锯齿），贴着不转最干净
    set({ R: [175 + wig, t - 63], L: [70, t + 5], flap: 'open', squash, gazeX: 5, gazeY: -5, letter: { at: 'over', x: 160 + wig, y: t - 88 } });
    s.star = i === 17 || i === 20 ? 'small' : i === 18 || i === 19 ? 'big' : null;
    if (i === 27 || i === 28) s.eyes = 'closed';
  }
  // 落下来先回到包口上头那个位置（信和手跟 11–13 拔出来时同一个样子），下一帧再收到身前：上去走两步，下来也走两步
  else if (i === 30) set({ ...inBag(223), gazeX: 5 });
  // 捧着：身子拉长 5，眼睛那一格 208–228，信 233–263，中间隔一行皮肤。信捧在身前的帧一律不闭眼：
  // 闭眼的两道横底下一块浅色、正中一粒红，缩到 48 就是一张笑开的嘴加舌头（第一版眨眼、点头都栽在这上头）
  else if (i <= 38) set({ ...front, R: R_FRONT, L: L_FRONT, letter: SMALL_FRONT, squash: -5 });
  // 39–40 递之前先往下沉一下攒劲：身子回到原来高、抬眼看她（眼底 228，信顶 233），信和手不动——下一帧一下拉长 10 递出去
  else if (i <= 40) set({ ...front, R: R_FRONT, L: L_FRONT, letter: SMALL_FRONT, gazeY: -5 });
  // 往前一递：拉长 10、抬眼看她，眼底 218，大信顶 228
  else if (i <= 45) set({ ...front, R: R_PUSH, L: L_PUSH, letter: BIG_FRONT, squash: -10, gazeY: -5 });
  // 点头：身子回落 5、帽子沉 5、眯成半眼，半眼那两块在 213–223，离大信的顶还有一行皮肤；信和手都不动，点的是头
  else if (i <= 48) set({ ...front, R: R_PUSH, L: L_PUSH, letter: BIG_FRONT, squash: -5, hatDrop: 5, eyes: 'half', gazeY: -5 });
  else if (i <= 52) set({ ...front, R: R_PUSH, L: L_PUSH, letter: BIG_FRONT, squash: -10, gazeY: -5 });
  else if (i <= 56) set({ ...front, R: R_FRONT, L: L_FRONT, letter: SMALL_FRONT, squash: -5 });
  else if (i <= 60) set({ ...inBag(223), ...lookBag });
  else if (i === 61) set({ ...inBag(228), ...lookBag });
  else if (i === 62) set({ ...inBag(233), ...lookBag });
  else if (i === 63) set({ R: R_REACH, flap: 'open', ...lookBag });
  else if (i === 64) set({ R: R_LID, flap: 'up', gazeY: 5 });
  // 按下去那一帧眼睛平视往下：压 5 再往右看，右眼那一列的底会塞进包角（指路踩过的那一格）
  else if (i === 65) set({ R: R_FLAP, squash: 5, hatDrop: 5, gazeY: 5 });
  // 拍两下：66、68 手抬 5，67、69 落回包盖上
  else if (i <= 69) set({ R: i % 2 ? R_FLAP : [210, 228], gazeY: 5 });
  else if (i <= 79) set({ R: R_FLAP, ...(i >= 71 && i <= 74 ? { eyes: 'closed', smile: true } : {}) });
  // 80–86 待机；84–85 眨眼
  else if (i === 84 || i === 85) s.eyes = 'closed';
  return s;
}

module.exports = {
  id: 'mail',
  label: '送信',
  frames: 90,
  ms: [70, 60, 70],
  group: 'core',
  // 第三批（12/23 圣诞那一批）：接在前两批后面，图集、manifest 里前 56 条的位置一个不挪
  batch: 3,
  // 手按包、掀盖、信冒出来、举过头顶亮星、捧在身前、往前一递、点头、合盖按下去
  keyframes: [0, 7, 12, 18, 32, 41, 47, 65],
  // 表情包定帧：举过头顶、信角上那颗星最大的一帧——30pt 下是帽子右上头一封米白带红点的信加一颗金星，「有你的信」
  stickerFrame: 18,
  // 接入方放一遍回待机：0–80 放完切 idle/0（80 和 idle/0 逐像素全等）。整圈 0–89 首尾也接得上，要循环就放整圈
  segments: [{ id: 'once', from: 0, to: 80, loop: false, next: 'idle' }],
  palette: PALETTE,

  pose(i) {
    const s = plan(i), color = s.hands === 'skinSide' ? { color: 'skinSide' } : {};
    const hand = ([x, y], n) => ({ x: x + (n ? -10 : 10), y: y - 5, ...color });
    return {
      squash: s.squash, hatDrop: s.hatDrop, gazeX: s.gazeX, gazeY: s.gazeY, eyes: s.eyes,
      hands: [hand(s.L, 0), hand(s.R, 1)],
      tool: { mail: { flap: s.flap, letter: s.letter, star: s.star, smile: s.smile } }
    };
  },

  paint(ctx, p) {
    const { flap, letter, star, smile } = p.tool.mail, bag = ctx.bag, hand = ctx.hands[1];
    // 包口两块：右手在包口前面的时候，挖掉手那一块再画（手在包前头）
    const aroundHand = (x, y, w, h, color, tag) => {
      const hit = hand.y < y + h && hand.y + hand.h > y && hand.x < x + w && hand.x + hand.w > x;
      if (!hit) return ctx.letter.rect(x, y, w, h, color, tag);
      if (hand.x > x) ctx.letter.rect(x, y, hand.x - x, h, color, tag);
      if (hand.x + hand.w < x + w) ctx.letter.rect(hand.x + hand.w, y, x + w - hand.x - hand.w, h, color, hand.x > x ? null : tag);
    };
    if (bag && flap !== 'closed') {
      aroundHand(bag.x, bag.y, bag.w, 5, 'ink', 'mouth');
      aroundHand(bag.x, bag.y + 5, bag.w, 5, 'leatherDark', 'lip');
      if (flap === 'up') ctx.letter.rect(bag.x, bag.y - 10, bag.w, 10, 'paperEdge', 'lid');
    }
    let at = null;
    if (letter) {
      const { rows, w, h: full } = envelopeOf(letter.big);
      // 在包口：有包就画在 letter 层、包口沿以下截掉（那一截还在包里）；
      // 没有包就整封画在 paper 层（身子、衣服、护耳都压在它前面），往右挪 15、往上提 15，从身子右边、手的上头露出一截——是从身后拿出来的
      let layer = 'letter', clip = 300, { x, y } = letter;
      if (letter.at === 'bag') { if (bag) clip = bag.y + 5; else { layer = 'paper'; x += 15; y -= 15; } }
      const h = Math.min(full, clip - y);
      at = { x, y };
      if (h > 0) {
        ctx[layer].rect(x, y, w, h, 'mailCream', 'envelope');
        rows.forEach((row, r) => [...row].forEach((c, k) => {
          if (c !== 'C' && y + 5 * r + 5 <= clip) ctx[layer].rect(x + 5 * k, y + 5 * r, 5, 5, INK[c]);
        }));
      }
    }
    // 小星挂在信的左上角外头：大的 25×25 长臂十字，小的 15×15
    if (star === 'big') ctx.effects.pattern(STAR_BIG, at.x - 30, at.y - 20, 'gold', 5, 'star');
    else if (star === 'small') ctx.effects.pattern(STAR_SMALL, at.x - 25, at.y - 15, 'gold', 5, 'star');
    // 眯眼笑「∩」：闭眼那道横两头各往下补一格 ink（大笑、尴尬流汗同一个笑眼）
    if (smile) ctx.eyes.forEach((e, n) => {
      const d = e.drawn;
      ctx.effects.rect(d.x - 5, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-a`);
      ctx.effects.rect(d.x + 10, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-b`);
    });
  },

  check: {
    // 这一支自己的几条（check-art --outfit、--preview --outfit 穿着衣服也走这里）：
    //   一、头顶以上，手、信、小星一个像素都不碰帽子层（举过头顶那一截就在帽顶右半截上头，睡帽、贝雷帽、风雪帽都比礼帽高宽）；
    //       头顶以下只有风雪帽的护耳，没有包的衣服信在 paper 层，被护耳压着是对的；
    //   二、皮肤色的手不叠在身子上（叠上去那一块和脸同色看不见）；捧信那几帧是 skinSide，是故意按在身前的；
    //   三、信：该整封露的帧整封露（举着、捧着、递着），在包口的帧露出包口沿以上那一截、一格不多；火漆该露多少露多少；
    //       整封露着的帧，框里头（外框那一圈不算）米白至少三分之二（第一版那封 3/4 是边线色，缩小了是一块灰褐小牌）；
    //       没有包的衣服，在包口那几帧信只许画在 paper 层（从身后拿）；
    //   四、捧着、递着的帧，信的顶和眼睛的底之间至少隔一行皮肤（5 行），点头那两块半眼也算——挨着就是一张咧开的嘴；
    //       这几帧不许闭眼（闭眼的横加底下一块浅色带红点，缩小了是笑开的嘴）；信的底不过身子底（263），不碰脚；
    //   五、包盖开着的帧，原来那道 paperEdge 盖子一个像素都不许从包口那两块底下露出来；翻起来那一帧盖子 35×10 整块露着；
    //   六、小星整颗露着、在画布里。
    verify(i, { pixels, layers, meta, part, shown, pose }) {
      const out = [], W = 300, m = pose.tool.mail, headTop = Math.round(meta.body.y);
      const bag = meta.parts.find(q => q.tag === 'bag') || null;
      const rgb = hex => [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16));
      const isColor = (k, c) => pixels[k] === c[0] && pixels[k + 1] === c[1] && pixels[k + 2] === c[2] && pixels[k + 3] === 255;
      const count = (q, c) => { let n = 0; for (let y = q.y; y < q.y + q.h; y++) for (let x = q.x; x < q.x + q.w; x++) if (isColor((y * W + x) * 4, c)) n++; return n; };
      let handOnHat = 0, thingOnHat = 0;
      for (let y = 0; y < headTop; y++) for (let x = 0; x < W; x++) {
        const k = (y * W + x) * 4 + 3;
        if (!layers.hat[k]) continue;
        if (layers['hand-left'][k] || layers['hand-right'][k]) handOnHat++;
        if (layers.letter[k] || layers.props[k] || layers.lettering[k] || layers.effects[k]) thingOnHat++;
      }
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (thingOnHat) out.push(`信或小星压到头顶以上的帽子 ${thingOnHat} 个像素`);
      pose.hands.forEach((h, n) => {
        if ((h.color || 'skin') !== 'skin') return;
        const layer = layers[n ? 'hand-right' : 'hand-left'];
        let on = 0;
        for (let k = 3; k < layer.length; k += 4) if (layer[k] && layers.body[k]) on++;
        if (on) out.push(`${n ? '右' : '左'}手有 ${on} 个像素叠在身子上，和脸同色看不见`);
      });
      const L = m.letter, env = part('envelope');
      if (!L && env) out.push('这一帧信应该在包里，却画出来了');
      if (L) {
        const { w, h, seal } = envelopeOf(L.big);
        if (!env) out.push('信不见了');
        else if (L.at === 'bag' && !bag) {
          if (env.layer !== 'paper') out.push(`没有包的衣服，信得从身后拿（paper 层），这一帧画在 ${env.layer} 层`);
        } else {
          const clip = L.at === 'bag' ? bag.y + 5 : 300, rows = Math.min(h, clip - L.y);
          if (env.layer !== 'letter' || shown('envelope') !== w * rows) out.push(`信只露出 ${shown('envelope')}/${w * rows}`);
          const sealTop = L.y + seal.dy, sealRows = Math.max(0, Math.min(sealTop + seal.h, clip) - sealTop);
          const red = count(env, rgb(PALETTE.mailSeal));
          if (red !== 10 * sealRows) out.push(`火漆露出 ${red} 个像素，应该 ${10 * sealRows}`);
          // 整封露着的帧量框里头（外框那一圈不算）：米白不到三分之二就读不成纸。小信 24 格里 16 格米白，大信 50 格里 38 格
          if (rows === h) {
            const inner = { x: env.x + 5, y: env.y + 5, w: env.w - 10, h: env.h - 10 }, cream = count(inner, rgb(PALETTE.mailCream));
            if (cream * 3 < inner.w * inner.h * 2) out.push(`信框里头米白不到三分之二（${cream}/${inner.w * inner.h}），缩小了读不成纸`);
          }
          if (L.at === 'front') {
            const eyeBottom = Math.max(...meta.parts.filter(q => q.tag.startsWith('eye-')).map(q => q.y + q.h));
            if (env.y - eyeBottom < 5) out.push(`信的顶 ${env.y} 离眼睛的底 ${eyeBottom} 不到一行皮肤，缩小了像一张咧开的嘴`);
            if (env.y + env.h > 263) out.push(`信的底 ${env.y + env.h} 过了身子底 263，压到脚那一行`);
            if ([].concat(pose.eyes).includes('closed')) out.push('信捧在身前的帧闭了眼：两道横底下一块浅色带一粒红，缩小了是笑开的嘴加舌头');
          }
        }
      }
      if (bag && m.flap !== 'closed') {
        const lid = rgb('#c9b28d');
        let peek = 0;
        for (let y = bag.y; y < bag.y + 9; y++) for (let x = bag.x; x < bag.x + bag.w; x++) if (isColor((y * W + x) * 4, lid)) peek++;
        if (peek) out.push(`包盖开着，原来那道盖子还从包口露出来 ${peek} 个像素`);
        if (m.flap === 'up' && shown('lid') !== 350) out.push(`翻起来的盖子只露出 ${shown('lid')}/350`);
      }
      if (!bag && meta.parts.some(q => /\/(mouth|lip|lid)$/.test(q.tag))) out.push('没有包的衣服画了包口');
      if (m.star) {
        const q = part('star'), need = m.star === 'big' ? 225 : 125;
        if (!q || q.x < 0 || q.y < 0 || q.x + q.w > W || q.y + q.h > W || shown('star') !== need) out.push(`小星没整颗露出来（${shown('star')}/${need}）`);
      }
      return out;
    }
  }
};
