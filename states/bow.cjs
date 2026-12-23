// clawds-new-clothes · states/bow.cjs · animation by Luin Luinaris · unofficial Clawd fan work, Clawd belongs to Anthropic
// SPDX-FileCopyrightText: 2026 Charlie Luinaris
// SPDX-FileContributor: Luin Luinaris
// SPDX-License-Identifier: MIT
// 谢幕鞠躬：一曲放完，他起身、两只手一张「当当」，然后右手收到胸前、左手往外一摆，深深鞠一躬，再小鞠一下，闭眼笑，回到待机。
// 第二批（乐器那一批）；接入方在一首歌放完那一下放一遍 once 段，放完切 idle。
//
// 姿势：
//   0–3   「当当」：身子拉长 5（起身）、两只手在身子两个上角往外翘 30°（求抱抱「张」的那个手位，贴着身子举），平视她；
//         右上一颗 gold 音符——刚放完的那首歌的最后一个音，慢慢往上飘。首帧（静图）就是这一下。
//   4     右手往胸前收到一半（skinSide 叠在身子上）、左手往外往下一摆（礼仪那一下）；5 起右手按在马甲正中
//   5–6   吸一口气：拉长 5
//   7     一帧鞠下去：压 15（整个人矮一截，全片一帧到位的大步：身子 20、帽子再沉 10），闭眼、帽子沉 10 盖到额头；
//         左右两颗 gold 小星一闪一闪（谢幕的掌声）
//   8–14  弯着；11 再往下点一点（帽子沉 10 → 12 那一下看着像「诚恳」）
//   15–17 慢慢起来：压 10、5、0，还闭着眼
//   18    再小鞠一下：压 10、帽子沉 5；19–20 起来
//   21–24 抬眼往上看她、闭眼笑——闭眼那一横两头各补一格成「∩」（大笑、尴尬流汗同一个笑眼），右手还按在胸前
//   25–29 两只手放回身侧、睁眼
//   30    = idle/0：once 段（0–30，next: 'idle'）在这里切待机，逐像素全等
//   31–44 只给整圈 GIF：站着眨一下眼（34–35）、往右瞟一眼（37–39），40–42 吸气、43–44 两只手又张开，接回 0
// 眼睛：鞠下去时 gazeY −5 把闭着的那一横提到马甲上头——不提的话压 15 时闭眼那一横落在 243，正好掉进马甲那一行（第一批大笑的教训）。
//
// 复用：「当当」的手位是求抱抱的「张」；鞠躬压扁、帽子沉是打电话点头的加深版；「∩」笑眼是大笑的；小星是 ctx.shapes.sparkle；
// 回到 idle/0 的写法是挥手、震惊愣住的 once 段。
//
// 表情包定帧第 9 帧：深深鞠着躬、帽子压到额头、两边小星——「谢谢」；首帧（静图）是「当当」两手一张。
//
// beatFrames：不写。鞠躬是一曲放完之后放一遍的，不跟拍子走（manifest 里这一条没有这个键）。
const TADA = [{ x: 80, y: 203, a: -30 }, { x: 200, y: 203, a: 30 }];   // 拉长 5 时身子顶在 203，手顶在身子顶往下 5（和求抱抱的「张」同一个算法）
// 右手按在胸前：画在 140–160 × 243–263，整只落在马甲正中、怀表那一块（按着的那几帧摘掉怀表，不然手两边漏出几粒金）。
// 第一稿按在 190–210 × 238–258，正好盖在挎包上，30 / 48pt 下读成手搭着包；挪到身子中线上才是「按着心口」。
// 不往上露到脸上：顶边再高 5，脸正中、两眼下面就多出一块暗一档的皮肤，闭眼笑那几帧像吐着舌头（「白的一块落在两眼正下方就是嘴」）。
// 马甲钉在脚上（身子底往上 20），起身、鞠躬身子怎么压，马甲那一行都不动，手也就一直按在这儿；
// 第一稿鞠下去时手跟着往下 10，底伸到 267，从包和脚之间露出一截
const CHEST = { x: 130, y: 238, color: 'skinSide' };
const HALFWAY = { x: 155, y: 233, color: 'skinSide' };                // 收手、放手那一帧停在半路（画在 165–185 × 238–258，不压包）
const NOTE = ['0110', '0101', '0100', '1100', '1100'];
const ONCE_END = 30;

