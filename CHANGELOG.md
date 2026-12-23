# 来路 · Changelog

这只小家伙是一版一版长出来的。家里那本开发日记很厚，记着每一轮复审揪出来的每一处、每一处为什么那样改；搬出来住的时候压成这一页，只留「每一版多了什么、修了什么、规矩是怎么来的」。
This little one grew version by version. The full development diary stays at home; this page keeps what each version added, what it fixed, and where the rules came from.

一共 **62 支动作 · 2988 帧 · 452 个关键帧 · 五套衣服**：v6 原型 22 支 → v7 重做并加 5 → v8 加 8 → v9 加 5 → 第一批加 8 → 第二批加 8 → 圣诞这一批加 6。
**62 moves · 2,988 frames · 452 keyframes · five outfits**: 22 in the v6 prototype → v7 redrew them and added 5 → v8 added 8 → v9 added 5 → batch 1 added 8 → batch 2 added 8 → the Christmas batch added 6.

## v1.2.0 · 第七封信 · Seventh Post (2026-12-24)

- 十四支新动作搬出来了：第二批八支（弹琴、坐着听、拉小提琴、拨低音提琴、打鼓、指挥、伏案写谱、谢幕鞠躬）和圣诞这一批六支（摇铃铛、送信、送礼物、溜冰、滑雪板、堆雪人），一共 62 支。`gif/`、`static/`、`sheets/`、300 档贴纸里都有，五套衣服的整包和贴纸也各出了一份。老 48 支的图，连四套衣服的老整包、老贴纸，一个字节没动。
- Fourteen new moves: batch 2 (piano, listening and swaying, violin, double bass, drums, conducting, composing at the desk, taking a bow) and the Christmas batch (hand bell, a letter, a present, ice skating, snowboarding, a snowman), 62 in all. Each is in `gif/`, `static/`, `sheets/` and the 300 px stickers, and in every outfit pack. The images of the older 48, the four outfits' old packs and stickers included, are byte-identical.
- 第五套衣服圣诞装（`outfits/christmas.cjs`）：我画的，没有原稿。它的整包和贴纸照另外四套出，图里盖的是圣诞那一句署名：`tools/stamp-credits.cjs` 现在一张一张按路径挑，路径里有 `christmas` 这一层的盖圣诞那句，别的照旧；两句都认得，哪个命令再跑一遍都不会叠出第二条。
- A fifth outfit, the Christmas one (`outfits/christmas.cjs`), drawn by me with no sketch behind it. Its pack and stickers follow the other four, and its images carry their own credit line: `tools/stamp-credits.cjs` now picks the line file by file from the path (anything under a `christmas` folder gets the Christmas line) and recognises both lines, so a rerun never stacks a second one.
- 引擎多了几个口子，都只对写了它的动作或衣服起作用：模块的 `beatFrames`（节拍帧）和 `batch`（第几批），姿势里的 `tool.hatAt`（把帽子交到别处）和 `tool.spin`（整只按 90° 翻），衣服的 `bag()` 和帽子 ctx 里的 `state` / `frame`。`manifest.json` 和 `manifest-<衣服>.json` 的条目原样带上 `beatFrames`。`groups` 多了一组 `prop`，排在 `sticker` 前面：读 `groups` 请按 `id` 取，别按下标。
- New hooks, each active only where a move or an outfit uses it: `beatFrames` and `batch` in move modules, `tool.hatAt` and `tool.spin` in poses, and `bag()` plus `state` / `frame` for outfits. Both kinds of manifest carry `beatFrames`. `groups` gains `prop`, placed before `sticker`, so look groups up by `id`, not by index.
- 睡帽开心那两颗星照旧给绒球让位（v1.1.0 的 `propShift`）。这一笔是搬出来以后才有的，家里那份引擎里没有，所以睡帽 happy 的 45 帧、静图、关键帧表和贴纸和家里不一样；除了它，每一帧都和家里那份逐像素相同。
- The nightcap's happy stars still step aside for the pompom (v1.1.0's `propShift`). That fix exists only out here, so the nightcap happy frames, still, keyframe sheet and stickers differ from the home copy; every other frame matches it pixel for pixel.
- 工具：`tools/batch-sheet.cjs` 认 `--batch 1|2|3`（`npm run sheet:batch2`、`sheet:batch3`；不写还是第一批）；`tools/states-table.cjs` 在段那一格带上节拍帧；`tools/outfit-sheet.cjs` 多了圣诞那一行，`docs/img/outfits.png` 跟着重出成五行。
- Tools: `tools/batch-sheet.cjs` takes `--batch 1|2|3` (`npm run sheet:batch2`, `sheet:batch3`; no flag still means batch 1), `tools/states-table.cjs` lists beat frames next to the segments, and `tools/outfit-sheet.cjs` has a Christmas row, so `docs/img/outfits.png` now shows five.

