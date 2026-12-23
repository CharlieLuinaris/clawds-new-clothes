// clawds-new-clothes · states/composing.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 伏案写谱：曲子还在写的那一阵，他伏在桌前、捏一支羽毛笔往五线谱上一个一个写音，
// 写几笔就抬头想一下。第二批（乐器那一批）；是写信（writing）的变体。
//
// 姿势：身前一张小书桌（桌面横在马甲下沿 85–275 × 253–263），桌子右头立着一块谱板（paper 层：leather 板框、paper 谱纸，
// 225–270 × 203–253），谱纸上五根 grey 线、一根 5、隔 5；右手捏一支羽毛笔——笔尖 ink 一格在手的右下角、白羽毛从手的右上角往上翘两格，
// 笔尖落在哪儿，那儿就长出一个音（ink 音头 5×5、往上一根符干）。左手按在桌上（和写信按着纸的那只手同一个位置）。
// 写的时候身子压 5 伏下去、眼睛往右看着谱；想的时候坐直、抬眼、羽毛笔举到帽檐右边外头，右上冒一颗 gold 音符——想到了。
// 70pt 下靠三样读出来：右边一块有五道横线的板、板上一个一个冒出来的黑音符、手上那一撮白羽毛。
//
// 谱纸为什么竖在右边、不像写信那样平放在身前：五线谱一根线 5、隔 5，五根就要 45 高；身前从眼睛底下到地上只有 35–40，
// 放不下，而且一张纸横在脸底下会读成嘴（捧心比心第一版的教训）。竖在右边的板上，五根线一根不少；
// 谱板画在 paper 层，帽子、包、手都压在它上面——写字的手本来就该在纸上头，睡帽的绒球垂下来也只是挡住板框的一角，不是纸压帽子。
// 右手为什么不越过 235：写的三个音在 235、245、255，手跟着笔尖走到最远 235–255，离身子 25；再往外就是一只飘着的手了。
// 颜色：leather、paper、grey、ink、earWhite、gold 都是 19 色，不补色、不出红。
//
// 复用：桌子的位置、按着的左手、伏下去看纸、「写一笔停一帧」的节拍、写完抬眼，都抄自 motion.cjs 的 writing（对到 5 格上：
// 桌子 86–214 × 251–263 → 85–215 × 253–263，左手 (96, 234) → (95, 233)；老的一行不动，这里没有逐像素契约，那边改了这边不用跟）；
// 笔尖写出来的东西一笔一笔留在纸上，也是写信那两行短划的办法；想到了冒出来的音符是弹琴那一颗。
//
// 节拍（45 帧，不跟拍）：
//   0–3   笔停在第三个音的位置上（前两个已经写好），伏着看谱——首帧（静图）
//   4     落笔，第三个音长出来；5–6 停着；7–8 提笔
//   9–16  抬头想：坐直、抬眼，羽毛笔举到帽檐右边外头；12–13 闭眼想一下；14 起右上冒出一颗音符——想到了
//   17    一帧伏回谱上（全片一帧到位的大步：手从 THINK (230, 188) 跨到 TURN (240, 233)，横 10、竖 45；身子 5），手按到谱纸右边要翻页；18 翻过去，三个音都没了
//   19–21 笔挪到第一个音的位置；22 写第一个；23–24 停；25–26 挪到第二个；27 写第二个；28–29 停；30–31 提笔
//   32–38 再想一下：手还在谱上，抬眼往上看，羽毛笔轻轻点两下（34、36）
//   39    提着笔挪回第三个音；40–44 停在那儿，第 44 帧和第 0 帧逐像素全等（40–3 连着 8 帧一样，没过 9）
// 眨眼就是 12–13 那一下（这一批的眨眼起点各错开）。
//
// 表情包定帧第 15 帧：坐直、抬眼、羽毛笔举着、右上一颗 gold 音符——「想到了一句」；首帧是伏在谱前、笔停在纸上。
//
// beatFrames 写 []：写谱不跟放着的那首歌的拍子走，接入方放它的时候不按 bpm 步进，原样循环放（这个键写成空表，接入方不用猜）。
const SHEET = { x: 225, y: 203, w: 45, h: 50 };
const LINES = [208, 218, 228, 238, 248];
// 一页三个音：音头左上角
const NOTES = [[235, 238], [245, 228], [255, 223]];
// 右手画出来的左上角 = 笔尖（手的右下角那一格）往左 20、往上 15
const pawFor = ([x, y]) => [x - 20, y - 15];
const THINK = [230, 188];      // 想的时候羽毛笔举到帽檐右边外头（睡帽绒球的右边）
const TURN = [240, 233];       // 翻页：手按在谱纸右边
// 这一帧纸上有几个音（按写的顺序：第一个、第二个、第三个）：第 4 帧写出第三个，18 翻页清空，22 写第一个，27 写第二个
function written(i) {
  if (i < 4) return 2;
  if (i < 18) return 3;
  if (i < 22) return 0;
  if (i < 27) return 1;
  return 2;
}
// 这一帧右手（画出来的左上角）在哪
function pawAt(i) {
  if (i >= 9 && i <= 16) return THINK;
  if (i === 17 || i === 18) return TURN;
  if (i >= 19 && i <= 24) return pawFor(NOTES[0]);
  if (i >= 25 && i <= 38) return pawFor(NOTES[1]);
  return pawFor(NOTES[2]);
}
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
// 比 paper 高、可能挡住谱线的层；手和 props 放行——props 在谱线那几行上只有羽毛笔（书桌在 253 以下），握着笔写字本来就压在线上
const ORDER_ABOVE = ['body', 'costume', 'strap', 'strap-chain', 'eyes', 'hat', 'bag', 'letter', 'wax-seal', 'feet-1', 'feet-2', 'feet-3', 'feet-4', 'lettering', 'effects'];

