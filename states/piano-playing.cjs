// clawds-new-clothes · states/piano-playing.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 弹琴：曲子放起来的时候，他坐在小琴凳上弹。第二批（乐器那一批）的第一支。
//
// 姿势：坐在一张小琴凳上（整个人离地 10，jump −10），身前横一排小琴键，两只爪子搭在键面上，眼睛往下看着键；
// 琴凳在最底的 paper 层，从身子底下露出凳面和两条腿，悬着的四只脚在凳面前面；琴在 props 层挡住他的下半截。
// 70pt 下靠三样读出来：一排白底带黑缺口的键（黑键两个一组、三个一组）、键两头立着的两条灰琴腿、帽子跟着拍子一点一点。
//
// 琴怎么画：琴身 ink（漆黑），顶上一道 hatRim 描边——深底上 ink 看不见，学帽子用 hatRim 提一道亮边（states/README「深底看不见」那一条）；
// 键 earWhite，黑键是键面上半截 5×5 的 ink 缺口，按一个八度 14 格「1、3、7、9、11」的位置排，两个一组、三个一组看得出是琴键；
// 琴腿 hatRim 一直立到地上 273。琴整个比身子宽（55–245），两头各伸出去 35：一条白的横在脸底下会读成嘴（捧心比心第一版的教训），
// 比身子宽、两头有腿、顶上有一道亮边，读出来是一件家具；键面顶在 233，在眼睛那一格（208–228）底下 5，脸的正中留空。
// 不出红、不出粉：琴、凳、音符用的都是老伦敦 19 色（ink、hatRim、earWhite、leather、gold），这一支不补色。
//
// 爪子：两只手在身子两边（左 70–90、右 210–230，和待机同一列，手的内缘贴着身子），搭在键面上；
// 按下去手往下 5，下半截藏到琴身后面——手画在 props 底下，「按进键里」就是手被键挡住一截；抬起来往上 5（轻的）或 15（重的）。
// 手不压帽子：重的那一下抬到 198–218，帽檐在 186–193（身子拉长 5 时），中间空一格；睡帽的绒球在帽框右边外头 10 列，同样够不着。
//
// 两种力度（segments，各自能循环，接入方按这首歌这一段有多响挑一段放，按 bpm 逐帧步进）：
//   soft  0–20：指尖小幅，左右轮流，一拍五帧——空、抬 5、落（按进去 5）、按住、松开；触键在 2（左）、7（右）、12（左）、17（右）；
//               落下去那两帧帽子点一下（沉 5，眼睛往下看着键让得出来）。第 20 帧和第 0 帧逐像素全等。
//   loud 20–40：两只一起，一拍五帧——空、两只一起抬高 15（身子拉长 5、右脚往前一踢，像踩踏板）、砸下去（压 5、手按进去 10、闭眼）、按住、松开；
//               砸下去那一下帽子甩 10：第 1、3 拍往右，第 2、4 拍往左，松开那一帧回来一半——一帧到位的大步就是这一砸（手 25、身子 10、帽子 10）。
//               触键在 22、27、32、37。整段眼睛平视（不往下看），砸的那两帧闭眼；第 40 帧和第 20 帧逐像素全等。
//   41–44：弹完一段抬眼看她一下，42–43 眨眼（这一批八支的眨眼起点各错开，常接着放的 listening-sway 在 22）；44 接回 0。
//   整圈 0–44 是 GIF 用的：轻的一段、重的一段、看她一眼。
//
// 音符：右上一颗 gold 的八分音符（这一批自己画的，听音乐那两颗是引擎按 id 画的，借不来），每 5 帧往上飘 5，一段 20 帧飘四格再回原处；
// loud 段左上再多一颗。gold 不用 goldLight（第一批的教训：goldLight 贴到白底聊天、纸色浅底上看不见）。
// 两颗都在帽子够不着的地方：右边 x 245 起（帽子甩到右边 10 时帽框到 230、睡帽绒球到 240，再空一格），左边 x 35–55；verify 每帧穿四套衣服量。
//
// 复用：坐姿和琴凳跟 listening-sway 一个数都不差（那边改了这边跟着改）；按键「藏一截到琴身后面」是打字那排键的思路换成琴键；
// 帽子点头是打电话的「帽子沉 5」；砸下去帽子甩是晕乎乎的 hatShift；闭眼砸那一下是大笑落地的挤眼。
//
// 表情包定帧第 21 帧：loud 第一拍两只爪子高高举在键上、身子拉长、左右两颗音符——「要砸下去了」，30pt 下是方脑袋两边各举一只手、底下一排黑白键。
// 首帧（静图）是 soft 的空拍：两只爪子搭在键上、低头看键、右上一颗音符。
//
// beatFrames 为什么是这几帧：接入方按 bpm 逐帧步进，强拍要落在「爪子刚碰到键」的那一帧——就是每拍里手从抬着一帧落到按进去的那一帧，
// soft 2、7、12、17，loud 22、27、32、37，每段四下。verify 逐帧核：这八帧有一只手的底边按进了琴身（≥ 238），而且上一帧没有——
// 谁改了节拍没跟着改 beatFrames，这里会喊。
const SIT = -10;                                                // 坐在凳上，整个人离地 10（和 listening-sway 同一个数）
const REST = 208, SOFT_UP = 203, PRESS = 213, LOUD_UP = 193, SLAM = 218;   // 手的姿势 y（画出来再 +5）
const CASE_TOP = 228;                                           // 琴身顶边（hatRim 那一道）
const SOFT_HITS = [2, 7, 12, 17], LOUD_HITS = [22, 27, 32, 37];
// 第 i 帧在哪一段的第几拍、拍里第几帧（ph 0 空、1 抬、2 落、3 按住、4 松开）；20、40 是段的接口（和 0 全等），41–44 是看她一眼
function beatOf(i) {
  if (i < 20) { const k = Math.floor(i / 5); return { seg: 'soft', k, ph: i - 5 * k }; }
  if (i > 20 && i < 40) { const k = Math.floor((i - 20) / 5); return { seg: 'loud', k, ph: i - 20 - 5 * k }; }
  return null;
}
// 键：60–240，36 格；一个八度 14 格，黑键缺口落在 1、3、7、9、11（偏移 3 让两头对称）
const KEYS_X = 60, KEYS_W = 180;
const BLACK = [1, 3, 7, 9, 11];
const KEY_ROW = Array.from({ length: KEYS_W / 5 }, (_, c) => (BLACK.includes((c + 3) % 14) ? '1' : '0')).join('');
// 八分音符 20×25：音头在左下 2×2、符干、右上一面旗
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
const cells = rows => rows.join('').split('').filter(c => c === '1').length * 25;

