// clawds-new-clothes · states/skating.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 溜冰（skating）：圣诞那一批（12/23）。她递了几段别处的 Clawd 在冰上滑的录屏，说「想给我们家自己的小家伙做这些动作」。
// 录屏只拿动作的点子和节拍——一左一右地蹬、腿往外甩、转一圈、落地一滑、冰屑溅起来；像素、比例、画风全照我们家的小家伙，一格没临摹。
//
// 他脚上一双冰鞋，站在一块冰上一左一右地蹬：先蹲下去攒劲（帽子沉 5、低头看冰），一帧把一只脚往外蹬出去 40、
// 身子跟着那只脚往那边倾（身子挪 10，帽子先落后 5、再多歪出去 5，脚钉在冰上——脚、身子、帽子三层一级一级错开），
// 两只手张开保持平衡（蹬的那一边低一点，另一边抬到头顶那一行）；蹬出去的脚一路抬到 10，滑一会儿，收回来，站直，再蹲下去蹬另一边。
// 中段原地转两圈，转完落地一滑差点摔，两只手抡起来，一扑稳住，眨眨眼，又蹬起来，接回第一帧。人不横移，冰在往后走。
//
// 一圈 90 帧（6 秒）：
//   88–89、0–7  蹬左脚（88 一帧蹬出去，0 是滑着的那一下，也是静图和表情包定帧）
//   8–17       蹬右脚            18–27  蹬左脚            28–37  蹬右脚（35–37 蹲下去）
//   38–40      转圈之前：38–39 再蹲深一点、两手往外张、闭眼憋劲；40 一下站高、两手收回身边
//   41–52      原地转两圈：往右看 → 侧身朝右 → 背面 → 侧身朝左 → 往左看 → 正面，一帧一个朝向；身后拖三道灰的速度线
//   53–59      差点摔：一落地右脚一滑往右甩出去、帽子被吓得一弹、眼睛缩成小方点；往左一歪又甩左脚；两只手轮流抡过头顶
//   60–63      手一扑稳住：一帧蹲到最低、四只脚劈开、两只手往下一按，愣着
//   64–68      眨眨眼（64–65、67–68 两下）        69–74  站直了接着滑（70–72 抬眼看她一下）        75–77  蹲下去
//   78–87      蹬右脚，85–87 蹲着——88 蹬左脚，接回第一帧
//
// ── 冰鞋（12/23 重画）──
// 第一版脚底下只挂了一道 15×5 的浅灰刀、刀尖一格 grey，刀底下一道冰蓝虚线：刀和冰都是浅色、上下挨着，70pt 下连成一条，
// 读成「站在一条虚线上张着手」，看不出是在溜冰。她给的录屏里那只每条腿底下一块灰白的冰鞋，很清楚——只借这个读法：冰鞋长在每条腿底下、亮一块。
// 现在每只脚底下一只冰鞋，三行、跟着脚走（抬脚、蹬出去、转圈、差点摔、一扑劈开，鞋都长在那只脚底下）：
//   鞋帮 10×5，紧贴脚底、和脚一样宽，皮色 leather——他的包、帽带、马甲都是这一身皮，深底上比 leatherDark 认得出，不会读成脚和刀之间的一道缝；
//   刀 15×5 亮银 skateBlade，往前（右边，滑的方向）多伸出去 5，最前头那一格往上翘到鞋帮那一行，是刀尖；
//   下沿 15×5 深一点的钢灰 skateEdge，垫在刀底下。
// 鞋帮为什么不盖在脚的下半截上：引擎每帧要每只脚至少露 70 个皮肤像素（10×10 的脚盖掉一行 10×5 就只剩 50，当场报错），所以鞋帮接在脚底下。
// 下沿为什么是整整一格：5px 一格的画，1–2px 的线 70pt 下采不到（最近邻缩到 70，一格 5px 只剩一个采样），也不在 5 格上。试过三种：
// 刀一格中灰、不要下沿（浅底清楚，可不再是亮银，深底上不像冰鞋）；刀一格里上 3 亮下 2 暗（300 大小最好看，70 下暗的那 2 行要么没了、要么整格成了灰）；
// 亮的一格加暗的一格——深底上亮银一块、下面一道钢灰把它和冰面那道冰白隔开，70 下是每条腿底下一块亮的冰鞋；白底上亮银是浅灰、钢灰那道描出底边。挑了第三种。
// 刀的亮银没用更白的：#eef3f8 那种在白底聊天里整格没了，鞋帮和钢灰中间空出一行白，像刀飘在鞋底下；skateBlade 还是第一版那个 #c9d2de，深底上够亮、白底上还是一道浅灰。
//
// 站在冰上整个人离地 15（jump −15）：鞋帮、刀、下沿三行，下沿底正好落在冰面 273 上——和滑雪板踩在板上离地 10 是同一个办法（板子垫在脚下、整支登记 airborne）。
// 第一版刀挂在脚底下 273–278、冰在 278–283，地面看着比别的支低 5；现在冰面顶就是基线 273，和别的支一样高。
// 身子、帽子、包、手一起抬 15：手不跟 jump 走，所以每一处手的顶都从 TOP（208 − 15）量起；位移、节拍、每一步多大一个数都没动（帽子的差分只看前后两帧 jump 差多少，整支一样高就不多落后一格）。
// 整支 jump 不是 0，check-art 和 state-check 那条「帽子扣在头上」只量 jump 0 的帧，这一支就自己在 verify 里量（第八条），差点摔帽子弹起来那一帧（hatLift）以外每一帧都量。
//
// ── 冰面 ──
// 一块连着的冰，宽度照第一版的地（x 50–250），三行：上沿一格亮的冰白 skateIceTop，下面一格浅冰蓝 skateIce，最底一格深一点的冰蓝 skateIceDeep——
// 深底上三行一层一层亮上去，是一块有厚度的冰；白底上深冰蓝那一行描出冰的下沿。
// 上沿原来是 #e6f2fc，白底上几乎看不见：冰在白底上是从浅冰蓝那一行才开始的，着冰的刀看着像离冰一格。压深到 #d6e8f8，
// 白底上是一道看得见的浅冰蓝、刀立在它上面；深底上它还是三行里最亮的一行。试过上沿不动、只把每只着冰的刀正下方那 15 换成浅冰蓝：
// 深底上亮的上沿被切成一截一截，像冰面跟着脚一格一格凹下去，70 下那一行还碎——留了整条压深。
// 冰不再自己滚（连着的一块滚了也看不出来），往后走的是冰上的东西：
//   刀痕：每蹬一下，蹬出去那只刀底下的冰上留一道 20 长的亮痕（画在中间那一行冰蓝上），跟着冰每帧往左 5；
//   先亮 25 帧（skateIceMist），再淡 12 帧（skateIceFade，比亮的那段更挨着冰蓝），没了——右脚蹬出的那一道从他前头一路滑过整块冰，到冰的左头才淡完；
//   左脚那一道起在冰的左头，几帧就滑出冰面。
//   亮的那段原来用的是 earWhite：深底上一道白很显，白底上白的就是底色，冰像被挖掉一截。换成很浅的冰蓝白，白底上是冰里一道亮痕、和上沿连成一片，
//   不再是个缺口；深底上比冰蓝亮一档，还认得出是刀划的。
//   蹬着滑的时候冰上多半两道（一圈 90 帧里 56 帧两道），差点摔那两下滑出去的刀也各留一道，那会儿三道；转圈后半、回过神来那一段只剩一道在淡。
//   闪光：冰面上一颗小闪光，一帧一点 → 一帧十字 → 一帧一点，亮一下就没。一圈四回：两次蹬左脚之后在左脚和身子中间的冰面上（89–1、19–21，
//   第 0 帧正好是十字，静图和表情包里脚边亮着一颗），转圈那会儿在前头（45–47），回过神来接着滑那会儿在身后（71–73）。
//   十字四个角是冰蓝、正中一格冰白（skateIceTop）：原来正中是 earWhite，白底上正中那一格就是底色，四个冰蓝角围着一个洞，是一颗空心的菱形；
//   换成冰白，白底上是实心的一颗、正中浅一档，深底上正中还是最亮。前后那两帧的一点照旧是 earWhite（立在冰面上头的透明底上，白底上不显，也不成洞）。
//   闪光画在 paper 层、立在冰面上（十字底下那一格挨着冰白），挪到哪都不碰冰鞋（verify 第九条量它整颗露着）；冰屑、速度线还在 effects。
// glide 那一段（8–28）照样首尾逐像素全等：刀痕一道 37 帧、蹬冰 10 帧一下，第 8 帧和第 28 帧冰上那几道一模一样——
// 第 28 帧比第 8 帧多出来的两下（88 蹬左、78 蹬右）一道早滑出了冰面、一道正好 40 帧早没了，所以刀痕最长只能活到 40 帧；闪光不落在 8、28 上。
//
// 转圈为什么是这几个朝向：引擎只画得出正面和朝右的侧身，背面、朝左都没有画法（render 的 mirror 只给变体手工导出用，姿势里不认）。
// 用的是一张脸转过去时眼睛怎么走：两只眼往右挪 5（往右看）→ 侧身朝右（一只眼在右边、背后那条暗肉色和包都甩到左边）
// → 侧身把眼睛藏起来当背面（包还在左边，背对着她）→ 正面只留左边那一只眼、再往左挪 5，当侧身朝左（包在右边，正好是背后那一侧）
// → 两只眼往左挪 5（往左看）→ 正面。眼睛从左往右滑过去、从右边转没了、再从左边冒出来，包从右甩到左再甩回右，一圈是连着的。
// 冰鞋转圈时不跟着掉头：试过朝左那两帧把刀尖翻到左边，132 下都看不出差别，70 下只多一下抖，留着一律朝前。
// 速度线拖在脸朝着的那一边的身后：往右看、朝右那两帧拖在左边，朝左、往左看拖在右边，正面、背面两边各拖一截短的。
// 第一稿是身子两边一对「( )」弧，70pt 下和大笑那对括号一模一样，读成在抖不是在转；照录屏里拖在身后的那几道横线改的。
// 速度线用 grey：深底浅底都看得见；在手外头 10（左边 x 35–60、右边 240–265），不碰手、不碰帽子。
//
// 差点摔：哪只手抡过头顶，帽子就落后在另一边，手那一侧总是空着的——睡帽的绒球吊在帽框右头外边，风雪帽的毛圈比礼帽宽，
// 第一稿 57–59 两只手一起举，右手正好压在绒球上（最多的一帧 150 个像素）；这一版每一帧都穿五套衣服量过。
// 滑出去、蹬出去的脚都甩到包外头（右边 x 235 起）：抬起来的脚压在包上，是一块肉色的方块贴在包上（第一稿蹬右脚，抬起来的脚整只落在包里）。
// 刀一滑溅起来的两粒冰屑跟着刀走：刀抬高了 10，冰屑也一起抬 10，还是一帧贴着刀尖、一帧再往外上方飞一格。
//
// 表情包定帧第 0 帧：身子往左倾、左脚蹬出去抬着（冰鞋悬在冰上头）、两只手张开、脚边冰面上一颗闪光——一眼是穿着冰鞋在冰上滑。静图也是它。
// 眨眼：蹬冰那一段 22–23，摔完 64–65、67–68 眨两下；38–39 是憋劲闭眼，不算眨眼。
// 复用：蹲下去攒劲、一帧蹬出去是轻轻蹦和蓄力高跳的节拍；脚、身子、帽子三层错开是歪头疑惑的「歪」；吓一跳的小方点眼和帽子一弹是震惊愣住；
// 速度线是冲刺那两道灰线横过来拖三道；闪光是晕乎乎那颗十字星缩成三格；整个人垫高、整支登记 airborne 是滑雪板踩板子的办法。
const N = 90;

