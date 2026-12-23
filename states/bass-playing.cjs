// clawds-new-clothes · states/bass-playing.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 拨低音提琴：低音轨在响的时候，他抱着一把比他还高的低音提琴，一下一下拨弦，拨一下身子一沉。第二批（乐器那一批）。
//
// 姿势：低音提琴立在他左边（尾柱点在地上 273，琴头顶到 103，比他的帽顶 168 还高出一大截），他往琴那边探 5（脚钉着），
// 左手举高握着琴颈（画出来 55–75 × 178–198，琴颈从手底下穿过去），右手绕到琴身前面拨弦：
// 搭在弦上（预备）→ 一帧往右一勾放开（拨）→ 停一帧 → 回到弦旁边。拨的那一下身子一帧压 10、帽子跟着沉 5、闭眼，
// 下一帧回 5，再下一帧回正——「拨一下身子一沉」；弦边上冒 gold 的颤线，琴的左上方冒一颗音符往上飘。
// 70pt 下靠两样读出来：身边立着一个比他高的大葫芦（深棕的琴身、一根长琴颈、顶上一个浅色琴头），和拨弦那一下整个人往下一沉。
//
// 琴为什么画在 paper 层：琴在他身侧、被他抱着，身子贴着琴身右缘、帽檐左尖压在琴肩上才是「抱」；更要紧的是两只手——手的层在 paper 之上、props 之下，
// 画在 props 层的话握琴颈、拨弦的手会被琴整个盖住（第一稿就是这样，拨弦的手藏在琴后面看不见）。
// 颜色：琴身 leather——第一稿用 leatherLight，琴身右缘挨着马甲（也是 leatherLight），70pt 下琴和马甲连成一大块棕；暗一档就分开了，
// 深底上照样看得见。琴颈一半 leatherLight 一半 ink（指板）、琴头 leatherLight（深底上「比他高」的那一截靠这两样亮色撑着），
// 音孔 leatherDark、琴码 paperEdge、拉弦板 ink、尾柱 grey——全是 19 色，不补色、不出红。
//
// 节拍：45 帧拨五下，每 9 帧一下，拨在 4、13、22、31、40；每一下：预备（手搭在弦上，前一帧）→ 拨（手往右 15、压 10、闭眼）→
// 压 5、还闭着眼 → 回正。27–28 眨一下眼（这一批的眨眼起点各错开）。五下拨完第 44 帧接回 0，整圈就是一段，不另分段：
// 接入方按 bpm 步进的时候直接把这五下对到拍子上。
//
// 复用：探身子、脚钉住是歪头疑惑的三层错开；拨完身子一沉是打电话点头的压 5 加深到 10；颤线是摇铃那两道金线竖过来；
// 音符是弹琴那一颗；举高握着的手是挥手那只举过头的手往下收了一截。
//
// 表情包定帧第 4 帧：第一下拨出去——闭眼、整个人一沉、弦边两道颤线、音符刚冒头。首帧（静图）是两只手都在琴上、睁眼看着琴。
//
// beatFrames 为什么是这几帧：拨弦的声音在手指放开弦的那一下，就是右手从弦上一帧往右勾开的那一帧（4、13、22、31、40）。
// verify 逐帧核：右手比上一帧往右挪了 15 的就是这五帧，一帧不多一帧不少；这五帧身子都压到 10。
// 琴连同握琴颈的左手整个在 x 30 起（第一稿 35）：左手原来画在 60–79 × 178–197，穿风雪帽时右边 5 列咬进兜帽左缘
// （75–79 × 183–197，在头顶 208 以上，是帽子本体，不是护耳），45 帧里 40 帧各 75 个像素、拨完那几帧 25 个。
// 光把手往左挪 5 会盖住琴颈亮的那一半，所以琴、手、颤线、音符一起左移 5，手右缘停在 74，离帽框左缘 75 空出来
const NECK_TOP = 103, BODY_TOP = 193, BX = 30;
// 琴身（11 格宽 × 15 格高，左上角 (30, 193)）：B 琴身、N 琴弦、F 音孔、R 琴码、T 拉弦板、E 尾柱
const BODY = [
  '....BBB....',
  '..BBBNBBB..',
  '.BBBBNBBBB.',
  '.BBBBNBBBB.',
  '..BBBNBBB..',
  '...BBNBB...',
  '..BFBNBFB..',
  '.BBFBNBFBB.',
  'BBBFBNBFBBB',
  'BBBBRRRBBBB',
  'BBBBBTBBBBB',
  'BBBBBTBBBBB',
  '.BBBBTBBBB.',
  '..BBBBBBB..',
  '....BBB....',
  '.....E.....'
];
const only = ch => BODY.map(r => [...r].map(c => (c === ch ? '1' : '0')).join(''));
const BASS_COLORS = [['B', 'leather'], ['N', 'ink'], ['F', 'leatherDark'], ['R', 'paperEdge'], ['T', 'ink'], ['E', 'grey']];
const PLUCKS = [4, 13, 22, 31, 40];
// 右手画出来的左上角 x：歇着 60（挨着琴弦 55–60 的右边）、预备 50（搭在弦上）、拨 65（勾开，停在弦右边 5）。
// 三处都在身子左缘 85 以左，整只手落在琴上：第一稿是 70 / 60 / 75，拨的那两帧手画在 75–94、歇着的帧画在 70–89，
// 右边那 10 列（歇着 5 列）叠在脸左缘的皮肤上，同一个 skin，皮肤叠皮肤整块看不见——30 / 48 / 70pt 下拨弦那只手
// 只像脸左边鼓出来一小块，偏偏那两帧就是 beatFrames。整组往左挪 10，拨那一下照样是一帧往右 15，
// 手右缘停在 84、贴着身子左缘，是一只按在琴上的爪子；verify 加一条「右手不叠在身子上」
const REST_X = 60, READY_X = 50, PLUCK_X = 65;
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
function phaseOf(i) {
  for (const f of PLUCKS) { const ph = i - f; if (ph >= -1 && ph <= 2) return ph; }
  return null;
}