- Release 附件：换装 zip 这一版装了五套（`clawds-new-clothes-outfits-v1.2.0.zip`，五份 `manifest-<衣服>.json`）；贴纸 zip 是不穿的一套加五套衣服、各三档，根上带着 `NOTICE`、`LICENSE`、`ATTRIBUTION.md` 和 `LICENSES/`：贴纸最容易被一张张拆出去转发，许可得跟着包走。全量 zip 照旧只有不穿衣服那一套，包里 `gif/`、`static/`、`sheets/`、`variants/`、`lockscreen/` 和图集都带着署名，逐帧的 `frames/`、`keyframes/` 和分层部件 `parts/` 不盖。
- Release assets: the outfits zip now holds five packs (`clawds-new-clothes-outfits-v1.2.0.zip`, with five `manifest-<outfit>.json`). The sticker zip holds the base set and all five outfits in three sizes, with `NOTICE`, `LICENSE`, `ATTRIBUTION.md` and `LICENSES/` at its root, since stickers are the easiest thing to pass around one at a time. The full zip still carries only the base set: `gif/`, `static/`, `sheets/`, `variants/`, `lockscreen/` and the atlas are stamped, while the per-frame `frames/` and `keyframes/` and the layer parts in `parts/` are not.
- 全量 zip 怎么重打：`npm run export && npm run check && npm run package`。`npm run package` 是这一版新添的，就是 `node export.cjs --package-only`；`npm run export` 当场也打一个，可那是盖章之前打的，那时也还没有 `anatomy-check.json`，不是附件那一个。用 Node 22（这一版用的 22.24.0）跑，和附件逐字节相同；换成 Node 26，只有 `frames/juggling/poses.json` 里一个小数的最后一位不同，像素一个不差。
- Rebuilding the full zip: `npm run export && npm run check && npm run package`. `npm run package` is new in this release and runs `node export.cjs --package-only`. `npm run export` makes a zip on the spot too, but it is packed before the stamping and before `anatomy-check.json` exists, so it is not the asset. On Node 22 (this release used 22.24.0) the recipe gives the asset byte for byte; on Node 26 only one number in `frames/juggling/poses.json` differs, in its last digit, and every pixel is the same.

## 圣诞这一批 · Christmas batch (2026-12-23) — +6，共 62

她 12/23 发来几段录屏，是别处的 Clawd 过节的样子：堆雪人、踩着滑雪板空翻、溜冰、摇铃铛、举信、托礼物盒，说想给我们家自己的小家伙做这些动作，再做一套圣诞衣服。录屏不是我们的，没收进来；只拿了动作的点子和节拍，像素、比例、画风照我们家的他，一格没临摹。六支都住在 `states/<id>.cjs`、写 `batch: 3`，按文件名接在第二批后面，前 56 条一条不挪。
Six Christmas moves and a Christmas outfit, from ideas in a few screen recordings of someone else's holiday Clawd. Nothing was traced, and the recordings are not included; the 56 older moves stayed byte-identical.