// ── 穿着冰鞋站在冰上 ──
// 鞋帮、刀、下沿各一格，整个人离地 15，下沿底正好是冰面 273；TOP 是不压不拉时身子的顶（手从这里量）
const JUMP = -15, TOP = 208 + JUMP;

// ── 冰面 ──
const ICE_TOP = 273, ICE_X0 = 50, ICE_X1 = 250, SPEED = 5;

// ── 蹬冰 ──
// 每一下 10 帧：k 0 蹬出去（一帧到位的大步）、1–3 滑（脚抬 5、10、10）、4 收脚、5–6 站直、7–9 蹲下去攒下一下的劲
const PUSHES = [{ at: 88, s: -1 }, { at: 8, s: 1 }, { at: 18, s: -1 }, { at: 28, s: 1 }, { at: 78, s: 1 }];
const age = (i, at) => ((i - at) % N + N) % N;
function strokeAt(i) {
  for (const P of PUSHES) { const k = age(i, P.at); if (k <= 9) return { s: P.s, k }; }
  return null;
}
// 四只脚的画面 x；蹬出去的那只到 TARGET（两边都离原位 40：左 105 → 65、右 195 → 235，右边正好让开包——身子挪 10 时包右缘在 234），收脚那一帧在 MID
const HOME = [105, 135, 165, 195], TARGET = { '-1': 65, '1': 235 }, MID = { '-1': 85, '1': 215 };