module.exports = {
  id: 'piano-playing',
  label: '弹琴',
  frames: 45,
  ms: [70, 60, 70],
  group: 'prop',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 静图（soft 空拍）/ 抬 / 左手触键 / 右手触键 / loud 举高（表情包）/ 砸 / 松开帽子甩回一半 / 抬眼看她眨眼
  keyframes: [0, 1, 2, 7, 21, 22, 24, 42],
  stickerFrame: 21,
  segments: [{ id: 'soft', from: 0, to: 20, loop: true }, { id: 'loud', from: 20, to: 40, loop: true }],
  beatFrames: [...SOFT_HITS, ...LOUD_HITS],

  pose(i, { closedAt }) {
    const b = beatOf(i);
    const hands = [{ x: 80, y: REST }, { x: 200, y: REST }];
    let squash = 0, hatDrop = 0, hatShift = 0, gazeY = 5, eyes = 'open';
    const feet = [0, 0, 0, 0];
    if (b && b.seg === 'soft') {
      const h = hands[b.k % 2];
      if (b.ph === 1) h.y = SOFT_UP;
      if (b.ph === 2 || b.ph === 3) { h.y = PRESS; hatDrop = 5; }
    }
    if (b && b.seg === 'loud') {
      const side = b.k % 2 ? -1 : 1;
      gazeY = 0;
      if (b.ph === 1) { hands.forEach(h => { h.y = LOUD_UP; }); squash = -5; feet[3] = 5; }
      if (b.ph === 2 || b.ph === 3) { hands.forEach(h => { h.y = SLAM; }); squash = 5; hatDrop = 5; hatShift = 10 * side; eyes = 'closed'; }
      if (b.ph === 4) hatShift = 5 * side;
    }
    if (i >= 41 && i <= 43) gazeY = -5;
    if (i === 44) gazeY = 0;
    if (closedAt(42)) eyes = 'closed';
    return { jump: SIT, squash, hatDrop, hatShift, gazeY, eyes, hands, feet };
  },

  paint(ctx, p, i) {
    // 琴凳（paper 层，在身子和脚后面）：凳面 85–215 × 253–258、两条腿到地上——和 listening-sway 一模一样
    ctx.paper.rect(85, 253, 130, 5, 'leather', 'stool');
    ctx.paper.rect(90, 258, 5, 15, 'leather');
    ctx.paper.rect(205, 258, 5, 15, 'leather');
    // 琴：琴身 55–245 × 228–248（顶一道 hatRim），键 60–240 × 233–243，两条腿 hatRim 立到地上
    ctx.props.rect(KEYS_X - 5, CASE_TOP, KEYS_W + 10, 20, 'ink', 'case');
    ctx.props.rect(KEYS_X - 5, CASE_TOP, KEYS_W + 10, 5, 'hatRim');
    ctx.props.rect(KEYS_X, CASE_TOP + 5, KEYS_W, 10, 'earWhite', 'keys');
    ctx.props.pattern([KEY_ROW], KEYS_X, CASE_TOP + 5, 'ink', 5);
    ctx.props.rect(KEYS_X - 5, CASE_TOP + 20, 5, 25, 'hatRim', 'leg-left');
    ctx.props.rect(KEYS_X + KEYS_W, CASE_TOP + 20, 5, 25, 'hatRim', 'leg-right');
    // 音符：一段 20 帧里每 5 帧往上飘 5，飘四格回原处（第 20、40 帧和第 0 帧同一个位置）；41–44 停在原处
    const rise = i <= 40 ? 5 * Math.floor((i % 20) / 5) : 0;
    ctx.effects.pattern(NOTE, 245, 175 - rise, 'gold', 5, 'note');
    if (i > 20 && i < 40) ctx.effects.pattern(NOTE, 35, 185 - rise, 'gold', 5, 'note-loud');
  },

  check: {
    // 整支坐在凳上离地 10，四只脚悬在凳面前面：每一帧都登记
    airborne: [[0, 44]],
    // 这一支自己的四条，穿着衣服也查（check-art --outfit、--preview --outfit 都跑 verify）：
    //   一、音符一粒都不落在帽子层上（effects 在最上层，压上去就是帽子上多一块色；第一批大笑泪珠那条教训），
    //       琴在头顶以上一个像素都不碰帽子——头顶以下只有风雪帽的两片护耳够得着（垂到帽框下 35），护耳尖本来就在琴后面，被琴身挡住是对的；
    //   二、手一粒都不压在头顶以上的帽子上（重的那一下手举得最高）；
    //   三、键、两条琴腿、音符整块露着；
    //   四、beatFrames 就是「手刚按进琴身」的那几帧：这一帧有一只手的底边过了键面（≥ 238），上一帧没有
    verify(i, { layers, meta, shown, pose }) {
      const out = [], W = 300, headTop = Math.round(meta.body.y);
      let fxOnHat = 0, onHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        const above = Math.floor((k - 3) / 4 / W) < headTop;
        if (layers.effects[k]) fxOnHat++;
        if ((layers.props[k] || layers.lettering[k]) && above) onHat++;
        if ((layers['hand-left'][k] || layers['hand-right'][k]) && above) handOnHat++;
      }
      if (fxOnHat) out.push(`音符落在帽子上 ${fxOnHat} 个像素`);
      if (onHat) out.push(`琴压到头顶以上的帽子 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (shown('keys') !== KEYS_W * 10) out.push(`键只露出 ${shown('keys')}/${KEYS_W * 10}`);
      for (const tag of ['leg-left', 'leg-right']) if (shown(tag) !== 125) out.push(`${tag} 只露出 ${shown(tag)}/125`);
      if (shown('note') !== cells(NOTE)) out.push(`音符只露出 ${shown('note')}/${cells(NOTE)}`);
      // pose 是收尾之后的姿势（手的 y 已经是画出来的左上角）；上一帧从 motion.cjs 现算，和引擎同一条路
      const pressed = pp => pp.hands.some(h => h.y + 20 >= CASE_TOP + 10);
      const prev = require('../motion.cjs').pose(module.exports.id, (i + 44) % 45);
      const touch = pressed(pose) && !pressed(prev), listed = module.exports.beatFrames.includes(i);
      if (touch !== listed) out.push(listed ? `第 ${i} 帧登记在 beatFrames 里，可这一帧手没有刚按进键` : `第 ${i} 帧手刚按进键，beatFrames 里却没有它`);
      return out;
    }
  }
};
