// clawds-new-clothes · states/bell.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 摇铃铛：圣诞那一批（1223）。她递来的录屏里别处那只小家伙戴着圣诞帽、举一只金色小手铃左右摇，摇到哪边哪边冒一颗音符；
// 我们家这一支照老伦敦信差的样子画——他自己的帽子照戴，衣柜里换上圣诞那一身，头上自然就是圣诞帽。
//
// 姿势：右手（画面右边那只，和摇铃通知是同一只手）攥着一只小手铃的木柄，铃口朝下挂在拳头底下——
// 老伦敦街头报信的人（town crier）就是这么摇铃的。拳头上面露一截深棕的柄头，拳头底下一截颈，再往下是铃：
// 顶 10 宽、铃身 20 宽、口沿 30 宽，铃身左上一格高光，口沿底下吊着灰色的铃舌。
// 铃身 #e0b04c、高光 #f6d78a、木柄 #6a4027 是派活时定的三个色，补进这一支自己的 palette（bellGold / bellShine / bellWood），不进 manifest；
// 它们和 19 色里的 gold、goldLight、leather 只差几个数，想收回 19 色的话换三个名字就行，画面看不出来。
// 铃舌用 19 色的 grey：铁的颜色，深底上亮、纸上也压得住；用金色的话它和口沿连成一块，「摆到哪边」就看不出来了。
//
// 举在哪儿：拳头画在 230–250，离身子右缘 210 是 20（举✅牌那只手也在这一列）。
// 平常拳头顶在身子顶往上 80（站直时 128–148），铃挂在帽子右上角外面，铃舌底在 183；
// 高高举起只比平常再高 10：拳头顶在身子顶往上 90（站直时 118），28 那一帧身子拉长 10，拳头顶到 108。
// [1223 复审] 第一稿举到 110，拳头、铃和身子之间隔着整顶帽子加一大截空，表情包定帧又正好在那儿，放大了是「一块肉色方块吊着一只铃飘在右上角」；
// 老动作里举手最高的伸懒腰、挥手也就身子顶往上 65–70。现在「最后一下」靠三样说：身子一帧拉长 10、铃往帽子那边甩到头（平常的高度上只往外甩）、
// 冒一颗两个头的 ♫——不靠把拳头送远。27 那一帧先蓄一下：压 5、拳头往下沉 5（举✅牌 33–34 的预备），27→28 拳头一步跨 30，还是全片的大步。
// 平常的 80 没往下收：复审问过收到 70 行不行，拿副本照下面这套摇法量过——收到 70，睡帽 14 帧、风雪帽 5 帧离帽子不到一格
// （口沿、铃舌落到睡帽尾巴最宽的那几行旁边，铃连正中都待不住）；收到 75，睡帽 8 帧、风雪帽 5 帧（正中那一下铃舌甩到左头就挨着尾巴）。
// 要躲开只能把拳头整只往右挪，离身子更远，「飘」反倒更重。所以留 80，帽子这一头的缝用「平常只往外甩」让出来。
//
// 离帽子空一格：verify 把帽子层往四周膨胀 5，铃、举铃的手、音符一个像素都不许落进去，穿哪套衣服都量。
// 第一稿在睡帽、风雪帽上是 0 缝——铃荡到帽子那边时铃舌搁在睡帽尾巴那一行旁边、骑在风雪帽的顶角上，放大了像铃放在帽子上。
// 帽子右边最宽的是睡帽（178–182 到 214、183–187 到 219、188–192 到 224、193–202 到 229 是绒球）和风雪帽（178–182 到 204、183 往下到 219）。
// 平常的高度上铃舌底 183，所以这一头只能这么摇：甩到右头（+10）「叮」一下，回到正中「叮」一下——手腕一抖一收，铃舌一右一左；
// 帽子往右晃到 10 的那几帧，铃还停在 +5 没收回来，晃回去了才回正中。只有举高了的那一下，铃底下离帽子远了，才往帽子那边甩到 −10。
//
// 「摆」怎么画：铃身不转角（5px 一格的铃转 20° 是一团糊，第一张小样试过），整只往一边荡 5 或 10——荡 5 时颈直着、铃错出去半个顶；
// 荡 10 时颈底下补一格木头，颈折成一级台阶（举✅牌往左斜那一下柄斜成台阶，同一个画法）。铃舌在口沿底下三个位置：左头、正中、右头。
// 铃往一边走的时候铃舌拖在后头，铃停下来「叮」一下甩到前头——那一帧铃舌一下跨 10 到 20，就是每一拍的拍点。
//
// 节拍（48 帧 = 6 拍，一拍 8 帧，70/60/70ms 轮着来，一拍 533ms，112 bpm 上下）。一小节摇四下，最后一下高高举起停一拍，接回第一帧：
//   0–3    预备：睁眼平视看她，铃已经往外甩出去 5、铃舌拖在左头（静图就是 0：一眼是「铃在晃」，不是提着一只不动的铃），1 起甩到右头。
//   4      往右（外边）「叮」：铃舌甩到右头，右边冒一颗 ♪；眼睛眯成「∩」（大笑、谢幕那个笑眼），身子压 5 一颠。
//   5–11   铃往回收，铃舌拖在右边；6–7 身子弹起来拉长 5（6 那一帧帽子慢一拍沉 5），7–10 帽子晚半拍往右晃 5、10、10、5，晃回去了铃才回正中。
//   12     铃在正中「叮」，铃舌甩到左头，铃和帽子之间冒一颗 ♪；15–18 帽子往左晃。20 再往右「叮」（和第 4 帧逐像素全等），23–26 帽子往右晃。
//   27     蓄一下：压 5、拳头往下沉 5。
//   28     一帧举高（拳头跨 30）、铃往帽子那边甩到头「叮」，身子拉长 10（帽子慢一拍沉 5），铃左上冒一颗 ♫——表情包定帧。
//   29–35  铃荡回去、往右晃一下再停住，31–34 帽子往左晃；32–33 睁眼看她，34 起往右看着铃。
//   36–43  举着停一拍：拳头在高处、铃立正，♫ 慢慢往上飘；40–41 眨一下眼。
//   44–47  44 回过眼来看她；46 一帧落到半路、47 落回平常的高度（身子跟着沉 5，像铃有分量），接回 0。
//
// 帽子晚半拍：每一下「叮」之后第 3–6 帧，帽子往「叮」的那边横挪 5、10、10、5（hatShift）——第一稿只挪 5，70pt 下 1pt 上下，几乎看不出；
// 身子弹起来的第一帧帽子沉 5（hatDrop），下一帧才跟上。两样都走引擎的帽子差分，不在 paint 里画帽子，衣柜里哪一身都自己接得上。
// 挪 10 也盖得住头（帽宽 140 比身子宽 20）；风雪帽的护耳跟着挪过去，到笑眼外脚的边上，不压。
//
// 音符：♪ 是第二批那一颗（20×25，弹琴、坐着听、谢幕都是它），每一下「叮」在铃舌甩过去的那一边冒出来，每 2 帧往上 5，活 8 帧，
// 下一下「叮」冒出来时上一颗正好没了——一圈里同时只有一颗。高处那一下换成两颗连着的 ♫（30×25），慢一点（每 4 帧上 5）、活 16 帧，
// 一直飘到举着停住那一拍完。都用 gold 不用 goldLight（白底聊天、纸色浅底上 goldLight 看不见）；画在 effects 层，一粒都不落在帽子上、
// 不压铃、不压眼睛。往左那颗 ♪ 冒在铃和帽顶右上角之间（x 200–220、帽顶那几行之上），往右那颗在铃外头（x 270–290），
// 高处那颗 ♫ 跟着拳头下来 20，冒在拳头左边、帽子右上方（x 180–210、y 108）。
//
// 眼睛：0–3 睁眼看她，4–31 是「∩」笑眼（闭眼那一横两头各往下补一格 ink，gazeY −5 提上去，压 5 也落不进马甲）；
// 32–33 睁眼看她，34–43 往右看着铃，只挪 gazeX 5、不往上抬——[1223 复审] 第一稿还往上看（gazeY −5），睁着的眼睛顶到帽檐下沿、像挂在帽檐上。
// 往右看要等帽子晃回来：32–33 帽子还往左挪着 10，风雪帽右边那片护耳正挪到脸上，眼睛再往右 5 就贴着护耳边。
// 左手垂在身侧跟着身子一颠一颠（y 跟着 squash 走），不抢戏。
//
// 复用：「∩」笑眼是大笑、谢幕鞠躬那一个；♪ 是第二批那一颗；荡到头柄斜成台阶是举✅牌的斜牌；拍点上压 5 一颠是指挥、弹琴的落拍；
// 帽子横挪是晕乎乎、指挥那一套 hatShift；蓄一下再一帧举高是举✅牌的预备；右手举铃是摇铃通知那只手，铃从「托着」改成「提着」，铃舌露出来。
//
// 表情包定帧第 28 帧：举高、往帽子那边「叮」、∩ 眼、拉长、♫ 冒出来——「叮叮当」。首帧（静图）是预备那一下：铃甩出去 5、睁眼看她。
// 接入方循环放（GIF 整圈 0–47 接得上），不放一遍回 idle：0 帧手里就有铃，回 idle 得先把铃收起来，这一支没有收铃那几帧。
// 第 4 帧和第 20 帧逐像素全等：接线时要是只想要「摇」不要「举高」，可以切一段 4–20 循环（4–19 放、20 接回 4），这里没替接线的人定。
// beatFrames 不写：最后一下停一拍、再放下来一拍，一圈 6 拍里只有 4 下「叮」，拍距不匀，照 states/README 里 beatFrames 那条按拍步进的规矩排不进去；要跟拍再另切段。
const HX = 230;                     // 举铃那只右手画出来的左上角 x（230–250，离身子右缘 210 是 20）
const REST = 80, HIGH = 90, DIP = 75; // 拳头顶在身子顶往上多少：平常 80、举高 90、举之前蓄一下沉到 75
const CLEAR = 5;                    // 铃、举铃的手、音符离帽子最少空几个像素（一格）
const NOTE = ['0110', '0101', '0100', '1100', '1100'];               // ♪ 20×25：音头在左下、符干、右上一面旗（第二批那一颗）
const NOTE2 = ['011111', '010001', '010001', '110011', '110011'];   // ♫ 30×25：两根符干顶上一道横梁、两个音头
const cells = rows => rows.join('').split('').filter(c => c === '1').length * 25;