// 手按「离身子多远、顶在哪一行」写：左手画面 x = 身子左缘 − 离身 − 20，右手画面 x = 身子右缘 + 离身；画出来的顶 = 姿势 y + 5
const handL = (dx, gap, top) => ({ x: 80 + dx - gap, y: top - 5 });
const handR = (dx, gap, top) => ({ x: 200 + dx + gap, y: top - 5 });
// 脚给画面 x，换成相对身子的 footOffsets（身子挪了，钉在冰上的脚不跟着走）
const offsetsFor = (xs, dx) => xs.map((x, n) => x - HOME[n] - dx);

function strokePose(s, k) {
  const dx = s * [10, 10, 10, 10, 5, 0, 0, 0, 0, 0][k];
  // 帽子：蹬出去那一帧落后 5（身子挪 10、帽子只跟上 5），滑的时候多歪出去 5（一共 15），收脚时再落后一帧
  const hatShift = s * [-5, 0, 5, 5, 5, 5, 0, 0, 0, 0][k];
  const squash = [-5, -5, -5, -5, 0, 0, 0, 5, 10, 10][k], top = TOP + squash;
  const pf = s < 0 ? 0 : 3, xs = [...HOME];
  if (k <= 3) xs[pf] = TARGET[s]; else if (k === 4) xs[pf] = MID[s];
  const feet = [0, 0, 0, 0];
  feet[pf] = [0, 5, 10, 10][k] || 0;
  let hands;
  // 滑：两手张开离身 5，蹬的那一边低 10、另一边抬到头顶那一行；收脚站直时两手放平；蹲下去时收在身边、低一点
  if (k <= 3) {
    const low = top + 10, high = top;
    hands = [handL(dx, 5, s < 0 ? low : high), handR(dx, 5, s < 0 ? high : low)];
  } else if (k <= 6) hands = [handL(dx, 5, top + 5), handR(dx, 5, top + 5)];
  else hands = [handL(dx, 0, top + 15), handR(dx, 0, top + 15)];
  return { dx, hatShift, squash, hatDrop: k >= 8 ? 5 : 0, gazeY: k >= 8 ? 5 : 0, footOffsets: offsetsFor(xs, dx), feet, hands };
}