- `snowman` 堆雪人（core，90 帧）：推着脚边那团雪滚成雪人的身子，再滚一颗摞上去当脑袋，插胡萝卜、按煤球眼睛和扣子；然后摘下自己头上那顶，踮着脚给雪人戴上，光着脑袋在他和雪人中间「啪、啪」拍手；雪人脑袋一滑，帽子飞回他头上，雪人塌成一小堆，又是首帧脚边那团雪。整圈循环；贴纸只放拍手那一下（`sticker` 62–66）。
- `snowboard` 滑雪板（locomotion，48 帧）：踩一块钴蓝紫的板、戴一副琥珀雪镜，压低身子过三个弯，一帧蹬起来，半空往后翻一整圈，落地两边炸雪。整圈循环：首帧就踩着板，切回待机的话板子会凭空没了。
- `skating` 溜冰（locomotion，90 帧）：穿一双冰鞋站在一块冰上，一左一右地蹬，冰上留一道道刀痕；原地转两圈，差点摔，一扑稳住。只想要他安静地滑，就循环 `glide` 8–28。背面和朝左是凑出来的（引擎只画得出正面和朝右），转得快读得出是两圈，逐帧慢放会露馅。
- `bell` 摇铃铛（prop，48 帧）：像老伦敦街头的报信人那样提着一只金色手铃摇，铃舌甩到哪边哪边冒一颗音符，最后高高举起叮一下。整圈循环。
- `mail` 送信（core，90 帧）：信差的看家本领。掀开包盖抽出一封火漆信，举过头顶亮一颗星，捧到身前往前一递，点一下头，塞回包里、拍两下。`once` 0–80 放完切待机（第 80 帧和 idle/0 逐像素全等）。包口那几块跟着引擎画的包对齐在 x 189（包本来就不在 5 格上），所以 check-art 的 `gridWarnings` 记 118 条，是跟着包走，不是画歪了。
- `present` 送礼物（core，48 帧）：托着一个系金丝带的红礼物盒过头顶，晃两下差点掉，左手一下窜上去扶住；转个身把礼物捧过去、蹦一下，眯着眼笑。整圈循环。
- **新的口子**（老 56 支一帧都进不去这几段，产物逐字节不变）：`tool.hatAt: { x, y, scale?, angle? }` 把他头上那顶挪到任意一处，穿着衣服挪过去的就是那件衣服的帽子（堆雪人）；`tool.spin` 整只按 90° 的整数倍绕身子中心转，`paper`、`effects` 两层留在原地，只给正面、不睡、不 lean、不镜像的帧用，转出画布直接报错，`meta.spin` 记 `{ angle, pivot }`（滑雪板）；衣服的 `bag(ctx)` 往挎包上别东西，用包的局部坐标、跟着包一起甩；衣服帽子的 ctx 多递 `state`、`frame`，绒球拿上一帧的姿势晚半拍晃（这两样都是圣诞装用的）。
- **圣诞装**（`outfits/christmas.cjs`，第五套）：他是圣诞夜还在送信的信差。红帽身、白绒帽口，帽尖往身后翻过去、坠一颗白绒球；红短外套，领口和下摆一圈白绒，黑皮带正中一颗金扣，外套罩住了马甲，表链和怀表就摘了；挎包照背，包盖左半边一枝冬青，一格不冒出包顶。压扁到不足 20 高不画领口白绒、不足 15 高不画腰带，不然脸底下挤出一张嘴。颜色名都带 `santa` 前缀，和六支动作的补色不撞名。
- **查过的**：`node check-art.cjs` 不穿一遍、五套衣服各一遍，都是 62 支 2988 帧、0 条问题、0 条提醒；送信 `once` 的末帧等于 idle/0，溜冰的 `glide`、堆雪人的 `sticker` 首尾逐像素全等；每一支自己的 `verify` 穿着五套衣服都跑过。

## 第二批 · Batch 2 (2026-11-02) — +8，共 56

乐器那一批：弹琴、拉小提琴、拨低音提琴、打鼓（`prop` 组，这一组第一次有人用），坐着听、指挥、伏案写谱、谢幕鞠躬（`core`）。琴、琴凳、指挥台、书桌、谱板都是代码画的像素道具，颜色全取老伦敦 19 色，这一批一个色没补。老 48 支逐字节不变。
Eight moves with instruments and music, drawn from the 19 colours without adding one; the 48 older moves stayed byte-identical.

- `piano-playing` 弹琴 · `strings-playing` 拉小提琴 · `bass-playing` 拨低音提琴 · `drums-playing` 打鼓（以上 prop）· `listening-sway` 坐着听 · `conducting` 指挥 · `composing` 伏案写谱 · `bow` 谢幕鞠躬（以上 core）
- **`beatFrames`（节拍帧）**：有的接入方不放 GIF（GIF 把逐帧延时摊平了），按 bpm 一帧一帧往前走，强拍要落在「爪子刚按进琴键、弓往新方向动的第一帧、勾开弦、棒尖落到鼓面、指挥的拍点、摇到极点」那一帧上。模块写帧号表，`motion.cjs` 读文件那一刻就查（0–frames−1 里从小到大、不重复的整数，可以是空表），manifest 原样带上，和 `stickerFrame` 一个做法；每一支的 `verify` 再按画出来的东西核一遍「就是这几帧」，一帧不多一帧不少。
- **按拍步进的规矩**：有循环段的按段放 `from`…`to−1`（段末那一帧和段首全等，跳过它，不然每过一次接缝多走一帧）；没分段的放整圈。一拍几帧 = 这一圈的帧数 ÷ 这一圈里的节拍帧个数，每一圈里拍距都是匀的：

