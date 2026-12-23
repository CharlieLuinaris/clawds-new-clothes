// clawds-new-clothes · states/strings-playing.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 拉小提琴：弦乐轨在响的时候，他夹一把小提琴、右爪运弓。第二批（乐器那一批）。
//
// 姿势：一把小提琴斜靠在他左边（琴头朝左上、琴身在左下挨着身子左缘，像乡村提琴手那样抵在胸前），左手在琴颈上托着；
// 右手（画面右边那只，这个仓的左右都按画面说）捏着弓根，弓横着从右手一直伸到琴身上、搭在琴码上头那一格，左右来回拉。
// 身子往琴那边探 5（dx −5、脚钉着不动），眼睛也往琴那边看（gazeX −5）——脚、身子一级一级错开 5，不用 lean。
// 70pt 下靠两样读出来：左边一把斜着的琴（琴头一个深色的勾、琴身 leatherLight 的葫芦形描一圈 hatRim），和一根穿过马甲那一行的长弓在左右滑。
// 第一稿琴身没有边、琴头只有 10×10 一小块：30pt 下琴和帽檐左尖、身子糊成一块棕，按 30 / 48pt 看八支里它最难认出是什么乐器。
// 现在琴身朝外那一圈（上沿、右沿、底）换成 hatRim——和钢琴琴身顶上那一道亮边同一个办法，深底上提一道边、纸上压一道边，
// 琴的葫芦形从身子和马甲旁边分出来；琴头往左上多长一格成一个勾（25–40 × 198–213），在帽檐外头站得出来。
//
// 琴为什么斜、弓为什么横在马甲那一行：琴要是横着（第一稿），70pt 下是一把吉他或者一杆枪；斜过来、琴头朝左上，才是小提琴图标那个剪影。
// 弓要碰到琴弦就得横穿身子：穿在眼睛那一行会挡眼睛，穿在眼睛正下方（233–243）是一条横线——脸底下一道横线就是嘴；
// 所以琴往下放、弓走在马甲上（248–253），grey 的弓压在 leatherLight 的马甲上、深底上、纸色浅底上都看得见。
// 琴的颜色：琴身 leatherLight、琴头 leather、指板 ink、音孔 leatherDark、琴码 paperEdge，都是 19 色里的，不补色、不出红。
//
// 两段（segments，各自循环）：
//   long     0–24：长音，弓慢慢拉到底再推回来——右手每两帧挪 5，从 220 拉到 190（右手画出来的左上角），再推回 220；
//                  半眼、帽子沉 5，拉得入神；第 24 帧和第 0 帧逐像素全等。左上一颗 gold 音符慢慢往上飘。
//   staccato 24–44：顿弓，短促来回——右手一帧挪 10（全片一帧到位的大步），停一帧，再一帧挪回来；
//                  睁眼看着琴，每一弓身子跟着顿一下（压 5）；每一弓那一帧在琴头上方冒一粒 gold 的顿音点，左右两个位置轮着；
//                  第 44 帧回到长音起头的样子（半眼、音符），和第 24 帧逐像素全等，循环放时接缝那两帧像换一口气。
// 这一支不另外眨眼：长音段本来就是半眼，顿弓段每帧都在动，没有一段干站着的地方（这一批的眨眼起点各错开，它不占一个）。
//
// 复用：探身子、脚钉住是歪头疑惑的三层错开；帽子沉 5 配半眼是举❌牌的死鱼眼那一档（这里是入神）；音符是弹琴那一颗；
// 顿一下压 5 是打字落键那一下。
//
// 表情包定帧第 6 帧：长音拉到一半，弓斜穿过身子、半眼入神、左上一颗音符——「在拉琴」。首帧（静图）是长音的起头：弓推到最右、半眼。
//
// beatFrames 为什么是这几帧：弓换向的那一下就是一个音的起头。按「弓往新方向动的第一帧」算：
// long 是 1（推到最右之后第一帧往左拉）和 13（拉到最左之后第一帧往回推），staccato 是 25、27、29……43 这十下，每一下都是新方向的一弓。
// verify 逐帧核：这一帧右手挪了，而且挪的方向和上一次挪的方向相反——就是这几帧，一帧不多一帧不少。
const ROWS = [
  'SS.......',
  'SN.......',
  '.NN......',
  '..N......',
  '..HNH....',
  '.HBNBH...',
  '.BBNBBH..',
  '..BFNFH..',
  '..BBBNBH.',
  '..BBBBNBH',
  '...BBRRRH',
  '...BBBBBH',
  '....BBHH.'
];
// 琴：S 琴头、N 指板（琴弦）、B 琴身、H 琴身的边（hatRim）、F 音孔、R 琴码；左上角放在 (30, 203)，琴身右缘到 75，和探过来的身子左缘（85）空一格——
// 贴上去的话 leatherLight 的琴身和马甲连成一块，70pt 下琴就没了
const VX = 30, VY = 203;
const only = ch => ROWS.map(r => [...r].map(c => (c === ch ? '1' : '0')).join(''));
const VIOLIN_COLORS = [['B', 'leatherLight'], ['H', 'hatRim'], ['S', 'leather'], ['N', 'ink'], ['F', 'leatherDark'], ['R', 'paperEdge']];
// 弓：右手画出来的左上角往右 20 是弓根（ink 的弓根块压在手上），弓杆 grey 往左伸 BOW_LEN；右手在 190 时弓尖到 20，在 220 时到 50——一直搭在琴码上头（55–70）
const BOW_Y = 248, BOW_LEN = 190;
const BRIDGE = [VX + 25, VX + 40];   // 琴码那三格的左右边
// 右手画出来的左上角 x
function pawX(i) {
  if (i <= 12) return 220 - 5 * Math.ceil(i / 2);
  if (i <= 24) return 190 + 5 * Math.ceil((i - 12) / 2);
  const k = i - 24;
  return Math.floor((k + 1) / 2) % 2 ? 210 : 220;
}
const STACCATO = Array.from({ length: 10 }, (_, n) => 25 + 2 * n);
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
const cells = rows => rows.join('').split('').filter(c => c === '1').length * 25;