// 每帧的表（一拍 8 帧，见文件头；一行从「叮」的那一帧起，0–3 是第一下之前的预备，44–47 是放下来）
// 铃往哪边荡（铃身横挪的像素，正往右、负往帽子那边）。平常的高度上只在 0…+10 之间：往外甩、收回正中；举高了那一下才甩到 −10
const SWING = [
  5, 10, 10, 10,                   // 0–3   预备，甩出去
  10, 10, 5, 5, 5, 5, 5, 0,        // 4–11  右头叮；帽子往右晃的时候停在 +5，晃回去了才收回正中
  0, 0, 5, 5, 10, 10, 10, 10,      // 12–19 正中叮，再甩出去
  10, 10, 5, 5, 5, 5, 0, 0,        // 20–27 右头叮，收回来；27 蓄一下
  -10, -10, -5, 0, 5, 5, 0, 0,     // 28–35 举高了往帽子那边叮，荡回来往右晃一下停住
  0, 0, 0, 0, 0, 0, 0, 0,          // 36–43 举着停一拍
  0, 0, 0, 0                       // 44–47 放下来
];
// 铃舌在口沿底下哪一头：−1 左头、0 正中、1 右头。铃往一边走，铃舌拖在后头；铃停下来「叮」一下甩到前头
const CLAPPER = [
  -1, -1, -1, 0,
  1, 1, 1, 1, 1, 1, 1, 0,
  -1, -1, -1, -1, -1, -1, -1, 0,
  1, 1, 1, 1, 1, 1, 1, 0,
  -1, -1, -1, -1, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0
];
// 身子一颠一颠：「叮」那一帧压 5，第 2–3 帧弹起来拉长 5；27 蓄一下压 5；28 举到顶拉长 10；47 铃放下来沉 5
const SQUASH = [
  0, 0, 0, 0,
  5, 0, -5, -5, 0, 0, 0, 0,
  5, 0, -5, -5, 0, 0, 0, 0,
  5, 0, -5, -5, 0, 0, 0, 5,
  -10, -5, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 5
];
// 帽子晚半拍往「叮」的那边横挪 5、10、10、5
const HAT = [
  0, 0, 0, 0,
  0, 0, 0, 5, 10, 10, 5, 0,
  0, 0, 0, -5, -10, -10, -5, 0,
  0, 0, 0, 5, 10, 10, 5, 0,
  0, 0, 0, -5, -10, -10, -5, 0,
  0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0
];
const DROP = [6, 14, 22, 28];                         // 身子弹起来的第一帧，帽子慢一拍沉 5
const STRIKES = { 4: 1, 12: -1, 20: 1, 28: -1 };     // 「叮」的帧和那一下铃舌甩向哪边
const SMILE = [4, 31];                                // ∩ 眼从第一下「叮」到高处那一下落回来
// 拳头顶在身子顶往上多少：27 蓄一下，28–45 举高，46 落到半路，其余平常
const liftOf = i => (i === 27 ? DIP : i >= 28 && i <= 45 ? HIGH : i === 46 ? (REST + HIGH) / 2 : REST);
// 音符：at 冒出来的帧、活几帧、几帧往上 5、冒在哪儿（画布坐标，左上角）
const NOTES = [
  { at: 4, life: 8, every: 2, rows: NOTE, x: 270, y: 148 },
  { at: 12, life: 8, every: 2, rows: NOTE, x: 200, y: 138 },
  { at: 20, life: 8, every: 2, rows: NOTE, x: 270, y: 148 },
  { at: 28, life: 16, every: 4, rows: NOTE2, x: 180, y: 108 }
];
const notesAt = i => NOTES.map(n => ({ ...n, age: (i - n.at + 48) % 48 })).filter(n => n.age < n.life);
const noteBox = n => ({ x: n.x, y: n.y - 5 * Math.floor(n.age / n.every), w: n.rows[0].length * 5, h: n.rows.length * 5 });