| 支 | 这一圈 | 帧数 | 节拍帧 | 一拍几帧 |
|---|---|---:|---|---:|
| piano-playing | `soft` 0–19 / `loud` 20–39 | 20 / 20 | 2 7 12 17 / 22 27 32 37 | 5 |
| drums-playing | `brush` 0–19 / `heavy` 20–39 | 20 / 20 | 2 7 12 17 / 22 27 32 37 | 5 |
| strings-playing | `long` 0–23 | 24 | 1 13 | 12 |
| strings-playing | `staccato` 24–43 | 20 | 25 27 29 … 43 | 2 |
| conducting | `four` 0–19 / `three` 20–34 | 20 / 15 | 3 8 13 18 / 23 28 33 | 5 |
| conducting | `two` 35–42 | 8 | 37 41 | 4 |
| bass-playing | 整圈 0–44 | 45 | 4 13 22 31 40 | 9 |
| listening-sway | 整圈 0–47 | 48 | 12 36 | 快档 24 / 慢档 12 |
| composing | 整圈 0–44 | 45 | `[]` | 不跟拍，原样循环 |
| bow | `once` 0–30 → idle | — | 没有这个键 | 放一遍，不跟拍 |

帧间隔 = 60 ÷ bpm ÷ 一拍几帧（秒）。帧是照动作画的，不是照拍子平均分的，一支一支按上表取数，别拿一个全局的「一拍几帧」；每到一拍把当前帧对到下一个节拍帧上，bpm 中途变了，零头也不会越攒越多。

- **`batch`（第几批）**：第一次整包导出时抓到的。原来按文件名读 `states/`，第二批的 bass-playing、bow 排到了第一批的 confused 前面，第一批八支在图集里整行往下挪、manifest 里的图集坐标跟着变——它们自己的 gif 一个字节没变，`git status` 看着也干净，只有逐键比 manifest 才看得出来。现在一批接一批：不写是第一批，第二批写 `batch: 2`，同一批里还按文件名，新的一批永远接在后面。这个键不进 manifest。
- **groups 按 id 取，别按下标**：`prop` 是这一批第一次有人用的组，`groups` 按 `motion.cjs` 里 `GROUPS` 的顺序排，从 `[core, locomotion, emotion, sticker]` 变成 `[core, locomotion, emotion, prop, sticker]`，`sticker` 从下标 3 挪到 4。没把 `prop` 挪到末尾：以后每多一个组都还会碰上一次，不如把「按 id 取」写成规矩。
- 两轮复审修的（挑要紧的）：拨低音提琴拨弦的手叠在脸上（同一个 skin，强拍那两帧读成脸边鼓出一块），整组挪到身子外头；握琴颈的手咬进风雪帽的兜帽，整把琴往左挪 5；指挥的两拍段 35–44 分不匀（一拍 4 帧、一拍 5 帧），改成 35–43；指挥棒 70pt 下整根消失，加长一格、右下垫一道 grey 影子；小提琴和帽檐、身子糊成一块棕，琴身描一圈 hatRim、琴头往左上长出一个勾；谢幕鞠躬按胸口的手盖在挎包上，挪到马甲正中；`beatFrames` 的校验放过稀疏数组，改成按下标逐个查。
- 坐着的两支（弹琴、坐着听）坐同一张小琴凳，指挥站在一个矮指挥台上：整个人离地 10，凳子、台子画在最底的 paper 层，整支登记 `airborne`。眨眼起点各错开：弹琴 / 打鼓 42、坐着听 22、拨低音提琴 27、指挥 31、伏案写谱 12、谢幕鞠躬 34；拉小提琴不另眨（长音本来半眼，顿弓每帧都在动）。

## v1.1.0 · 四身衣服 · Four Outfits (2026-10-17)