// ── 转圈 ── 一帧一个朝向，两圈
const SPIN = { 41: 'FR', 42: 'S', 43: 'B', 44: 'SL', 45: 'FL', 46: 'F', 47: 'FR', 48: 'S', 49: 'B', 50: 'SL', 51: 'FL', 52: 'F' };
const SPIN_FEET = [110, 135, 165, 190];   // 两头的脚往里收 5，转的时候脚并拢

// ── 差点摔 ──
// [dx, hatShift, squash, 四只脚画面 x, 四只脚抬多高, 左手 [离身, 顶相对身子顶], 右手 [离身, 顶相对身子顶]]
// 哪只手抡过头顶，帽子就落后在另一边（53 身子往右一冲帽子还在原地，54 帽子甩过头、左手抡上去……）
const WOBBLE = {
  53: [10, -10, 0, [105, 135, 165, 235], [0, 0, 0, 5], [5, 0], [15, -30]],
  54: [10, 10, 10, [105, 135, 165, 240], [0, 0, 0, 10], [15, -30], [10, 10]],
  55: [-10, 10, 0, [65, 135, 165, 195], [5, 0, 0, 0], [15, -30], [5, 0]],
  56: [-10, -10, 10, [60, 135, 165, 195], [10, 0, 0, 0], [10, 10], [15, -30]],
  57: [5, -5, 0, [105, 135, 165, 195], [0, 0, 0, 0], [15, -25], [15, -25]],
  58: [-5, 5, 5, [95, 135, 165, 195], [5, 0, 0, 0], [15, -30], [15, 0]],
  59: [0, 0, 0, [105, 135, 165, 195], [0, 0, 0, 0], [15, -20], [10, 5]]
};
// 滑出去的刀在冰上留的那一道、溅起来的两粒冰屑（每粒 [x, y]，第 0 帧贴着刀尖、第 1 帧往外上方飞一格）。
// 刀跟着人抬高了 10（第一版刀顶 268，现在亮银那一行顶在 258），冰屑一起抬 10
const SLIPS = [
  { at: 53, x: 235, chips: [[[255, 253], [250, 243]], [[260, 243], [255, 233]]] },
  { at: 55, x: 65, chips: [[[50, 253], [55, 243]], [[45, 243], [50, 233]]] }
];