module.exports = {
  id: 'composing',
  label: '伏案写谱',
  frames: 45,
  ms: [70, 60, 70],
  group: 'core',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 静图 / 写出第三个音 / 抬头想 / 想到了（表情包）/ 伏回去翻页 / 写第一个 / 写第二个 / 再想一下
  keyframes: [0, 4, 9, 15, 17, 22, 27, 34],
  stickerFrame: 15,
  beatFrames: [],

  pose(i, { closedAt }) {
    const think = i >= 9 && i <= 16, ponder = i >= 32 && i <= 38;
    let [px, py] = pawAt(i);
    if (i === 7 || i === 8 || i === 30 || i === 31 || i === 39) py -= 5;   // 提笔（39 是从第二个音挪回第三个音的半路）
    if (i === 34 || i === 36) py -= 5;                                // 再想一下时笔尖轻点两下
    return {
      squash: think ? 0 : 5,
      gazeX: think ? 5 : ponder ? 0 : 5,
      gazeY: think || ponder ? -5 : 0,
      eyes: closedAt(12) ? 'closed' : 'open',
      // 左手按在桌上（抄 writing 的左手，对到格子上）；右手画出来的左上角换回姿势坐标：x −10、y −5
      hands: [{ x: 95, y: 233 + (think ? 0 : 5), color: 'skinSide' }, { x: px - 10, y: py - 5 }],
      tool: { written: written(i), idea: think && i >= 14 }
    };
  },

  paint(ctx, p, i) {
    // 谱板和谱纸（paper 层）：板框 leather 比纸大一圈
    ctx.paper.rect(SHEET.x - 5, SHEET.y - 5, SHEET.w + 10, SHEET.h + 5, 'leather', 'board');
    ctx.paper.rect(SHEET.x, SHEET.y, SHEET.w, SHEET.h, 'paper', 'sheet');
    LINES.forEach((y, n) => ctx.paper.rect(SHEET.x + 5, y, SHEET.w - 10, 5, 'grey', `line-${n + 1}`));
    for (let n = 0; n < p.tool.written; n++) {
      const [x, y] = NOTES[n];
      ctx.paper.rect(x, y, 5, 5, 'ink', `note-${n + 1}`);
      ctx.paper.rect(x + 5, y - 10, 5, 15, 'ink');
    }
    // 书桌（props，在手之上）：桌面 leather、桌沿 leatherDark，两条腿立到地上
    ctx.props.rect(80, 253, 195, 5, 'leather', 'desk');
    ctx.props.rect(80, 258, 195, 5, 'leatherDark');
    ctx.props.rect(80, 263, 5, 10, 'leather', 'desk-leg-left');
    ctx.props.rect(270, 263, 5, 10, 'leather', 'desk-leg-right');
    // 羽毛笔：笔尖在右手右下角，白羽毛从右手右上角往上翘
    const h = ctx.hands[1];
    ctx.props.rect(h.x + 20, h.y + 15, 5, 5, 'ink', 'nib');
    ctx.props.pattern(['01', '11', '10'], h.x + 20, h.y - 15, 'earWhite', 5, 'quill');
    // 想到了：右上冒一颗音符
    if (p.tool.idea) ctx.effects.pattern(NOTE, 255, 150 - 5 * (i - 14), 'gold', 5, 'idea');
  },

  check: {
    // 这一支自己的三条（穿着衣服也查）：
    //   一、羽毛笔、书桌、音符一粒都不压在帽子层上，手一粒都不压在头顶以上的帽子上——举笔想的那几下手就在睡帽绒球右边；
    //   二、五根谱线一根不少：谱板在 paper 层，帽子、包、手都在它前面；写字的手和笔压在线上是对的，别的东西（帽子、包、特效）
    //       一个像素都不许挡住谱线——挡掉一截，70pt 下五根就数成四根了；
    //   三、写出来的音整颗露着（手挪开之后）：每个音头 25 个像素
    verify(i, { layers, meta, shown, pose }) {
      const out = [], headTop = Math.round(meta.body.y);
      let onHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.props[k] || layers.effects[k] || layers.lettering[k]) onHat++;
        if ((layers['hand-left'][k] || layers['hand-right'][k]) && Math.floor((k - 3) / 4 / 300) < headTop) handOnHat++;
      }
      if (onHat) out.push(`羽毛笔、书桌或音符压在帽子上 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      LINES.forEach((y, n) => {
        let blocked = 0;
        for (let yy = y; yy < y + 5; yy++) for (let xx = SHEET.x + 5; xx < SHEET.x + SHEET.w - 5; xx++) {
          const k = (yy * 300 + xx) * 4 + 3;
          if (!layers['hand-left'][k] && !layers['hand-right'][k] && ORDER_ABOVE.some(l => layers[l][k])) blocked++;
        }
        if (blocked) out.push(`第 ${n + 1} 根谱线被手和笔以外的东西挡住 ${blocked} 个像素`);
      });
      const r = pose.hands[1];
      for (let n = 1; n <= pose.tool.written; n++) {
        const [x, y] = NOTES[n - 1], under = x >= r.x && x < r.x + 20 && y >= r.y && y < r.y + 20;
        if (!under && shown(`note-${n}`) !== 25) out.push(`第 ${n} 个音只露出 ${shown(`note-${n}`)}/25`);
      }
      return out;
    }
  }
};
