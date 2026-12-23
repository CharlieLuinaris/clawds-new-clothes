// clawds-new-clothes · states/drums-playing.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 打鼓：鼓轨在响的时候，他站在一面小鼓和一面小镲中间，两只手各捏一根鼓棒。第二批（乐器那一批）。
//
// 姿势：小鼓立在他左边的三脚架上（鼓面 earWhite、上下两道 gold 鼓圈、blue 鼓身、鼓身上一排 gold 小钉、grey 三条腿，35–75 × 228–273），
// 小镲立在他右边的杆上（gold 镲片 235–280 × 228–233，正中一粒镲顶，grey 杆立到地上）。
// 左手捏一根鼓棒斜着朝左下点鼓面，右手捏一根朝右下点镲片；鼓棒 leatherLight，从手边伸出去两格，棒尖那一格落在鼓面 / 镲片那一行上就是打到了。
// 鼓和镲为什么放两边、不放在身前：放在身前（第一稿）鼓面是一道白横在脸底下、鼓圈和鼓身一道一道的，70pt 下读成一张咧开的嘴；
// 两边放，身前留空，剪影是「一个小人左右各一件乐器」，看得出是鼓和镲。
// 两只手为什么一只在 60–80、一只在 230 以外：左边帽檐尖在 80–90 × 201–208、风雪帽的护耳垂在 80–100，右边睡帽的绒球吊在帽框外头 210–230、
// 帽子一沉就到 213——两只手都放在帽子够不着的那一列，一粒都碰不到（verify 每帧穿四套衣服量）。
// 颜色：earWhite、gold、blue、grey、leatherLight 都是 19 色，不补色；blue 的鼓身是全片第一次大块用 blue（打伞的雨是一点一点的），不出红。
//
// 两段（segments，各自循环）：
//   brush 0–20：轻刷，左右轮流，一拍五帧——空、抬 5、点下去、停着、松开；左手点鼓在 2、12，右手点镲在 7、17；
//               抬手那一帧起眼睛跟着看哪边（看鼓 gazeX −5、看镲 +5），点鼓那一下帽子点一下（沉 5，眼睛往下看让得出来）。
//               每拍的空拍眼睛回正中，第 20 帧和第 0 帧逐像素全等。
//   heavy 20–40：重击，一拍五帧——空、两只手高高举起（鼓棒竖起来，身子拉长 5）、一帧砸下去（压 5、闭眼、帽子沉 5，
//               左棒砸鼓、右棒砸镲，镲片一歪、右上迸三道 gold 闪光）、停着（闪光收起）、松开；砸在 22、27、32、37——
//               一帧到位的大步就是这一砸（右手 40、身子 10）。第 40 帧和第 20 帧全等。
//   41–44：打完一段喘口气，42–43 眨眼（和弹琴同一拍：弹琴和打鼓不会同时在台上，一首歌里谁响谁上）。44 接回 0。
//
// 复用：举起来的两根鼓棒是挥手那只举过头的手，砸下去闭眼是大笑落地的挤眼，镲的闪光是震惊愣住的金线缩成三道，
// 看哪边打哪边是陪钓盯浮子的 gazeX。
//
// 表情包定帧第 22 帧：第一下重击——闭眼砸下去、镲片一歪、右上一簇闪光。首帧（静图）是 brush 的空拍：两根鼓棒悬在鼓面、镲片上头一格，看着鼓。
//
// beatFrames 为什么是这几帧：鼓点在棒尖落到鼓面 / 镲片上的那一下，就是棒尖那一格从上一行一帧落到鼓面那一行的那一帧：
// brush 2、7、12、17，heavy 22、27、32、37。verify 逐帧核：这一帧有一根棒尖落在鼓面 / 镲片那一行上、上一帧它不在——就是这八帧。
const DRUM = [
  '.WWWWWW.',
  'GGGGGGGG',
  'BBBBBBBB',
  'BGBBGBBG',
  'BBBBBBBB',
  'GGGGGGGG',
  '.L..L.L.',
  'L...L..L'
];
// 鼓面那一行单独画一块（点阵带 tag 记的是整个点阵的外框，数不准鼓面自己露了多少），点阵里只画鼓圈、鼓身、腿
const DRUM_COLORS = [['G', 'gold'], ['B', 'blue'], ['L', 'grey']];
const only = ch => DRUM.map(r => [...r].map(c => (c === ch ? '1' : '0')).join(''));
const DX = 35, HEAD_Y = 233;                 // 鼓左上角、鼓面那一行（鼓 35–75 × 233–273）
const CYMBAL_X = 235, CYMBAL_Y = 228;        // 镲片 235–280 × 228–233
// 两只手画出来的左上角
const L = { rest: [60, 208], up: [60, 203], hit: [60, 213], high: [60, 173] };
const R = { rest: [230, 208], up: [230, 203], hit: [230, 213], high: [235, 173] };
// 棒尖那一格（相对手的左上角）：左棒朝左下、右棒朝右下
const tipL = h => [h.x - 10, h.y + 20], tipR = h => [h.x + 25, h.y + 15];
const FLASH = [[265, 208, 5, 10], [280, 213, 5, 5], [285, 238, 5, 5]];
function beatOf(i) {
  if (i < 20) { const k = Math.floor(i / 5); return { seg: 'brush', k, ph: i - 5 * k }; }
  if (i > 20 && i < 40) { const k = Math.floor((i - 20) / 5); return { seg: 'heavy', k, ph: i - 20 - 5 * k }; }
  return null;
}

