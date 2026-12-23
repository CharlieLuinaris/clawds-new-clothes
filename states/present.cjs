// clawds-new-clothes · states/present.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 送礼物：右手把一个红礼物盒托过头顶，盒子晃两下差点掉，左手一下窜上去扶住；
// 松一口气，转个身把礼物抱到身前，蹲一下、蹦起来往前一递，眯着眼笑；落地那一帧帽子扣在头上，晚半拍才沉下去；
// 捧着递了一会儿，又转回正面把它托回头顶，接回第一帧。
//
// 她 12/23 发来的录屏（别处的 Clawd 托着礼物盒）拆开看是两样东西轮着来：
// 正面把盒子顶在头上（晃、往一边滑），和侧过身把盒子捧在身前往前送。点子和节拍照它，像素、比例、画风全是我们家的小家伙。
//
// 递的那一段为什么侧身：正面抱在胸前的东西，顶边得在 body.y + 25 以下（脸正中、两眼底下留空，不然读成一张嘴，
// 捧心比心第一版就是这么被打回来的）；可他身子只有 55 高，盒子连蝴蝶结 50 高，正面抱着不是压到眼睛那一行、就是戳进地里。
// 试过正面抱着、正面蹦起来时盒子大一号（「凑近她」），眯眼的「∩」两只脚都压在盒角上，30pt 下脸和盒子糊成一块。
// 侧过来，盒子在身子前头（画面右边），脸一点不挡，30pt 下也是一个小人把一个红盒子递出去——录屏里也是这么递的。
//
// 盒子：正面 50×35 + 蝴蝶结 30×15，5px 一格。盒身 presentRed、右边一列和底下一行 presentRedDark（暗面，
// 帽带右头也是暗的，光从左边来）；金丝带一竖 10 宽、一横 5 高，十字压在暗面上那一截用老伦敦的 gold，比 presentGold 暗一档；
// 蝴蝶结两个圈中间各掏一格空、底下一行是结。三个色都是她点的（#b8323c / #8c2430 / #e2b04a），只进这一支的色表。
// 整个盒子画在最底的 paper 层：托着它的手画在盒角前面（手层在 paper 上面），像手指真扣在盒子上；
// 帽子、衣服、身子也都在它上面——所以 verify 每帧量「盒子除了手压着的那一块，一个像素都没被别的东西盖住」，
// 盒子永远只在头顶上、身子前头，不躲到谁后面。
const FACE = [
  'RRRRGGRRRD',
  'RRRRGGRRRD',
  'RRRRGGRRRD',
  'GGGGGGGGGg',
  'RRRRGGRRRD',
  'RRRRGGRRRD',
  'DDDDggDDDD'
];
const BOW = ['..GG..GG..', '..G.GG.G..', '...GGGG...'];
const COLOR = { R: 'presentRed', D: 'presentRedDark', G: 'presentGold', g: 'gold' };
const BOX_PIXELS = [...FACE, ...BOW].join('').replace(/\./g, '').length * 25;   // 2050：盒面 70 格、蝴蝶结 12 格

// 手的「画出来的左上角」换成姿势坐标：收尾会把左手往左挪 10、右手往右挪 10、两只都往下 5
const L = (x, y) => ({ x: x + 10, y: y - 5, a: 0 });
const R = (x, y) => ({ x: x - 10, y: y - 5, a: 0 });
const DOWN_L = (dx = 0, dy = 0) => ({ x: 80 + dx, y: 218 + dy, a: 0 });