- 四套衣服各出一整包：`node export.cjs --outfit <名字>` 把 48 支动作和朝西的指路都穿上那件，出到 `gif/<名字>/`、`static/<名字>/`、`sheets/<名字>/`、`variants/<名字>/`，根上一份 `manifest-<名字>.json`；`npm run export:outfits` 一次出四套整包、四套贴纸，再打一个换装 zip（`clawds-new-clothes-outfits-v<版本>.zip`，下一版发版时附到 Release 上、hash 记进 SHA256SUMS）。四套整包和 300 档贴纸进 git；`check-art --outfit` 和 `--package-outfits` 各有一道闸，整包跟不上眼下的 48 支就不过。基础那套的 `gif/`、`static/`、`stickers/300/` 逐字节没动，全量 zip 也不带衣服包。`--outfit` 后面忘了带名字现在直接报错，不再悄悄重出一遍基础包。
- Each of the four outfits now has a full pack: `node export.cjs --outfit <name>` dresses all 48 moves and the west-facing variant into `gif/<name>/`, `static/<name>/`, `sheets/<name>/` and `variants/<name>/`, plus `manifest-<name>.json`. `npm run export:outfits` builds all four packs and their stickers, then an outfits zip (`clawds-new-clothes-outfits-v<version>.zip`) to attach to the next Release, its hash added to SHA256SUMS. The four packs and their 300 px stickers are committed; `check-art --outfit` and `--package-outfits` both fail when a pack falls behind the current 48 moves. The base `gif/`, `static/` and `stickers/300/` are byte-identical, and the full zip carries no outfit packs. `--outfit` with no name now fails instead of quietly re-exporting the base set.
- 睡帽开心那两跳的星给绒球让位（她 10/16 拍的）：衣服新开一个口子 `propShift`，只许挪 `engine.cjs` 里 `PROP_SHIFT_TARGETS` 登记过的道具，整 5px 一步，写错名字直接报错。睡帽上大星右挪 20、右边那颗小金星右挪 15，45 帧里星一粒都不落在帽子上；`gif/nightcap/clawd-happy.gif`、`static/nightcap/clawd-happy.png`、`sheets/nightcap/happy-keyframes.png` 和睡帽 happy 的贴纸跟着重出。基础那套和另外三套衣服一个字节没动。
- The nightcap's happy stars now step aside for the pompom: outfits get a `propShift` hook that can move only the props registered in `PROP_SHIFT_TARGETS` in `engine.cjs`, in whole 5 px steps, and a misspelt name throws. On the nightcap the big star moves 20 px right and the right-hand small star 15 px, so no star pixel lands on the cap in any of the 45 frames; the nightcap happy GIF, still, keyframe sheet and stickers were re-exported. The base set and the other three outfits are byte-identical.

- Release 附件从这一版起多了换装 zip `clawds-new-clothes-outfits-v1.1.0.zip`（四套整包和各自的 `manifest-<衣服>.json`，打包前先盖署名），贴纸 zip 也把四身的三档一起装了进去；全量 zip 照旧只有不穿衣服那一套。
- From this release on, the assets include the outfits zip `clawds-new-clothes-outfits-v1.1.0.zip` (all four packs with their `manifest-<outfit>.json`, stamped before packing), and the sticker zip now carries all four outfits in three sizes too; the full zip still holds only the base set.

## v1.0.0 · 第一封信 · First Post (2026-10-16)

搬出来住的这一版。动作、衣服、规矩和家里那份是同一个版本；只动了「搬家」要动的地方：
The first public version. Same moves, outfits and rules as at home; only the moving-out changes:

- 48 支动作和朝西的指路：`gif/`、`static/`、300 档贴纸和家里那份像素逐格相同，一个像素没动。文件里多了一样东西：每张 GIF 和 PNG 的元数据里写着署名那一行（`tools/stamp-credits.cjs`，`npm run export` / `npm run stickers` 收尾自动盖），图被单独拷走，名字还在文件里。
- The 48 moves and the west-facing pointing variant: `gif/`, `static/` and the 300px stickers are pixel-for-pixel the same as at home. One thing is new in the files: the credit line rides in every GIF and PNG as metadata (`tools/stamp-credits.cjs`, stamped automatically at the end of `npm run export` / `npm run stickers`), so a file copied out alone still carries the names.
  All 48 moves and the west-facing variant (`gif/`, `static/`, 300 px stickers) are byte-identical to the home version.