module.exports = {
  id: 'bass-playing',
  label: '拨低音提琴',
  frames: 45,
  ms: [70, 60, 70],
  group: 'prop',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 静图 / 预备 / 拨（表情包）/ 一沉 / 第二下拨 / 眨眼 / 第四下拨 / 第五下拨
  keyframes: [0, 3, 4, 5, 13, 27, 31, 40],
  stickerFrame: 4,
  beatFrames: PLUCKS,

  pose(i, { closedAt }) {
    const ph = phaseOf(i);
    let squash = 0, hatDrop = 0, eyes = 'open', px = REST_X;
    if (ph === -1) px = READY_X;
    if (ph === 0) { px = PLUCK_X; squash = 10; hatDrop = 5; eyes = 'closed'; }
    if (ph === 1) { px = PLUCK_X; squash = 5; hatDrop = 5; eyes = 'closed'; }
    if (closedAt(27)) eyes = 'closed';
    return {
      dx: -5, footOffsets: [5, 5, 5, 5],
      squash, hatDrop, eyes, gazeX: -5,
      // 左手握着琴颈不跟身子沉（琴是立在地上的）；右手拨弦跟着身子沉
      hands: [{ x: 65, y: 173 }, { x: px - 10, y: 208 + squash }]
    };
  },

  paint(ctx, p, i) {
    const d = ctx.paper;
    d.rect(BX + 20, NECK_TOP, 10, 10, 'leatherLight', 'scroll');
    d.rect(BX + 20, NECK_TOP + 10, 5, BODY_TOP - NECK_TOP - 10, 'leatherLight', 'neck');
    d.rect(BX + 25, NECK_TOP + 10, 5, BODY_TOP - NECK_TOP - 10, 'ink');
    for (const [ch, color] of BASS_COLORS) d.pattern(only(ch), BX, BODY_TOP, color, 5, ch === 'B' ? 'bass' : null);
    const ph = phaseOf(i);
    // 颤线：拨的那一帧弦左边两道，下一帧往外挪 5 剩一道；全在琴弦左边（右边是拨弦的手）
    if (ph === 0) { ctx.effects.rect(45, 208, 5, 10, 'gold', 'buzz-1'); ctx.effects.rect(45, 223, 5, 10, 'gold', 'buzz-2'); }
    if (ph === 1) ctx.effects.rect(40, 213, 5, 15, 'gold', 'buzz-1');
    // 音符：拨的那一帧在琴的左上方冒出来，之后每 2 帧往上 5，下一下拨之前没了
    const k = PLUCKS.findIndex(f => i >= f && i < f + 8);
    if (k >= 0) ctx.effects.pattern(NOTE, 5, 175 - 5 * Math.floor((i - PLUCKS[k]) / 2), 'gold', 5, 'note');
  },

  check: {
    // 这一支自己的五条（穿着衣服也查）：
    //   一、颤线、音符一粒都不落在帽子层上；
    //   二、琴头、琴颈整根露着——琴在 paper 层，压在琴身上的有他的身子、帽檐左尖（头靠着琴）、两只手、颤线，这些都对；
    //       可琴头和那一截长琴颈是「比他高」的那一截，被谁挡了 70pt 下就只剩一个葫芦（琴颈的 ink 那一半被握着的左手压一截，量 leatherLight 那一半）；
    //   三、beatFrames 就是右手一帧往右勾开 15 的那几帧，而且这几帧身子压到 10；
    //   四、右手一个像素都不叠在身子上——它和脸是同一个 skin，叠上去那一块就看不见了（拨弦那一下尤其不能）；
    //   五、手一粒都不压在头顶以上的帽子上——握琴颈的左手举在帽子左边，穿风雪帽时兜帽左缘就在它右边（这一条第一稿漏了，
    //       别的七支都查了手，就这支只查了 effects / props / lettering，左手咬进兜帽 check-art 还是 0 条）；
    //       头顶以下只有风雪帽的护耳，拨弦的右手叠在左护耳上，和待机时手叠着护耳一样，不算
    verify(i, { layers, meta, shown, pose }) {
      const out = [], headTop = Math.round(meta.body.y);
      let fxOnHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.effects[k] || layers.props[k] || layers.lettering[k]) fxOnHat++;
        if ((layers['hand-left'][k] || layers['hand-right'][k]) && Math.floor((k - 3) / 4 / 300) < headTop) handOnHat++;
      }
      if (fxOnHat) out.push(`颤线或音符落在帽子上 ${fxOnHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (shown('scroll') !== 100) out.push(`琴头只露出 ${shown('scroll')}/100`);
      if (shown('neck') !== 5 * (BODY_TOP - NECK_TOP - 10)) out.push(`琴颈只露出 ${shown('neck')}/${5 * (BODY_TOP - NECK_TOP - 10)}`);
      const x = n => require('../motion.cjs').pose(module.exports.id, (n + 45) % 45).hands[1].x;
      const pluck = pose.hands[1].x - x(i - 1) === PLUCK_X - READY_X;
      if (pluck !== module.exports.beatFrames.includes(i)) out.push(pluck ? `第 ${i} 帧右手勾开了弦，beatFrames 里却没有它` : `第 ${i} 帧登记在 beatFrames 里，可右手没在这一帧勾开`);
      if (pluck && pose.squash !== 10) out.push(`第 ${i} 帧拨弦，身子却没沉下去（压 ${pose.squash}）`);
      let handOnBody = 0;
      for (let k = 3; k < layers.body.length; k += 4) if (layers.body[k] && layers['hand-right'][k]) handOnBody++;
      if (handOnBody) out.push(`右手有 ${handOnBody} 个像素叠在身子上，和脸同色看不见`);
      return out;
    }
  }
};