// ── 冰鞋 ──
// 一只鞋四块，都跟着这只脚画出来的位置走（ctx.feet[n] 是收尾之后的左上角，抬脚、横挪都算进去了）：
// [名字, 离脚左缘, 离脚顶, 宽, 色]，都是 5 高——鞋帮紧贴脚底、和脚一样宽；刀和下沿从脚的左缘起、往前多伸 5；刀尖是最前头那一格往上翘到鞋帮那一行
const SKATE = [['boot', 0, 10, 10, 'leather'], ['tip', 10, 10, 5, 'skateBlade'], ['blade', 0, 15, 15, 'skateBlade'], ['edge', 0, 20, 15, 'skateEdge']];
function skate(ctx, f, n) {
  for (const [name, dx, dy, w, color] of SKATE) ctx.props.rect(f.x + dx, f.y + dy, w, 5, color, `${name}-${n}`);
}

// ── 刀痕 ──
// 中间那一行冰蓝上一道亮痕，从刀底下起、20 长，跟着冰每帧往左 5；亮 25 帧（skateIceMist）、淡 12 帧（skateIceFade），出了冰面那一截不画
// （活得再长就过不了 glide 首尾全等，见开头）。亮的那段不用 earWhite：白底上白的就是底色，冰像被挖掉一截
const MARK_LEN = 20, MARK_WHITE = 25, MARK_LIFE = 37;
function scratch(ctx, x0, a) {
  if (a >= MARK_LIFE) return;
  const x = x0 - SPEED * a, xa = Math.max(ICE_X0, x), xb = Math.min(ICE_X1, x + MARK_LEN);
  if (xb > xa) ctx.paper.rect(xa, ICE_TOP + 5, xb - xa, 5, a < MARK_WHITE ? 'skateIceMist' : 'skateIceFade');
}

// ── 闪光 ──
// [第一帧, 十字中间那一格的 x]：一点（立在冰面上那一格，earWhite）→ 十字（冰蓝四个角、正中一格冰白，底下那一格挨着冰白）→ 一点
// 正中用冰白不用 earWhite：白底上 earWhite 就是底色，十字成了四个角围着一个洞的空心菱形；冰白在白底上看得出，深底上还是这一颗里最亮的
// 89–1、19–21 两次蹬左脚之后，在左脚（65–80）和身子底下第一只鞋（105 起）中间；45–47 转圈时在前头；71–73 在身后
const GLINTS = [[89, 90], [19, 90], [45, 230], [71, 60]];
const glintAt = i => { for (const [at, x] of GLINTS) { const a = age(i, at); if (a <= 2) return { x, peak: a === 1 }; } return null; };
function glint(ctx, { x, peak }) {
  if (peak) {
    ctx.paper.pattern(['010', '101', '010'], x - 5, ICE_TOP - 15, 'skateIce', 5, 'glint');
    ctx.paper.rect(x, ICE_TOP - 10, 5, 5, 'skateIceTop');
  } else ctx.paper.rect(x, ICE_TOP - 5, 5, 5, 'earWhite', 'glint');
}

