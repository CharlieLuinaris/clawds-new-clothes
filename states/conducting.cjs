// clawds-new-clothes · states/conducting.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 指挥：放着的这一轨没有乐器可弹（或者一首歌刚开头、几轨一起进来）的时候，他站上台前的小指挥台，右手捏一根小棒按拍号挥。
// 第二批（乐器那一批）。
//
// 姿势：站在一个矮矮的指挥台上（paper 层，leather 台身、gold 台沿，85–215 × 263–273；整个人离地 10，四只脚踩在台面 263 上），
// 右手（画面右边那只）捏一根小指挥棒——棒从手的右上角斜着往右上伸四格（earWhite，右下垫一道 grey 的影子，握着的那一格 leather），按拍号走图形；
// 第一稿是三格、只有 5px 宽的一道白：70pt 下棒整根消失，只剩金点和指挥台那道金线，看着是「站在台上举着一只手」，认不出在指挥；
// 贴到白底聊天、纸色浅底上，白棒更是一点都看不见（表情包定帧就是举着棒的这一帧）。加长一格、垫一道 grey 影子成 10px 宽的一根：
// 深底上白的那一半亮，纸上、白底上 grey 那一半压得住，是一根有厚度的棒。
// 左手举在左边帽檐外头（60–80）。每一拍左手跟着往下点 5、帽子沉 5、低头看，棒在拍点往下点 10；每小节第一拍再加身子压 5——「起」。
// 第一稿只有第一拍有身子和帽子，别的拍点只是棒往下点 5 再折回，48pt 下不到 1pt，画面上能看出拍点的只剩棒尖后面那串金点；
// 现在每一拍都是整个人点一下头（帽子是全身最大的一块），第一拍再重一点。
// 棒尖后面拖两粒 gold（前两帧棒尖到过的地方，paper 层），走一圈就把拍子图形描出来：70pt 下棒和金点一起，看得出一根棒在画 4 拍的「下、里、外、上」。
//
// 拍子图形（右手画出来的左上角，按站在地上算，画的时候整个往上 10）：
//   four  0–20：0 顶上 → 3 落到最低（第 1 拍，下）→ 8 往里收到身子边上（第 2 拍）→ 13 甩到最外（第 3 拍）→ 18 往上（第 4 拍）→ 20 回到顶上；
//   three 20–35：20 顶上 → 23 下 → 28 外 → 33 上 → 35 顶上（3 拍没有「往里」那一下）；
//   two   35–43：35 顶上 → 37 下（两步落到底，2/4 比 4/4 利索）→ 41 往上走到一半再点一下 → 43 顶上；44 只给整圈 GIF 收尾。
// 三段首尾都是「棒举在顶上」那一个样子（0、20、35、43、44 逐像素全等），接入方换拍号就从顶上换段，接得上；整圈 0–44 是 GIF 用的，三种拍号各走一遍。
// 按拍步进时一段只放 from..to−1（段末那一帧和段首全等，放了就多走一帧），所以一拍几帧是「段长 ÷ 拍数」：
// four 20 帧 4 拍、three 15 帧 3 拍，一拍都是 5 帧；two 第一稿是 35–44，不重复的只有 9 帧，两拍分不匀（38→42 走 4 帧、42→38 走 5 帧），
// 按 bpm 匀速步进时第二拍总要抢或拖一帧。45 帧里三段一共只剩这么多帧，凑不出 10 帧，改成 8 帧（35–42 循环，43 回到顶上），
// 两拍各 4 帧——2/4 一拍比另外两种少一帧，接入方按段算「一拍几帧」，见 states/README 里 beatFrames 那一行。
// 顶上那一下右手在 230–250 × 168–188：睡帽的绒球吊在帽框右边外头 210–230，手和棒一直在 210 以右、绒球的下面或者右边，
// 往里收那一拍（210–230 × 203–228）也在绒球底下一格，左缘正好贴着身子右缘 210——第一稿收到 205，手的左边 5 列（100 个像素）
// 叠在同色的身子上，第 2 拍拍点那一帧手的内侧那条边没了；verify 加一条「右手不叠在身子上」。穿风雪帽时这一拍的手叠着右护耳，
// 和待机时手叠着护耳一样，在头顶以下，不算。verify 每帧穿四套衣服量手和棒压没压帽子（金点在 paper 层，帽子压在它上面）。
// 31–32 眨一下眼（3/4 那一段的第 2 拍和第 3 拍之间，这一批的眨眼起点各错开）。
//
// 复用：举着棒的手是挥手那只举过头的手；落拍时压 5、帽子沉 5 是打电话的点头；拖在棒尖后面的金点是摇铃那两道金线拆成一粒一粒；
// 指挥台是伸懒腰身下那条纸的思路——人底下垫一样东西，画在 paper 层。
//
// 表情包定帧第 0 帧：棒举在顶上、左手抬着、底下两粒金点刚从下面划上来——「预备——」，30pt 下是一个小人站在台上、右上一根棒一串金点。
// 首帧（静图）也是它。
//
// beatFrames 为什么是这几帧：指挥的每一拍落在「点」上（ictus），就是手往下（或平着）走进来、又折回去的那一帧：
// four 3、8、13、18，three 23、28、33，two 37、41。verify 逐帧核：前一步手往下或平着走、后一步折回来（两步的方向夹角过 90°）的帧，
// 就是这九帧；顶上那一下是从下往上走到头再落下，不是拍点，不算。
const LIFT = -10;   // 站在指挥台上
// 右手画出来的左上角（站在地上算）
const PATH = [
  [230, 178], [230, 193], [225, 213], [225, 228], [220, 218],     // 0–4   顶 → 1 下
  [215, 213], [210, 213], [210, 213], [210, 223], [215, 213],     // 5–9   2 往里（收到 210 贴着身子停一帧，再点下去 10）
  [225, 213], [235, 213], [240, 213], [245, 223], [240, 208],     // 10–14 3 往外（甩到最外点下去 10）
  [240, 198], [235, 193], [235, 193], [235, 203], [230, 188],     // 15–19 4 往上（停一帧，点下去 10）
  [230, 178], [230, 193], [225, 213], [225, 228], [230, 218],     // 20–24 三拍：顶 → 1 下
  [235, 213], [240, 213], [245, 213], [245, 223], [240, 208],     // 25–29 2 往外
  [240, 198], [235, 193], [235, 193], [235, 203], [230, 188],     // 30–34 3 往上
  [230, 178], [230, 203], [225, 228], [230, 213], [235, 198],     // 35–39 两拍：顶 → 1 下（两步到底）→ 往上弹
  [235, 193], [235, 203], [230, 188], [230, 178], [230, 178]      // 40–44 2 点下去 10 → 顶（43）；44 = 0，只给 GIF 收尾
];
const DOWNBEATS = [3, 23, 37];
const BEATS = [3, 8, 13, 18, 23, 28, 33, 37, 41];
// 拖在棒尖后面的金点取「前两帧」：三段的头（0、20、35）和 44 都是顶上，它们的「前两帧」按段算——三段收尾都是同样两步往上
// （19、18 / 34、33 / 42、41 三组坐标一样，都是第 4 拍那一下点在 [235, 203]、再往上一步），43 自己的前两帧就是 42、41，所以 0、20、35、43、44 的金点也逐像素相同
const prevOf = i => ({ 0: 19, 20: 19, 35: 34, 44: 42 }[i] ?? i - 1);
const paw = i => [PATH[i][0], PATH[i][1] + LIFT];
const tip = i => [paw(i)[0] + 35, paw(i)[1] - 20];