module.exports = {
  id: 'bell',
  label: '摇铃铛',
  frames: 48,
  ms: [70, 60, 70],
  group: 'prop',
  // 圣诞那一批（1223）是第三批：接在第二批那八支后面，图集、manifest 里前 56 支的位置一个不挪
  batch: 3,
  palette: { bellGold: '#e0b04c', bellShine: '#f6d78a', bellWood: '#6a4027' },
  // 预备（静图）/ 右头叮 / 收回来帽子晃到头 / 正中叮 / 右头叮 / 蓄一下 / 举高叮（表情包）/ 举着停住
  keyframes: [0, 4, 8, 12, 20, 27, 28, 36],
  stickerFrame: 28,

  pose(i, { closedAt }) {
    const squash = SQUASH[i], top = 208 + squash;
    const smile = i >= SMILE[0] && i <= SMILE[1];
    const lookAtBell = i >= 34 && i <= 43;
    return {
      squash,
      hatDrop: DROP.includes(i) ? 5 : 0,
      hatShift: HAT[i],
      eyes: smile || closedAt(40) ? 'closed' : 'open',
      gazeX: lookAtBell ? 5 : 0,
      gazeY: smile ? -5 : 0,
      // 右手：画出来的左上角 (HX, top − lift)，姿势坐标再还回去（x −10、y −5）；左手垂在身侧跟着身子颠
      hands: [{ x: 80, y: 218 + squash }, { x: HX - 10, y: top - liftOf(i) - 5 }],
      tool: { bell: { o: SWING[i], k: CLAPPER[i] }, smile }
    };
  },

  paint(ctx, p, i) {
    const { o, k } = p.tool.bell, f = ctx.hands[1], x = f.x, y = f.y, P = ctx.props;
    // 柄：拳头上面露一截柄头、底下一截颈（都是 bellWood，10 宽，在拳头正中）
    P.rect(x + 5, y - 5, 10, 5, 'bellWood', 'handle-top');
    P.rect(x + 5, y + 20, 10, 5, 'bellWood', 'handle-neck');
    // 荡到头（±10）时颈底下补一格木头，颈折成一级台阶
    if (Math.abs(o) === 10) P.rect(o > 0 ? x + 10 : x + 5, y + 25, 5, 5, 'bellWood', 'handle-bend');
    // 铃：顶 10、铃身 20×15（左上一格高光）、口沿 30，一起横挪 o
    P.rect(x + 5 + o, y + 25, 10, 5, 'bellGold', 'bell-dome');
    P.rect(x + o, y + 30, 20, 15, 'bellGold', 'bell-body');
    P.rect(x + o, y + 30, 5, 5, 'bellShine', 'bell-shine');
    P.rect(x - 5 + o, y + 45, 30, 5, 'bellGold', 'bell-lip');
    // 铃舌：口沿底下 10×5，正中 / 左头 / 右头
    P.rect(x + 5 + o + 10 * k, y + 50, 10, 5, 'grey', 'clapper');
    // 音符
    for (const n of notesAt(i)) { const b = noteBox(n); ctx.effects.pattern(n.rows, b.x, b.y, 'gold', 5, 'note'); }
    // ∩ 笑眼：闭眼那一横两头各往下补一格
    if (p.tool.smile) ctx.eyes.forEach((e, n) => {
      const d = e.drawn;
      ctx.effects.rect(d.x - 5, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-a`);
      ctx.effects.rect(d.x + 10, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-b`);
    });
  },

  check: {
    // 这一支自己的几条（穿着衣服也查——check-art --outfit、--preview --outfit 走的都是这里）：
    //   一、铃、柄、铃舌、音符、笑眼一粒都不落在帽子层上；两只手一粒都不压在头顶以上的帽子上；
    //   二、铃、举铃的手、音符离帽子至少空一格（CLEAR）：帽子层往四周膨胀 CLEAR，落进去一个像素都算挨着——
    //       [1223 复审] 第一稿只量了叠没叠，睡帽、风雪帽上铃舌贴着帽子边（0 缝）量不出来；
    //   三、铃、柄、铃舌整只露着（props 层每个像素合成图上都还是它自己）；音符整颗露着、一帧最多一颗；
    //   四、举铃的拳头一个像素都不叠在身子上（和脸同一个 skin，叠上就看不见）；
    //   五、笑眼的四只脚落在光着的脸上（底下是身子，上面没有衣服、手、包）；
    //   六、「叮」的帧铃舌在甩过去的那一头、冒一颗新音符；别的帧不冒新的
    verify(i, { layers, meta, pixels, part, shown }) {
      const out = [], W = 300, headTop = Math.round(meta.body.y);
      let onHat = 0, handOnHat = 0, hidden = 0, fistOnBody = 0, close = 0;
      // 帽子层往四周膨胀 CLEAR：先横着、再竖着（方的邻域，和 5px 格子一个量法）
      const wide = new Uint8Array(W * W), near = new Uint8Array(W * W);
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (layers.hat[(y * W + x) * 4 + 3])
        for (let d = -CLEAR; d <= CLEAR; d++) if (x + d >= 0 && x + d < W) wide[y * W + x + d] = 1;
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (wide[y * W + x])
        for (let d = -CLEAR; d <= CLEAR; d++) if (y + d >= 0 && y + d < W) near[(y + d) * W + x] = 1;
      const live = notesAt(i), boxes = live.map(noteBox);
      const inNote = (x, y) => boxes.some(b => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
      for (let k = 3; k < layers.hat.length; k += 4) {
        const n = (k - 3) / 4, y = Math.floor(n / W), x = n % W;
        if (layers.hat[k]) {
          if (layers.props[k] || layers.effects[k] || layers.lettering[k]) onHat++;
          if ((layers['hand-left'][k] || layers['hand-right'][k]) && y < headTop) handOnHat++;
        }
        if (near[n] && (layers.props[k] || layers['hand-right'][k] || (layers.effects[k] && inNote(x, y)))) close++;
        if (layers.props[k] && (pixels[k - 3] !== layers.props[k - 3] || pixels[k - 2] !== layers.props[k - 2] || pixels[k - 1] !== layers.props[k - 1])) hidden++;
        if (layers['hand-right'][k] && layers.body[k]) fistOnBody++;
      }
      if (onHat) out.push(`铃、音符或笑眼落在帽子上 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (close) out.push(`铃、举铃的手或音符离帽子不到 ${CLEAR}（挨着帽子）${close} 个像素`);
      if (hidden) out.push(`铃有 ${hidden} 个像素被盖住了`);
      if (fistOnBody) out.push(`举铃的拳头有 ${fistOnBody} 个像素叠在身子上`);
      if (live.length > 1) out.push(`这一帧同时有 ${live.length} 颗音符`);
      for (const n of live) {
        if (!part('note')) { out.push('这一帧该有音符，没画'); continue; }
        if (shown('note') !== cells(n.rows)) out.push(`音符只露出 ${shown('note')}/${cells(n.rows)}`);
      }
      const side = STRIKES[i];
      if (side !== undefined) {
        const c = part('clapper'), lip = part('bell-lip');
        if (c.x !== (side < 0 ? lip.x : lip.x + lip.w - 10)) out.push(`第 ${i} 帧是「叮」，铃舌该在口沿${side < 0 ? '左' : '右'}头`);
        if (!live.some(n => n.age === 0)) out.push(`第 ${i} 帧是「叮」，该冒一颗新音符`);
      } else if (live.some(n => n.age === 0)) out.push(`第 ${i} 帧不是「叮」，不该冒新音符`);
      for (const n of [1, 2]) for (const s of ['a', 'b']) {
        const q = part(`smile-${n}-${s}`); if (!q) continue;
        let off = 0;
        for (let yy = q.y; yy < q.y + 5; yy++) for (let xx = q.x; xx < q.x + 5; xx++) {
          const k = (yy * W + xx) * 4 + 3;
          if (!layers.body[k] || layers.costume[k] || layers['hand-left'][k] || layers['hand-right'][k] || layers.bag[k]) off++;
        }
        if (off) out.push(`笑眼 smile-${n}-${s} 有 ${off} 个像素不在光着的脸上`);
      }
      return out;
    }
  }
};