module.exports = {
  id: 'skating',
  label: '溜冰',
  frames: N,
  ms: [70, 60, 70],
  group: 'locomotion',
  // 第三批（12/23 圣诞那一批）：接在第二批后面，前 56 支在图集、manifest 里一行不挪
  batch: 3,
  // 蹬左脚滑着（静图、表情包）/ 蹲下去攒劲 / 蹬右脚滑着 / 转圈前憋劲 / 侧身朝右 / 侧身朝左 / 一滑、帽子吓得一弹 / 一扑稳住
  keyframes: [0, 7, 10, 39, 42, 44, 53, 60],
  stickerFrame: 0,
  // 冰鞋和冰面：老伦敦 19 色里没有这几种冷的银和冰色，只进这一支的色表（鞋帮用老色 leather）。名字带 skate 前缀，免得和衣柜的补色撞名
  palette: {
    skateBlade: '#c9d2de',    // 刀：亮银（第一版那个色，深底上够亮，白底上还是一道浅灰）
    skateEdge: '#7d889c',     // 刀的下沿：深一点的钢灰，深底上把亮银和冰白隔开，白底上描出刀底
    skateIceTop: '#d6e8f8',   // 冰面上沿：亮的冰白（也是闪光正中那一格）；原来 #e6f2fc 在白底上几乎看不见，压深一点，白底上看得出刀立在冰上
    skateIce: '#bcd6ee',      // 冰的身子：浅冰蓝（也是冰屑、闪光四个角的色）
    skateIceDeep: '#7fa3c8',  // 冰的下沿：深一点的冰蓝，白底上冰的边靠它
    skateIceMist: '#dcebf7',  // 刀痕刚划出来亮着的那 25 帧（原来这段是 earWhite，白底上像冰缺了一截）
    skateIceFade: '#cce0f2'   // 刀痕淡下去的那 12 帧：亮痕和冰蓝中间一档
  },
  // glide：只蹬冰、不转圈的一段（蹬右、蹬左，20 帧），第 28 帧和第 8 帧逐像素全等，接入方要一段安静地滑就循环它；整圈 0–89 带转圈和差点摔
  segments: [{ id: 'glide', from: 8, to: 28, loop: true }],

  pose(i, { closedAt }) {
    const st = strokeAt(i);
    let p;
    if (st) p = strokePose(st.s, st.k);
    else if (i >= 38 && i <= 40) {
      // 38–39 再蹲深一点（压 10、帽子沉 5、闭眼憋劲）、两只手往外张开 15；40 一下站高、两只手收回身边
      const squash = i <= 39 ? 10 : -5, top = TOP + squash;
      p = { squash, hatDrop: i <= 39 ? 5 : 0, eyes: i <= 39 ? 'closed' : 'open', footOffsets: offsetsFor(SPIN_FEET, 0),
        hands: i <= 39 ? [handL(0, 15, top), handR(0, 15, top)] : [handL(0, 0, top + 5), handR(0, 0, top + 5)] };
    } else if (SPIN[i]) {
      // 转着的时候整个人拉高 5、脚并拢、两只手贴着身子收在头那一行
      const v = SPIN[i], squash = -5, top = TOP + squash;
      p = { squash, footOffsets: offsetsFor(SPIN_FEET, 0), hands: [handL(0, 0, top), handR(0, 0, top)] };
      if (v === 'FR') p.gazeX = 5;
      if (v === 'S') p.side = true;
      if (v === 'B') { p.side = true; p.eyes = 'hidden'; }
      if (v === 'SL') { p.eyes = ['open', 'hidden']; p.gazeX = -5; }
      if (v === 'FL') p.gazeX = -5;
    } else if (WOBBLE[i]) {
      const [dx, hatShift, squash, xs, lift, L, R] = WOBBLE[i], top = TOP + squash;
      p = { dx, hatShift, squash, eyes: 'dot', footOffsets: offsetsFor(xs, dx), feet: lift, hands: [handL(dx, L[0], top + L[1]), handR(dx, R[0], top + R[1])] };
      // 一落地一滑，帽子被吓得弹起来 10，下一帧就砸回头上
      if (i === 53) p.hatLift = 10;
    } else if (i >= 60 && i <= 63) {
      // 手一扑：一帧蹲到最低（压 10、帽子沉 5）、四只脚往外劈开、两只手往下一按（离身 10、按到身子下半截），愣着
      const top = TOP + 10;
      p = { squash: 10, hatDrop: 5, eyes: 'dot', footOffsets: offsetsFor([95, 130, 170, 205], 0), hands: [handL(0, 10, top + 25), handR(0, 10, top + 25)] };
    } else if (i >= 64 && i <= 74) {
      // 回过神来：64–68 还矮着 5，眨两下眼；69 起站直接着滑，两只手放平，70–72 抬眼看她一下（「呼——」）
      const squash = i <= 68 ? 5 : 0, top = TOP + squash;
      p = { squash, eyes: closedAt(64, 67) ? 'closed' : 'open', gazeY: i >= 70 && i <= 72 ? -5 : 0, hands: [handL(0, 5, top + 5), handR(0, 5, top + 5)] };
    } else {
      // 75–77：蹬右脚之前蹲下去，和每一下蹬冰的 7–9 一样
      const k = i - 68, squash = [0, 0, 0, 0, 0, 0, 0, 5, 10, 10][k], top = TOP + squash;
      p = { squash, hatDrop: k >= 8 ? 5 : 0, gazeY: k >= 8 ? 5 : 0, hands: [handL(0, 0, top + 15), handR(0, 0, top + 15)] };
    }
    if (p.eyes === undefined) p.eyes = closedAt(22) ? 'closed' : 'open';
    // 整支都穿着冰鞋站在冰上：每一帧一样高，帽子、包的差分一格不多算
    p.jump = JUMP;
    return p;
  },

  paint(ctx, p, i) {
    // 冰面：三行连着的一块
    ctx.paper.rect(ICE_X0, ICE_TOP, ICE_X1 - ICE_X0, 5, 'skateIceTop', 'ice-top');
    ctx.paper.rect(ICE_X0, ICE_TOP + 5, ICE_X1 - ICE_X0, 5, 'skateIce', 'ice');
    ctx.paper.rect(ICE_X0, ICE_TOP + 10, ICE_X1 - ICE_X0, 5, 'skateIceDeep', 'ice-deep');
    // 刀痕：每一下蹬冰、差点摔那两下滑出去的刀，底下各留一道；差点摔那两下刀尖外头再溅两粒冰屑
    for (const P of PUSHES) scratch(ctx, TARGET[P.s], age(i, P.at));
    for (const S of SLIPS) {
      const a = age(i, S.at);
      scratch(ctx, S.x, a);
      if (a <= 1) S.chips[a].forEach(([x, y], n) => ctx.effects.rect(x, y, 5, 5, 'skateIce', `chip-${n + 1}`));
    }
    // 闪光：亮一下就没
    const g = glintAt(i);
    if (g) glint(ctx, g);
    // 转圈：脸朝哪边，身后那一边拖三道灰的速度线；正面、背面两边各拖一截短的（跟着身子一起抬了 15）
    const v = SPIN[i];
    if (v) {
      const sides = v === 'FR' || v === 'S' ? [-1] : v === 'SL' || v === 'FL' ? [1] : [-1, 1];
      const lines = sides.length === 2 ? [[0, 10], [5, 10], [0, 10]] : [[0, 20], [10, 15], [0, 20]];
      for (const side of sides) lines.forEach(([o, len], j) => {
        const x = side < 0 ? 60 - o - len : 240 + o;
        ctx.effects.rect(x, TOP + 5 + 10 * j, len, 5, 'grey', j === 0 ? `streak-${side < 0 ? 'left' : 'right'}` : undefined);
      });
    }
    // 冰鞋：画在 props 层（手之上、脚之下），每只脚底下一只
    ctx.feet.forEach((f, n) => skate(ctx, f, n + 1));
  },

  check: {
    // 转圈的背面（侧身藏起眼睛）和侧身朝左（正面只留左眼）：43、49 一只都不画，44、50 只画一只
    eyesHidden: [43, 44, 49, 50],
    // 穿着冰鞋站在冰上离地 15，整支都不在 273 上（冰鞋的下沿在）
    airborne: [[0, 89]],
    // 这一支自己的几条（穿着衣服也查）：
    //   一、四只冰鞋每帧整只露着（鞋帮 50、刀尖 25、刀 75、下沿 75）：冰屑、速度线一粒都不许压到鞋上；
    //   二、冰鞋长在脚底下：鞋帮和这只脚一样宽、顶正好接着脚底，刀尖、刀、下沿照着鞋帮排——抬脚、蹬出去、劈开，鞋一格都不跟脚脱开；
    //   三、着冰的那几只立在冰面上：没抬的脚下沿底正好 273，抬起来的整只在冰面上头；
    //   四、冰鞋、冰屑、速度线一粒都不落在帽子层上；
    //   五、手一粒都不压在头顶以上的帽子上——差点摔两只手轮流抡过头顶，睡帽的绒球、风雪帽的毛圈就在帽框两头；
    //       头顶以下只有风雪帽的护耳，手本来就会叠上去，和待机一样，不算；
    //   六、手一个像素都不叠在身子上：和脸同一个 skin，叠上去那一块就看不见；
    //   七、抬起来的脚一个像素都不压在包上：蹬出去、甩出去的脚都在包外头；
    //   八、帽子扣在头上：整支 jump −15，引擎那条只量 jump 0 的帧，这里自己量——帽子没被抬（hatLift）的帧，头顶上面那一行中段一个透明像素都不许有；
    //   九、闪光整颗露着（十字 125、一点 25）：挪到哪都不挨着冰鞋、脚
    verify(i, { pixels, layers, meta, shown, part, pose }) {
      const out = [], W = 300, headTop = Math.round(meta.body.y);
      for (let n = 1; n <= 4; n++) {
        for (const [name, , , w] of SKATE) { const k = shown(`${name}-${n}`); if (k !== w * 5) out.push(`第 ${n} 只冰鞋的 ${name} 只露出 ${k}/${w * 5}`); }
        const foot = meta.parts.find(q => q.tag === `foot-${n}`), boot = part(`boot-${n}`);
        const off = SKATE.filter(([name, dx, dy]) => { const q = part(`${name}-${n}`); return !q || q.x !== foot.x + dx || q.y !== foot.y + dy; });
        if (!boot || boot.w !== foot.w || boot.y !== foot.y + foot.h || off.length) out.push(`第 ${n} 只冰鞋跟脚脱开了：${off.map(([name]) => name).join(' / ') || '鞋帮'}`);
        const sole = part(`edge-${n}`) ? part(`edge-${n}`).y + 5 : -1;
        if (pose.feet[n - 1] === 0 ? sole !== ICE_TOP : sole >= ICE_TOP) out.push(`第 ${n} 只冰鞋下沿底在 ${sole}，${pose.feet[n - 1] ? '抬起来的要在冰面上头' : `着冰的要正好立在冰面 ${ICE_TOP}`}`);
      }
      const lifted = pose.feet.map((v, n) => (v > 0 ? n : -1)).filter(n => n >= 0);
      let onHat = 0, handOnHat = 0, handOnBody = 0, footOnBag = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        const y = Math.floor((k - 3) / 4 / W), hand = layers['hand-left'][k] || layers['hand-right'][k];
        if (layers.hat[k] && (layers.effects[k] || layers.props[k] || layers.lettering[k])) onHat++;
        if (layers.hat[k] && hand && y < headTop) handOnHat++;
        if (layers.body[k] && hand) handOnBody++;
        if (layers.bag[k] && lifted.some(n => layers[`feet-${n + 1}`][k])) footOnBag++;
      }
      if (onHat) out.push(`冰鞋、冰屑、速度线压在帽子上 ${onHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      if (handOnBody) out.push(`手叠在身子上 ${handOnBody} 个像素，和脸同色看不见`);
      if (footOnBag) out.push(`抬起来的脚压在包上 ${footOnBag} 个像素`);
      if (!pose.tool.hatLift) {
        let gap = 0;
        const b = meta.body, row = headTop - 1;
        for (let x = Math.round(b.x) + 30; x < Math.round(b.x) + Math.round(b.w) - 30; x++) if (!pixels[(row * W + x) * 4 + 3]) gap++;
        if (gap) out.push(`帽子离头：头顶上面那一行露出 ${gap} 个透明像素`);
      }
      const g = glintAt(i);
      if (g && shown('glint') !== (g.peak ? 125 : 25)) out.push(`闪光只露出 ${shown('glint')}/${g.peak ? 125 : 25}`);
      return out;
    }
  }
};