module.exports = {
  id: 'conducting',
  label: '指挥',
  frames: 45,
  ms: [70, 60, 70],
  group: 'core',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 顶上（静图、表情包）/ 4 拍的下、里、外、上 / 3 拍的外 / 2 拍的下、上
  keyframes: [0, 3, 8, 13, 18, 28, 37, 41],
  stickerFrame: 0,
  segments: [{ id: 'four', from: 0, to: 20, loop: true }, { id: 'three', from: 20, to: 35, loop: true }, { id: 'two', from: 35, to: 43, loop: true }],
  beatFrames: BEATS,

  pose(i, { closedAt }) {
    const [x, y] = paw(i), down = DOWNBEATS.includes(i), beat = BEATS.includes(i);
    return {
      jump: LIFT,
      squash: down ? 5 : 0,
      hatDrop: beat ? 5 : 0,
      gazeY: beat ? 5 : 0,
      eyes: closedAt(31) ? 'closed' : 'open',
      // 左手画出来 60–80 × 183–203（站在台上），每一拍跟着往下点 5；右手按图形走（画出来的左上角换回姿势坐标：x −10、y −5）
      hands: [{ x: 70, y: 188 + LIFT + (beat ? 5 : 0) }, { x: x - 10, y: y - 5 }]
    };
  },

  paint(ctx, p, i) {
    // 指挥台：在脚底下，paper 层
    ctx.paper.rect(80, 263, 140, 10, 'leather', 'podium');
    ctx.paper.rect(80, 263, 140, 5, 'gold');
    // 指挥棒：握着的那一格 leather 压在手的右上角，往右上四格 earWhite；影子先画（同一层后画的盖先画的），每一格右下错开 5
    const r = ctx.hands[1], BATON = ['0001', '0010', '0100', '1000'];
    ctx.props.rect(r.x + 15, r.y, 5, 5, 'leather', 'grip');
    ctx.props.pattern(BATON, r.x + 25, r.y - 15, 'grey', 5, 'baton-shadow');
    ctx.props.pattern(BATON, r.x + 20, r.y - 20, 'earWhite', 5, 'baton');
    // 棒尖后面两粒金点：前一帧、前两帧的棒尖。画在最底的 paper 层：手停住的那几帧（16–17 这种），前一帧的棒尖就在棒上，
    // 画在 effects 会把棒尖啃掉一格；放在底下，棒压在金点上面，帽子也压在金点上面
    const a = prevOf(i), b = prevOf(a);
    for (const [n, f] of [[1, a], [2, b]]) {
      const [tx, ty] = tip(f);
      ctx.paper.rect(tx, ty, 5, 5, 'gold', `trail-${n}`);
    }
  },

  check: {
    // 站在指挥台上离地 10
    airborne: [[0, 44]],
    // 这一支自己的五条（穿着衣服也查）：
    //   一、指挥棒一粒都不压在帽子层上，手一粒都不压在头顶以上的帽子上——挥起来的右手就在睡帽绒球旁边转；
    //       头顶以下只有风雪帽的护耳（垂到帽框下 35），往里收那一拍右手叠在右护耳上，和待机时手叠着护耳一样，不算；
    //   二、指挥棒整根露着（白的四格 100 个像素）；
    //   三、beatFrames 正好是拍点：前一步往下或平着走、后一步折回来的那几帧；
    //   四、每一段按拍步进（放 from..to−1）时拍距是匀的——two 第一稿 35–44 就是 4、5 两拍分不匀；
    //   五、右手一个像素都不叠在身子上：和脸同一个 skin，叠上去那一块就看不见（往里收那一拍第一稿收到 205，叠了 5 列）
    verify(i, { layers, meta, shown }) {
      const out = [], headTop = Math.round(meta.body.y);
      let onHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.props[k] || layers.effects[k] || layers.lettering[k]) onHat++;
        if ((layers['hand-left'][k] || layers['hand-right'][k]) && Math.floor((k - 3) / 4 / 300) < headTop) handOnHat++;
      }
      if (onHat) out.push(`指挥棒压在帽子上 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (shown('baton') < 100) out.push(`指挥棒只露出 ${shown('baton')}/100`);
      let handOnBody = 0;
      for (let k = 3; k < layers.body.length; k += 4) if (layers.body[k] && layers['hand-right'][k]) handOnBody++;
      if (handOnBody) out.push(`右手有 ${handOnBody} 个像素叠在身子上，和脸同色看不见`);
      const [x0, y0] = paw((i + 44) % 45), [x1, y1] = paw(i), [x2, y2] = paw((i + 1) % 45);
      const vin = [x1 - x0, y1 - y0], vout = [x2 - x1, y2 - y1];
      const ictus = vin[1] >= 0 && vin[0] * vout[0] + vin[1] * vout[1] < 0;
      if (ictus !== module.exports.beatFrames.includes(i)) out.push(ictus ? `第 ${i} 帧是拍点，beatFrames 里却没有它` : `第 ${i} 帧登记在 beatFrames 里，可它不是拍点`);
      if (i === 0) for (const seg of module.exports.segments) {
        const len = seg.to - seg.from, beats = module.exports.beatFrames.filter(f => f >= seg.from && f < seg.to);
        const gaps = beats.map((f, n) => (n + 1 < beats.length ? beats[n + 1] : beats[0] + len) - f);
        if (new Set(gaps).size > 1) out.push(`${seg.id} 段按拍步进（${seg.from}–${seg.to - 1} 循环）拍距不匀：${gaps.join(' / ')}`);
      }
      return out;
    }
  }
};
