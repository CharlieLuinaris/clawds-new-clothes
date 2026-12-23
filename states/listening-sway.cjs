// clawds-new-clothes · states/listening-sway.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 坐着听：曲子放着、他没在弹的时候，他坐在小琴凳上跟着摇。
// 第二批（乐器那一批）；48 帧（3.2 秒）一圈，和待机、提灯一样是「等人」的循环，接入方不按 bpm 走的时候就原样循环放。
//
// 姿势：坐在弹琴那张小琴凳上（离地 10，凳面、凳腿一个数都不差，那边改了这边跟着改），两只爪子搭在膝盖上
// （画在 110–130 / 170–190 × 228–248，叠在马甲上用 skinSide，手底不过身子底 253），身子左右慢慢摇 ±10，
// 帽子跟着身子走、晚一帧，摇到头那几帧帽檐再多甩出去 5（「帽檐跟着」），到头那一下点一下头。
// 半眼——在听、在想，不困；摇到两头那几帧闭眼享受一下；22–23 眨一下眼（这一批里只有它用 22）。
// 70pt 下靠三样读出来：底下一张凳子、整个人一左一右地歪、左右两颗 gold 音符一颗接一颗往上飘。
//
// 节拍（48 帧，左右各一次）：身子横移 dx = 10·sin(2π·i/48) 对到 5 格——0–1 正中，2–6 往右 5，7–17 到右边 10，18–22 回 5，
// 23–25 正中，26–30 往左 5，31–41 到左边 10，42–46 回 5，47 正中接回 0。脚、凳子不跟着走（脚 footOffsets 钉住），
// 身子一级一级错开 5，帽子再错一级——和第一批歪头疑惑一样不用 lean。
// 摇到头（12、36）身子一帧压 10、帽子沉着一起点下去（全片那一下一帧到位的大步），下一帧回 5、再下一帧回正；
// 那一下右脚（12）/ 左脚（36）往前一踢。包随横移自动甩的角度在这里抵掉（横移一步 5，包会被甩 10°，包角甩进右脸）。
//
// 复用：凳子和坐姿是弹琴那一套；音符是弹琴那一颗；摇和帽子落后是晕乎乎的「身子晃、帽子补」；点头是打电话的压 5 帽沉 5 加深到 10；
// 半眼是鼓脸的半眼。
//
// 表情包定帧第 12 帧：摇到右边、闭眼点头、帽檐甩出去、两边音符——「好听」；首帧（静图）是正中、半眼、两颗音符，一眼看得出在听。
//
// beatFrames [12, 36]：左右两个极点。接入方让放着的那首歌的强拍落在这两帧上，他就是一拍往一边摇；verify 核这两帧正好是 |dx| 最大、
// 而且是点头最深（压 10）的那一帧，别的帧都不是。
//
// 这一支的动态档是「慢 / 快」，不另分段：同一圈 48 帧，快慢交给接入方按拍步进时一边摇几拍——
//   快：一边一拍，一拍 24 帧，每一拍都落在 12 或 36 上；
//   慢：一边两拍（一小节摇一个来回），一拍 12 帧，隔一拍落一次 12 / 36，中间那一拍落在 0 / 24（正中、身子还在走，不点头）。
// 分成两段的话两段画的是同一个摇法，只是放的快慢不一样——快慢本来就是步进速度的事，再分段只是把同一圈抄两遍。
// 快档 bpm 高时帧间隔会很短（120 bpm 一帧 21ms），接入方可以一次走 2 帧：12、36 都是偶数，照样踩在拍上。
const SIT = -10;
const POLES = [12, 36];
const DX = i => 5 * Math.round(2 * Math.sin(2 * Math.PI * i / 48));
// 八分音符（和弹琴那一颗一样）
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
const cells = rows => rows.join('').split('').filter(c => c === '1').length * 25;

module.exports = {
  id: 'listening-sway',
  label: '坐着听',
  frames: 48,
  ms: [70, 60, 70],
  group: 'core',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 正中半眼（静图）/ 往右 / 右极点点头（表情包）/ 回来 / 眨眼 / 往左 / 左极点点头 / 回来
  keyframes: [0, 6, 12, 18, 22, 30, 36, 42],
  stickerFrame: 12,
  beatFrames: POLES,

  pose(i, { closedAt }) {
    const dx = DX(i), prev = DX((i + 47) % 48);
    // 帽子：身子挪的那一帧留在原地（晚一帧），到头那几帧多甩出去 5
    let hatShift = -(dx - prev);
    if (i >= 10 && i <= 14) hatShift = 5;
    if (i >= 34 && i <= 38) hatShift = -5;
    const nod = POLES.includes(i) ? 10 : POLES.includes(i - 1) ? 5 : 0;
    const savor = (i >= 8 && i <= 16) || (i >= 32 && i <= 40);
    const feet = [0, 0, 0, 0];
    if (i === 12) feet[3] = 5;
    if (i === 36) feet[0] = 5;
    return {
      jump: SIT, dx, squash: nod, hatShift, hatDrop: 5,
      eyes: savor || closedAt(22) ? 'closed' : 'half',
      // 爪子搭在膝盖上：跟着身子走、跟着点头沉
      hands: [{ x: 120 + dx, y: 223 + nod, color: 'skinSide' }, { x: 160 + dx, y: 223 + nod, color: 'skinSide' }],
      feet,
      footOffsets: [-dx, -dx, -dx, -dx],
      bag: { a: -2 * (dx - prev) }
    };
  },

  paint(ctx, p, i) {
    // 琴凳（和弹琴那一张一模一样）
    ctx.paper.rect(85, 253, 130, 5, 'leather', 'stool');
    ctx.paper.rect(90, 258, 5, 15, 'leather');
    ctx.paper.rect(205, 258, 5, 15, 'leather');
    // 两颗音符一左一右轮流往上飘：一颗 24 帧（每 4 帧上 5，飘六格回原处），左边那颗晚半圈；48 帧正好两圈，接回 0 不跳
    const a = Math.floor((i % 24) / 4), b = Math.floor(((i + 12) % 24) / 4);
    ctx.effects.pattern(NOTE, 250, 190 - 5 * a, 'gold', 5, 'note-right');
    ctx.effects.pattern(NOTE, 30, 190 - 5 * b, 'gold', 5, 'note-left');
  },

  check: {
    // 整支坐在凳上离地 10
    airborne: [[0, 47]],
    // 这一支自己的三条（穿着衣服也查）：
    //   一、音符一粒都不落在帽子层上——帽子摇到一边再甩 5，睡帽的绒球、风雪帽的毛兜都跟着往外走，音符得一直在它们外头；
    //   二、两颗音符整颗露着；
    //   三、beatFrames 正好是左右两个极点：|dx| 最大、点头最深（压 10）的那两帧
    verify(i, { layers, shown, pose }) {
      const out = [];
      let fxOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) if (layers.hat[k] && (layers.effects[k] || layers.props[k] || layers.lettering[k])) fxOnHat++;
      if (fxOnHat) out.push(`音符落在帽子上 ${fxOnHat} 个像素`);
      for (const tag of ['note-right', 'note-left']) if (shown(tag) !== cells(NOTE)) out.push(`${tag} 只露出 ${shown(tag)}/${cells(NOTE)}`);
      const pole = Math.abs(pose.dx) === 10 && pose.squash === 10;
      if (pole !== module.exports.beatFrames.includes(i)) out.push(pole ? `第 ${i} 帧是极点（摇到头、点头最深），beatFrames 里却没有它` : `第 ${i} 帧登记在 beatFrames 里，可它不是极点`);
      return out;
    }
  }
};