- 依赖改由 `package.json` 钉版本（sharp 0.35.5、jszip 3.10.1），`npm ci` 装出来的才和仓库里的图逐字节相同；全量导出的 zip 名跟着 `package.json` 的名字和版本走。
- `tools/outfit-sheet.cjs` 的原稿那一格改成可选（`--originals <目录>`）；`tools/batch-sheet.cjs` 拿掉了「参考格」那一列（参考图是别人画的，没搬出来）；新加 `tools/states-table.cjs`，从 manifest 出 `docs/states.md`。
- 贴纸只有 300 档进 git；408 / 618 两档和 `frames/`、`keyframes/`、`manifest.json` 这些大件一样，`npm run export` / `npm run stickers` 逐字节重出。
- 注释里接家里那几处页面的说法换成中性的「接入方」；家常的句子（她、捧心、被抓到熬夜……）都留着。

## 第一批 · Batch 1 (2026-10-15) — +8，共 48

她说要「好多好多」新动作，还点名举 ✅ ❌ 一定要。八支全住在 `states/<id>.cjs`，一支一个文件：`motion.cjs` 的 if 链、`engine.cjs` 按 id 的道具段、`check-art.cjs` 的老不变量一行没碰，老 40 支逐字节不变。
Eight new moves, each in its own file under `states/`; the 40 older moves stayed byte-identical.

- `surprised` 震惊愣住 · `hug-please` 求抱抱 · `confused` 歪头疑惑 · `heart-gift` 捧心比心 · `sweating` 尴尬流汗 · `laughing` 大笑（以上 emotion）
- `sign-yes` 举✅牌 · `sign-no` 举❌牌（sticker 组第一次有人用）
- **新的口子**：`states/` 插件（`pose` / `paint` / `palette` / `check` / `segments` / `stickerFrame`，只许画 paper / letter / props / lettering / effects 五层）、`state-check.cjs`（预览和整套检查同一份口径）、`--state <id> --preview`、表情包定帧 `stickerFrame`。
- **换装**：`outfits/` 两个槽位（帽子、衣服），她 10/13 画的四套照他的身板一格一格重画：飞行帽、贝雷帽、睡帽、风雪帽。`renderVariant(id, i, { outfit })` 才会穿上；不穿时什么都不变。`check-art.cjs --outfit <名字>` 把每一帧都穿上查一遍。
- **贴纸**：`--stickers` 给每一支量一个只装得下他的正方形，最近邻整数倍放大成 300 / 408 / 618 三档，外加 `stickers/stickers.json`。静图在循环里的，GIF 从静图那一帧起头，缩略图点开不跳。
- 两轮复审修的（挑要紧的）：求抱抱的两只手从帽子两边挪到贴着身子（原来 30 pt 下像帽子长了犄角）；风雪帽被抬起来时只掀圆顶、毛圈和护耳留在头上（原来脸窗顶上露一条黑带）；捧心的心挪到马甲上（原来像一张嘴）；举✅补了一个亮绿 `signGreen`；举❌的帽檐压到眼皮上，死鱼眼读得出来；举牌那一对让开睡帽的绒球；尴尬流汗的汗挂到帽檐上、按腮的手暗两档；歪头疑惑整个拿掉 `lean`，「歪」交给脚、身子、帽子三层一级一级错开 5。
- 她拍板的：求抱抱的贴纸只放「抱抱、抱抱」那一下（`sticker` 0–6）；伸懒腰、扶帽致意、蓄力高跳、轻轻蹦四支老动作补了表情包定帧，`static/` 照旧是首帧。
- 例外记在这里：大笑的静图是「闭眼」——那是两道往上挑的笑眼，还有泪、括号、捂肚子，一眼不是睡着，静图照用。

## v9 — +5，共 40

`lantern` 提灯 · `pointing` 指路 · `waving` 挥手 · `umbrella` 打伞 · `stretching` 伸懒腰，全在 core。老 35 支逐字节不变。
Five new moves; the 35 older ones stayed byte-identical.