// 头顶：盒面 125–175 × 118–153，蝴蝶结 135–165 × 103–118。盒底到礼帽顶（168）空 15 行、到贝雷帽的顶粒（163）空 10 行。
// 她说的「举过头顶时在帽顶之上留一格空」：晃得最低的那一下（第 5 帧往左歪 10°），盒角离礼帽还空 7 行、离贝雷帽顶粒正好空 5 行——
// 四套衣服和还在画的圣诞那套草稿都量过，verify 每帧都量。
// 右手托在盒底右下角：画在 165–185 × 138–158，比盒子往右伸出 10、往下伸出 5，手底离帽顶还空 10 行。
// 六种托法摆在一起比过：托在正中间像盒子插在一根柱子上，贴在盒子右边像捏着侧面硬举，手藏得太里像盒子上贴了块肉色；
// 压在角上、往外往下各露一截，最像「一只手把它托起来」。左右晃都绕着手转（转心在手里那一点 (170, 153)），盒子是在手上晃，不是凭空转
const UP = { x: 125, y: 118 };
function overhead({ a = 0, sx = 0, sy = 0, both = false, dx = 0, lx = 0, ly = 0 } = {}) {
  const x = UP.x + sx + dx, y = UP.y + sy;
  return {
    box: { x, y, a, cx: x + 45, cy: y + 35 },
    // 左手扶住时托在左下角，和右手左右对称（画在 115–135 × 138–158）；lx / ly 是扶上去那一帧往盒角里够的那一下
    hands: [both ? L(115 + dx + lx, 138 + sy + ly) : DOWN_L(dx), R(165 + sx + dx, 138 + sy)]
  };
}
// 侧身捧在身前：盒面左上角 (x, y)，右手压在盒子左下那一块前面（往左伸出盒子 5），左手是背后那只、照常垂着。
// 抱着的时候盒子离身子 10（220 起）：风雪帽的毛领比身子两边各宽 10，侧身时伸到 220，盒子再往里就被毛领压掉一角；
// 递出去再往前 15、往上 5（235 起），手跟着伸出去
const HUG = { x: 220, y: 228 }, PUSH = { x: 235, y: 223 };
function front(x, y, jump = 0) {
  return { box: { x, y: y + jump, a: 0 }, hands: [DOWN_L(0, jump), R(x - 5, y + 10 + jump)] };
}