module.exports = {
  id: 'drums-playing',
  label: '打鼓',
  frames: 45,
  ms: [70, 60, 70],
  group: 'prop',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 静图（空拍）/ 抬 / 点鼓 / 点镲 / 两手举高 / 砸（表情包）/ 停着 / 喘口气眨眼
  keyframes: [0, 1, 2, 7, 21, 22, 23, 42],
  stickerFrame: 22,
  segments: [{ id: 'brush', from: 0, to: 20, loop: true }, { id: 'heavy', from: 20, to: 40, loop: true }],
  beatFrames: [2, 7, 12, 17, 22, 27, 32, 37],

  pose(i, { closedAt }) {
    const b = beatOf(i);
    let l = L.rest, r = R.rest, squash = 0, hatDrop = 0, eyes = 'open', gazeX = 0, gazeY = 0;
    const tool = { up: false, crash: false };
    if (b && b.seg === 'brush') {
      const right = b.k % 2 === 1;
      if (b.ph > 0) gazeX = right ? 5 : -5;
      if (b.ph === 1) { if (right) r = R.up; else l = L.up; }
      if (b.ph === 2 || b.ph === 3) {
        if (right) r = R.hit; else { l = L.hit; hatDrop = 5; gazeY = 5; }
      }
    }
    if (b && b.seg === 'heavy') {
      if (b.ph === 1) { l = L.high; r = R.high; squash = -5; tool.up = true; }
      if (b.ph === 2 || b.ph === 3) { l = L.hit; r = R.hit; squash = 5; hatDrop = 5; eyes = 'closed'; tool.crash = b.ph === 2; }
    }
    if (closedAt(42)) eyes = 'closed';
    // 画出来的左上角换回姿势坐标：左手 +10、右手 −10，都 −5
    return { squash, hatDrop, eyes, gazeX, gazeY, hands: [{ x: l[0] + 10, y: l[1] - 5 }, { x: r[0] - 10, y: r[1] - 5 }], tool };
  },

  paint(ctx, p, i) {
    ctx.props.rect(DX + 5, HEAD_Y, 30, 5, 'earWhite', 'drum-head');
    for (const [ch, color] of DRUM_COLORS) ctx.props.pattern(only(ch), DX, HEAD_Y, color, 5);
    // 镲：杆、镲顶、镲片；砸到的那一帧镲片左半边沉 5、右半边翘 5
    const t = p.tool.crash ? 5 : 0;
    ctx.props.rect(255, CYMBAL_Y + 5, 5, 40, 'grey', 'stand');
    ctx.props.rect(255, CYMBAL_Y - 5, 5, 5, 'gold', 'cymbal-top');
    ctx.props.rect(CYMBAL_X, CYMBAL_Y + t, 25, 5, 'gold', 'cymbal');
    ctx.props.rect(CYMBAL_X + 25, CYMBAL_Y - t, 20, 5, 'gold');
    const [l, r] = ctx.hands;
    if (p.tool.up) {
      // 举高：两根鼓棒竖在手上头三格
      ctx.props.rect(l.x + 5, l.y - 15, 5, 15, 'leatherLight', 'stick-left');
      ctx.props.rect(r.x + 10, r.y - 15, 5, 15, 'leatherLight', 'stick-right');
    } else {
      const [lx, ly] = tipL(l), [rx, ry] = tipR(r);
      ctx.props.pattern(['01', '10'], lx, ly - 5, 'leatherLight', 5, 'stick-left');
      ctx.props.pattern(['10', '01'], rx - 5, ry - 5, 'leatherLight', 5, 'stick-right');
    }
    // 重击那一帧镲片右上迸三道闪光（gold）：都在右手和鼓棒的右边、帽子够不着的地方（睡帽绒球最右到 230）
    if (p.tool.crash) FLASH.forEach(([x, y, w, h], n) => ctx.effects.rect(x, y, w, h, 'gold', `flash-${n + 1}`));
  },

  check: {
    // 这一支自己的四条（穿着衣服也查）：
    //   一、鼓、镲、鼓棒、闪光一粒都不压在帽子层上（effects 在最上层；第一批大笑泪珠那条教训）；
    //   二、两只手一粒都不压在帽子上——睡帽的绒球就吊在右手上头，举牌那一对就是在这儿被抓到过；
    //   三、鼓面、镲片整块露着；
    //   四、beatFrames 就是棒尖刚落到鼓面 / 镲片那一行的那几帧
    verify(i, { layers, shown, pose }) {
      const out = [];
      let onHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.props[k] || layers.effects[k] || layers.lettering[k]) onHat++;
        if (layers['hand-left'][k] || layers['hand-right'][k]) handOnHat++;
      }
      if (onHat) out.push(`鼓、镲、鼓棒或闪光压在帽子上 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压在帽子上 ${handOnHat} 个像素`);
      if (shown('drum-head') !== 150) out.push(`鼓面只露出 ${shown('drum-head')}/150`);
      if (shown('cymbal') !== 125) out.push(`镲片只露出 ${shown('cymbal')}/125`);
      // 棒尖落在鼓面 / 镲片那一行上（举高的帧鼓棒竖着，不算）
      const hits = pp => pp.tool.up ? [false, false] : [tipL(pp.hands[0])[1] === HEAD_Y, tipR(pp.hands[1])[1] === CYMBAL_Y];
      const now = hits(pose), before = hits(require('../motion.cjs').pose(module.exports.id, (i + 44) % 45));
      const touch = (now[0] && !before[0]) || (now[1] && !before[1]);
      if (touch !== module.exports.beatFrames.includes(i)) out.push(touch ? `第 ${i} 帧棒尖刚落下，beatFrames 里却没有它` : `第 ${i} 帧登记在 beatFrames 里，可没有一根棒尖在这一帧落下`);
      return out;
    }
  }
};