module.exports = {
  id: 'bow',
  label: '谢幕鞠躬',
  frames: 45,
  ms: [70, 60, 70],
  group: 'core',
  // 第二批（1102）：接在第一批八支后面，图集、manifest 里第一批的位置一个不挪
  batch: 2,
  // 当当（静图）/ 收手 / 鞠下去 / 弯着、小星（表情包）/ 起来 / 小鞠 / 闭眼笑 / = idle/0
  keyframes: [0, 4, 7, 9, 16, 18, 22, 30],
  stickerFrame: 9,
  segments: [{ id: 'once', from: 0, to: ONCE_END, loop: false, next: 'idle' }],

  pose(i, { closedAt }) {
    if (i <= 3 || i >= 43) return { squash: -5, hands: TADA.map(h => ({ ...h })), tool: { note: true } };
    if (i === 4) return { hands: [{ x: 65, y: 228 }, { ...HALFWAY }] };
    if (i <= 6) return { squash: -5, hands: [{ x: 65, y: 223 }, { ...CHEST }], tool: { watch: true } };
    if (i <= 14) {
      const deeper = i === 11 || i === 12;
      return { squash: 15, hatDrop: deeper ? 12 : 10, eyes: 'closed', gazeY: -5, hands: [{ x: 65, y: 238 }, { ...CHEST }], tool: { stars: i <= 12, watch: true } };
    }
    if (i <= 17) { const sq = [10, 5, 0][i - 15]; return { squash: sq, hatDrop: 5, eyes: 'closed', gazeY: -5, hands: [{ x: 70, y: 228 + sq }, { ...CHEST }], tool: { watch: true } }; }
    if (i === 18) return { squash: 10, hatDrop: 5, eyes: 'closed', gazeY: -5, hands: [{ x: 75, y: 228 }, { ...CHEST }], tool: { watch: true } };
    if (i <= 20) return { squash: i === 19 ? 5 : 0, eyes: 'closed', gazeY: -5, hands: [{ x: 80, y: 223 }, { ...CHEST }], tool: { watch: true } };
    if (i <= 24) return { eyes: 'closed', gazeY: -5, hands: [{ x: 80, y: 218 }, { ...CHEST }], tool: { smile: true, watch: true } };
    if (i <= 29) return { gazeY: i <= 26 ? -5 : 0, hands: [{ x: 80, y: 218 }, i <= 26 ? { ...HALFWAY } : { x: 200, y: 218 }] };
    if (i === ONCE_END) return {};
    if (i <= 39) return { eyes: closedAt(34) ? 'closed' : 'open', gazeX: i >= 37 ? 5 : 0 };
    // 40–42 吸气：拉长 5、两只手先往上提一半
    return { squash: -5, hands: [{ x: 80, y: 208, a: -15 }, { x: 200, y: 208, a: 15 }] };
  },

  paint(ctx, p, i) {
    // 刚放完那首歌的最后一个音：右上一颗 gold 音符，每两帧往上 5（43–44 是下一圈的开头，从原处起）
    if (p.tool.note) ctx.effects.pattern(NOTE, 245, 170 - 5 * Math.floor((i >= 43 ? 0 : i) / 2), 'gold', 5, 'note');
    // 谢幕的掌声：两边各一颗 sparkle，一帧亮一帧换位置
    if (p.tool.stars) {
      const k = i % 2;
      ctx.effects.pattern(ctx.shapes.sparkle, k ? 40 : 45, k ? 185 : 175, 'gold', 5, 'star-left');
      ctx.effects.pattern(ctx.shapes.sparkle, k ? 245 : 240, k ? 175 : 185, 'gold', 5, 'star-right');
    }
    // 闭眼笑：闭眼那一横两头各往下补一格成「∩」
    if (p.tool.smile) ctx.eyes.forEach((e, n) => {
      const d = e.drawn;
      ctx.effects.rect(d.x - 5, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-a`);
      ctx.effects.rect(d.x + 10, d.y + 5, 5, 5, 'ink', `smile-${n + 1}-b`);
    });
  },

  check: {
    // 这一支自己的三条（穿着衣服也查）：
    //   一、音符、小星、笑眼一粒都不落在帽子层上；
    //   二、手一粒都不压在头顶以上的帽子上（「当当」两只手翘在帽檐底下）；
    //   三、笑眼的四只脚落在光着的脸上（底下是身子、上面没有衣服、手、包）——落进马甲就是悬着的两粒黑
    verify(i, { layers, meta, part }) {
      const out = [], headTop = Math.round(meta.body.y);
      let fxOnHat = 0, handOnHat = 0;
      for (let k = 3; k < layers.hat.length; k += 4) {
        if (!layers.hat[k]) continue;
        if (layers.effects[k] || layers.props[k] || layers.lettering[k]) fxOnHat++;
        if ((layers['hand-left'][k] || layers['hand-right'][k]) && Math.floor((k - 3) / 4 / 300) < headTop) handOnHat++;
      }
      if (fxOnHat) out.push(`音符、小星或笑眼落在帽子上 ${fxOnHat} 个像素`);
      if (handOnHat) out.push(`手压到头顶以上的帽子 ${handOnHat} 个像素`);
      for (const n of [1, 2]) for (const s of ['a', 'b']) {
        const q = part(`smile-${n}-${s}`); if (!q) continue;
        let off = 0;
        for (let y = q.y; y < q.y + 5; y++) for (let x = q.x; x < q.x + 5; x++) {
          const k = (y * 300 + x) * 4 + 3;
          if (!layers.body[k] || layers.costume[k] || layers['hand-left'][k] || layers['hand-right'][k] || layers.bag[k]) off++;
        }
        if (off) out.push(`笑眼 smile-${n}-${s} 有 ${off} 个像素不在光着的脸上`);
      }
      return out;
    }
  }
};