module.exports = {
  id: 'strings-playing',
  label: '拉小提琴',
  frames: 45,
  ms: [70, 60, 70],
  group: 'prop',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 长音起头（静图）/ 拉到一半（表情包）/ 拉到最左 / 推回一半 / 顿弓：往左、停、往右、停
  keyframes: [0, 6, 12, 18, 25, 26, 27, 28],
  stickerFrame: 6,
  segments: [{ id: 'long', from: 0, to: 24, loop: true }, { id: 'staccato', from: 24, to: 44, loop: true }],
  beatFrames: [1, 13, ...STACCATO],

  pose(i) {
    // 第 44 帧顿弓拉完、又回到长音的样子（半眼、帽子沉 5、音符回原处），和第 24、0 帧逐像素全等：顿弓段循环放时接缝那两帧是一口气
    const long = i <= 24 || i === 44, jab = STACCATO.includes(i);
    return {
      dx: -5,
      footOffsets: [5, 5, 5, 5],
      squash: jab ? 5 : 0,
      eyes: long ? 'half' : 'open',
      hatDrop: long ? 5 : 0,
      gazeX: -5,
      // 左手托在琴颈上（画出来 45–65 × 208–228，琴颈从手上斜穿过去）；右手捏着弓根，画出来 (pawX, 238)
      hands: [{ x: 55, y: 203 }, { x: pawX(i) - 10, y: BOW_Y - 15 }]
    };
  },

  paint(ctx, p, i) {
    for (const [ch, color] of VIOLIN_COLORS) ctx.props.pattern(only(ch), VX, VY, color, 5, ch === 'B' ? 'violin' : null);
    // 琴头单独记两块（点阵带 tag 记的是整个点阵的外框，数不准琴头自己露了多少）：原来那一格 10×5，和往左上多长出来的那一个勾
    ctx.props.rect(VX, VY, 10, 5, 'leather', 'scroll');
    ctx.props.rect(VX - 5, VY - 5, 10, 5, 'leather', 'scroll-curl');
    ctx.props.rect(VX - 5, VY, 5, 5, 'leather');
    const h = ctx.hands[1];
    ctx.props.rect(h.x + 20 - BOW_LEN, BOW_Y, BOW_LEN, 5, 'grey', 'bow');
    ctx.props.rect(h.x + 5, BOW_Y - 5, 10, 5, 'ink', 'frog');
    // 长音：左上一颗音符每 6 帧往上飘 5，24 帧飘四格回原处；顿弓：每一弓那一帧在琴头上方冒一粒顿音点，两个位置轮着（第 44 帧没有，和第 24 帧全等）
    // 音符在琴头左上（x 10 起；琴头长出那个勾以后，原来 x 20 的音符最底下那一格会压在勾上）
    if (i <= 24 || i === 44) ctx.effects.pattern(NOTE, 10, 180 - 5 * (i === 44 ? 0 : Math.floor((i % 24) / 6)), 'gold', 5, 'note');
    else {
      const n = STACCATO.indexOf(i);
      if (n >= 0) ctx.effects.rect(n % 2 ? 50 : 30, n % 2 ? 175 : 185, 10, 10, 'gold', 'dot');
    }
  },

  check: {
    // 这一支自己的四条（穿着衣服也查）：
    //   一、音符、顿音点一粒都不落在帽子层上（effects 在最上层）；琴和弓在头顶以上一个像素都不碰帽子——
    //       头顶以下只有风雪帽的左护耳够得着（顿一下压 5 时垂到 248），护耳尖在琴后面，被琴身挡住一角是对的；
    //   二、琴头和弓整块露着（弓杆被谁压了，70pt 下就只剩右手一块）；
    //   三、弓一直搭在琴上：弓尖在琴码左边、弓根在琴码右边；
    //   四、beatFrames 正好是弓往新方向动的第一帧
    verify(i, { layers, meta, shown, part, pose }) {
      const out = [];
      const headTop = Math.round(meta.body.y);
      let fxOnHat = 0, onHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.effects[k]) fxOnHat++;
        if ((layers.props[k] || layers.lettering[k]) && Math.floor((k - 3) / 4 / 300) < headTop) onHat++;
      }
      if (fxOnHat) out.push(`音符或顿音点落在帽子上 ${fxOnHat} 个像素`);
      if (onHat) out.push(`琴或弓压到头顶以上的帽子 ${onHat} 个像素`);
      if (shown('scroll') !== 50 || shown('scroll-curl') !== 50) out.push(`琴头只露出 ${shown('scroll')}/50、${shown('scroll-curl')}/50`);
      const bow = part('bow');
      if (shown('bow') !== BOW_LEN * 5) out.push(`弓杆只露出 ${shown('bow')}/${BOW_LEN * 5}`);
      if (bow && !(bow.x < BRIDGE[0] && bow.x + bow.w > BRIDGE[1])) out.push(`弓没搭在琴码上：弓 ${bow.x}–${bow.x + bow.w}`);
      const x = n => require('../motion.cjs').pose(module.exports.id, (n + 45) % 45).hands[1].x;
      let last = 0;
      for (let n = i - 1; n > i - 45 && !last; n--) last = Math.sign(x(n) - x(n - 1));
      const now = Math.sign(pose.hands[1].x - x(i - 1)), turn = now !== 0 && now !== last;
      if (turn !== module.exports.beatFrames.includes(i)) out.push(turn ? `第 ${i} 帧弓换了方向，beatFrames 里却没有它` : `第 ${i} 帧登记在 beatFrames 里，可弓没在这一帧换向`);
      return out;
    }
  }
};