module.exports = {
  id: 'present',
  label: '送礼物',
  frames: 48,
  ms: [70, 60, 70],
  group: 'core',
  // 第三批（1223 圣诞那一批）：接在第二批八支后面，图集、manifest 里前 56 支的位置一个不挪
  batch: 3,
  // 托着 / 往左歪 / 差点掉 / 左手扶住 / 侧身抱着 / 蹦起来递 / 捧着笑 / 托回头顶
  keyframes: [0, 5, 10, 12, 17, 22, 28, 38],
  // 表情包定帧第 28 帧：侧着身子把礼物捧过去、眯着眼笑——「给你的」。首帧（静图）是托在头顶看着她那一张
  stickerFrame: 28,
  palette: { presentRed: '#b8323c', presentRedDark: '#8c2430', presentGold: '#e2b04a' },

  pose(i, { closedAt }) {
    // 0–3、39–47 托在头顶，看着她（首帧就是静图）；45–46 眨一下眼：48 帧的动作才有的起始帧，老动作没人用
    if (i <= 3 || i >= 39) {
      const o = overhead();
      return { hands: o.hands, eyes: closedAt(45) ? 'closed' : 'open', tool: { box: o.box } };
    }
    // 4–7 晃第一下：往左歪 5、10、5，回正；眼睛往左上瞟着它
    if (i <= 7) {
      const a = [-5, -10, -5, 0][i - 4];
      const o = overhead({ a });
      return { hands: o.hands, gazeY: -5, gazeX: i <= 6 ? -5 : 0, tool: { box: o.box } };
    }
    // 8–11 晃第二下：往右歪 10、20、25，盒子连手往右滑 5、10——差点掉；人往右挪 5 去够，眼睛吓成两粒小点，10–11 定住一拍
    if (i <= 11) {
      const k = i - 8, a = [10, 20, 25, 25][k], sx = [0, 5, 10, 10][k], dx = k ? 5 : 0;
      const o = overhead({ a, sx, dx });
      return { dx, hands: o.hands, eyes: k ? 'dot' : 'open', gazeY: -5, gazeX: 5, tool: { box: o.box } };
    }
    // 12 左手一帧从身侧窜上去扶住左下角（全片第一个大步），盒子被扶回 10°；13 摆正，人回到正中，两只手托着
    if (i === 12) {
      const o = overhead({ a: 10, sx: 5, dx: 5, both: true, lx: 5, ly: -5 });
      return { dx: 5, hands: o.hands, eyes: 'dot', gazeY: -5, tool: { box: o.box } };
    }
    // 14–15 松一口气：闭眼、人矮 5、帽子沉 5；16 睁眼看她
    if (i <= 16) {
      const phew = i === 14 || i === 15;
      const o = overhead({ both: true });
      return { squash: phew ? 5 : 0, hatDrop: phew ? 5 : 0, eyes: phew ? 'closed' : 'open', gazeY: i === 13 ? -5 : 0, hands: o.hands, tool: { box: o.box } };
    }
    // 17 一帧转成侧身、把盒子从头顶抱到身前（第二个大步），压 5 接住分量；18–20 抱着，低头看它
    if (i <= 20) {
      const f = front(HUG.x, HUG.y + (i === 17 ? 5 : 0));
      return { side: true, squash: i === 17 ? 5 : 0, gazeX: 5, gazeY: 5, hands: f.hands, tool: { box: f.box } };
    }
    // 21 蹲：压 10、闭眼憋劲，盒子跟着沉 10
    if (i === 21) {
      const f = front(HUG.x, HUG.y + 10);
      return { side: true, squash: 10, eyes: 'closed', gazeX: 5, hands: f.hands, tool: { box: f.box } };
    }
    // 22 蹬起来（离地 20、拉长 5），盒子一下往前递出去 15、往上 5——第三个大步；23 顶点；24 往下落 10；
    // 25 落地压 5、脚往外劈，盒子跟着颠 5；26 帽子这才沉 5：落地那一帧收尾已经把它按回头上，人弹回来了它还压着，晚的半拍在这里；
    // 27–35 捧着递过去、眯着眼笑；30–31 又往上送一下（拉长 5、盒子高 5），不然九帧一动不动。
    // 帽子在这一段全是收尾按起落自己算的：蹬起来那一帧落后 10、往下落那一帧浮起 5，一行没手写。
    // 眯眼时全程往上看 5：「∩」那两只脚落在脸的上半截，压扁的那一帧也不掉进衣服（四套衣服的领口都在 body.y + 30）
    if (i <= 35) {
      const jump = { 22: -20, 23: -20, 24: -10 }[i] || 0;
      const lift = i === 30 || i === 31;
      const squash = i === 25 ? 5 : i <= 23 || lift ? -5 : 0;
      const f = front(PUSH.x, PUSH.y + (i === 25 ? 5 : 0) - (lift ? 5 : 0), jump);
      return {
        side: true, jump, squash, eyes: 'closed', gazeX: 5, gazeY: -5,
        hatDrop: i === 26 ? 5 : 0,
        // 空中四只脚收 5、往中间拢；落地那一帧往外劈
        feet: jump < 0 ? [5, 5, 5, 5] : [0, 0, 0, 0],
        footOffsets: jump < 0 ? [5, 0, 0, -5] : i === 25 ? [-5, 0, 0, 5] : [0, 0, 0, 0],
        hands: f.hands,
        tool: { box: f.box, smile: true }
      };
    }
    // 36 收回来抱着、睁眼往上看——要举回去了；37 蹲 5
    if (i <= 37) {
      const f = front(HUG.x, HUG.y + (i === 37 ? 5 : 0));
      return { side: true, squash: i === 37 ? 5 : 0, gazeX: 5, gazeY: -5, hands: f.hands, tool: { box: f.box } };
    }
    // 38 一帧转回正面、托回头顶（第四个大步），人拉长 5、盒子多举 5；39 起落稳，和首帧逐像素全等
    const o = overhead({ sy: -5 });
    return { squash: -5, hands: o.hands, tool: { box: o.box } };
  },

  paint(ctx, p) {
    const b = p.tool.box;
    // 晃的那几帧整个盒子连蝴蝶结绕手里那一点转；一格一格各转各的，拼起来还是一个整盒子
    const tr = b.a ? { transform: { cx: b.cx, cy: b.cy, a: b.a } } : {};
    const draw = (rows, x0, y0) => rows.forEach((row, r) => [...row].forEach((c, k) => {
      if (c !== '.') ctx.paper.rect(x0 + k * 5, y0 + r * 5, 5, 5, COLOR[c], tr);
    }));
    draw(BOW, b.x, b.y - 15);
    draw(FACE, b.x, b.y);
    // 笑眯眼：闭眼那一横两头各往下补一格 ink，成一个往上挑的「∩」（大笑的画法）；侧身只有一只眼
    if (p.tool.smile) ctx.eyes.forEach((e, n) => {
      const d = e.drawn;
      ctx.effects.rect(d.x - 5, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-a`);
      ctx.effects.rect(d.x + 10, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-b`);
    });
  },

  check: {
    // 侧身那一段照常站在地上，蹦起来的三帧 jump 已经给了，白名单一条都用不着。这一支自己的四条（穿着衣服也查）：
    //   一、盒子每一帧都在、整个露着：除了托着它的手压住的那一块，一个像素都不许被帽子、衣服、身子、脚盖住；
    //   二、盒子和帽子之间至少空一格：帽子层任何一个像素离盒子最近都要隔 5 个空像素（切比雪夫距离 ≥ 6）——
    //       她说的「举过头顶时帽顶之上留一格空」，晃的那几帧、侧身捧着离帽檐最近的那几帧都算进来；举过头顶的手也一样不许挨着帽子；
    //   三、托着盒子的手真的压在盒子上：右手每一帧、左手扶住的 12–16 帧，各压住盒子至少 100 个像素；
    //   四、笑眯眼「∩」两只脚每帧都露全（各 25 个像素）
    verify(i, { pixels, layers, meta, shown }) {
      const out = [], W = 300, box = layers.paper;
      let total = 0, hidden = 0;
      const mask = new Uint8Array(W * W);
      for (let k = 0; k < box.length; k += 4) {
        if (!box[k + 3]) continue;
        total++; mask[k / 4] = 1;
        if (pixels[k] === box[k] && pixels[k + 1] === box[k + 1] && pixels[k + 2] === box[k + 2]) continue;
        if (!layers['hand-left'][k + 3] && !layers['hand-right'][k + 3]) hidden++;
      }
      if (total < BOX_PIXELS * 0.95) out.push(`礼物盒只画出 ${total} 个像素（应该 ${BOX_PIXELS} 上下）`);
      if (hidden) out.push(`礼物盒有 ${hidden} 个像素被手以外的东西盖住`);
      // 头顶以上的手也算进「不许挨着帽子」：并进同一张掩码
      const headTop = Math.round(meta.body.y);
      for (const name of ['hand-left', 'hand-right'])
        for (let k = 3; k < layers[name].length; k += 4) if (layers[name][k] && Math.floor((k - 3) / 4 / W) < headTop) mask[(k - 3) / 4] = 1;
      let near = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        const n = (k - 3) / 4, x = n % W, y = Math.floor(n / W);
        search: for (let v = Math.max(0, y - 5); v <= Math.min(W - 1, y + 5); v++)
          for (let u = Math.max(0, x - 5); u <= Math.min(W - 1, x + 5); u++) if (mask[v * W + u]) { near++; break search; }
      }
      if (near) out.push(`帽子有 ${near} 个像素离盒子或举着的手不到一格（中间要空 5）`);
      const hold = name => { let n = 0; for (let k = 3; k < box.length; k += 4) if (box[k] && layers[name][k]) n++; return n; };
      if (hold('hand-right') < 100) out.push(`右手只压住盒子 ${hold('hand-right')} 个像素，看不出是托着`);
      if (i >= 12 && i <= 16 && hold('hand-left') < 100) out.push(`左手只压住盒子 ${hold('hand-left')} 个像素，看不出是扶着`);
      if (meta.pose.tool.smile)
        for (const tag of ['smile-1-a', 'smile-1-b']) if (shown(tag) < 25) out.push(`笑眯眼缺了一只脚（${tag} 只露 ${shown(tag)}）`);
      return out;
    }
  }
};