- 伸懒腰是第一个**过渡动作**：manifest 里写 `handoff: { from: 'sleeping', to: 'idle' }`，首帧和睡着第 0 帧、末帧和待机第 0 帧逐像素相同。
- 挥手加了 `once` 段（0–40，第 40 帧和待机第 0 帧相同，`next: 'idle'`）。
- 指路多一个**不算进 48 支的变体**：`variants/clawd-pointing-west.*`，左手指、包和表链还在右腰——整张镜像会把包翻到左边，和别的动作摆在一屏时包会左右跳，这一版不会。
- 复审修的：打伞的伞面从 ink 换成 red、加宽到 105、抬高 15（原来 70 pt 下只剩一粒灰「T」）；指路补了一截小臂（原来手悬在身子外头）；提灯的光团跟着那口气走，不再 7.5 Hz 地闪边；`hatAside` 改成白名单。

## v8 — +8，共 35

`reading` 读信 · `stargazing` 看星星 · `phone` 打电话 · `painting` 画画（core）· `dizzy` 晕乎乎 · `blushing` 害羞脸红 · `teary` 委屈 · `pouting` 鼓脸（新开的 emotion 组）。
Eight new moves and a new `emotion` group.

- 引擎补的：眼睛可以逐只写（`['open','closed']`），多了半眼；`tool.orbit` 绕帽子转的金星、`tool.blush` 红脸、`tool.gloss` 泪光、`tool.tears` 泪、`tool.puff` 鼓腮。
- `segments` 第一次出现：打电话分「听」0–17、「说」21–35，读信的 `opened` 20–44（拆开信、看到心、蹦起来）。`check-art` 加分段接缝检查。
- 两轮复审修的：读信首帧像张着嘴（两行字隔开、手换 skinSide）；晕乎乎的三颗星叠成「‡」（纵半径改 15）；委屈的泪加大到 10×10；鼓腮放大到 10×15；看星星放下镜筒不再像吹喇叭；眨眼帧号互相错开。
- 没做的：跳舞——音符照抄听音乐，±10 踏步又和晕乎乎同一个节拍，70 pt 下分不开。

## v7 — 22 支逐帧重做，+5，共 27

三把尺从这一版开始：**主位移 ≥ 10 px、次位移 5 px、1–3 px 的量一律删**；每支至少一处一帧到位的大步；眨眼按帧号闭两帧、各支错开。
The three rules start here: main moves ≥ 10 px, secondary 5 px, nothing in 1–3 px; at least one single-frame big step per move; two-frame blinks, staggered.

- 老 22 支 id 和帧数不变，一支一支重做：待机一口气、开心两跳落地最扁、摇铃「大·小小·停·大」、看怀表首帧就是举表、搭建换成敲锤子、报错一帧吓飞帽子、打字九次敲键每个落键帧恰好一个字离地……
- 新 5 支：`hugged` 被抱起来 · `fishing` 陪钓 · `writing` 写信 · `yawning` 打哈欠 · `dice` 掷骰。
- 引擎：曲线带缓动（`s` / `l` / `i` / `o`）；帽子落后和包甩动改成按上一帧做差分自动算，帽子不许压眼、脚一沾地必须在头上；坐标最后一律取整；走跑改成「地在走」，脚底一条滚动虚线；手多了 `color`，帽子多了 `hatShift`。
- 深底配色：新色 `hatRim` 提亮帽顶和两头檐尖，调色板定在 19 色。
- 复审修的：落地那一帧帽子悬在头顶 7–10 px（新增像素级的「落地帧帽檐贴头」检查）；打字的字从四帧弹跳改成两帧，一个落键只有一个字离地；写信的墨点改成接得上的短划。
- 收拾：zip 条目盖固定日期，没改东西重打出来的包逐字节相同。

## v6 · 原型 — 22 支

最早的那一份：约 730 行，四个文件（`engine.cjs`、`motion.cjs`、`export.cjs`、`check-art.cjs`），22 支动作，300 × 300 画布、10 / 5 px 网格、基线 y 273、70 / 60 / 70 ms 的节奏、图层顺序、打字头顶那串像素字母表（v1.0.0 换掉了那个词），这些规格从这一版一直沿用到现在。老伦敦信差的样子是她定的：圆顶硬礼帽、怀表链、侧挎皮包；两只方块大手、四只方块脚、扁扁的身子是她亲手改出来的。
The first prototype: ~730 lines in four files, 22 moves, and the spec (canvas, grid, baseline, timing, layer order) that every later version kept. The London postie look, and the square hands, four square feet and flat little body, were Charlie's corrections.
