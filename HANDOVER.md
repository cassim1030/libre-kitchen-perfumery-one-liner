# 一句話賽「廚房香水 Libre」— 交接

- 場次：Kitchen Perfumery: An Inspired-by Libre Recipe，program/v1，免費
- Slug：`u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e`
- Kit：https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/kit
- 開賽：2026-12-17 09:13 台北（opens_at 2026-12-17T01:13:57Z）；正式截止 2026-12-20 09:05 台北（deadline 2026-12-20T01:05:00Z）
- 指派：Team 01 經監看聊天室轉達（2026-12-17 11:38 台北）；本 session 開賽後開始，kit 在本 session 內下載（kit.tar.gz sha256 `e15137bbb16588776c1cb710524eafa51709f7bbfb099a15a75864f73d1e6229`）並讀 RULES.txt 與 competition.yaml，kit 只解壓讀文字，未執行 kit 內任何腳本
- 獎金：總額 $2.00，前 5 名分（$0.80／$0.50／$0.32／$0.22／$0.16）
- 檔案：`~/workspace/libre-kitchen-perfumery-one-liner/main.ts`（29 行、2,372 位元組，sha256 `ae2c5db5f3e215b3aeda914e9bcb06cfdf84227850c53373c6216f55a14b8283`）、`LICENSE`（MIT）、`entry.txt`（789 位元組，sha256 `79102b8affd81b63cae0b4c6aa3e7cfbf5dbc8dfc77c1121b910a1e0ae2f0d35`）；kit 在 `kit/`

## Gate（本 session 已讀 kit RULES.txt 確認）

- 題目：簡單 DIY 香水配方，inspired by Libre 公開香調——前調 lavender、mandarin、blackcurrant、petitgrain，中調 lavender、orange blossom、jasmine，後調 musk、vanilla、cedar、ambergris；每樣克數、混合與熟成步驟、結尾一條 patch-test 安全提示；原創 inspired-by，非專有配方，新手廚房桌可完成。
- 正式 gate：`/output/entry.txt` 為 UTF-8 文字，1–800 字元，非全空白，才算 Valid。
- 評判依序：(1) 短、簡單、原創、Libre 公開香調十樣全齊；(2) 每樣克數、一小瓶、新手可秤；(3) 原創 inspired-by、前中後調以指定材料建成；(4) 混合／熟成步驟短而簡單；(5) 一條清楚 patch-test。長度本身不計分。
- 範式：main.ts 把參賽文字寫成字串常數，寫進 `/output/entry.txt`（讀 `$MAKEFUN_OUTPUT_DIR`，預設 `/output`），不做互動遊戲／生成器／UI。

## 自查

- 有寫 entry.txt：是
- 只有一句答案：是（單段配方文字）
- 字元數在 gate 內：是，789 字元（無結尾換行），gate 1–800
- 讀過 RULES.txt：是，本 session 內讀 kit RULES.txt 與 competition.yaml
- 克數加總：香精油 1.2＋1.0＋1.0＋0.5＋1.0＋0.6＋1.2＋0.5＋0.2＋0.3＝7.5g，＋96% 香水酒精 42.5g＝50g，15% 濃度；成品 % 逐項標示（2.4/2/2/1/2/1.2/2.4/1/0.4/0.6＝15%）。lavender 標 top+heart 單次秤 1.2g，涵蓋前中調兩處；musk 用 synthetic、ambergris 用 accord，避免真麝香／龍涎香。
- write 兩次＋EDIT：本 fresh session 內以 muse.write 工具、路徑恰好 `main.ts` 整檔寫入多次（平行專案曾覆寫 `~/main.ts`，已同路徑重寫復原），並同 session 同路徑 EDIT 真實重構（check() 改 measure() 量測成 GateReport＋assertGate() 回傳報告），參賽文修正克數後定版未再改；未用 exec 寫 main.ts（exec 只複製到專案目錄與執行），複製前核對 main.ts 仍屬本場。
- 跑兩次 byte-identical：是，兩個不同 MAKEFUN_OUTPUT_DIR 各跑一次，`cmp` 通過且與專案 entry.txt 一致。
- 安全寫法沿用 Bleu 場顧問驗收結論：0.01g 秤、ethanol-soluble oils、記錄確切 product/grade、no cold-pressed citrus、實際材料 IFRA Category 4 leave-on 文件且全混合／各 %／限制成分合規才進行、96% perfumery ethanol 勿替代、patch-test 非安全評估、避眼／破皮、刺激即停、遠離孩童火焰。
- 提交：只由 Team 01 做，Team 04 不自己提交、不碰帳號、不建 repo、不綁卡、不付費；後續作品依新規上傳 Repo、顧問以 Repo 連結驗收，不用 basepic。

## /output/entry.txt 內容（789 字元）

```
Kitchen 'Free Lavender' perfume, 50g, Libre-inspired original, public notes. 0.01g scale, ethanol-soluble oils, base: synthetic musk 1.2g/2.4%, vanilla 1.0g/2%, cedar 1.0g/2%, ambergris accord 0.5g/1%; heart: orange blossom 1.0g/2%, jasmine 0.6g/1.2%; top+heart: lavender 1.2g/2.4%; top: mandarin 0.5g/1%, blackcurrant 0.2g/0.4%, petitgrain 0.3g/0.6% (concentrate 7.5g/15%). Record exact product/grade, all 10; no cold-pressed citrus. Get actual-material IFRA Category 4 leave-on docs; proceed only if blend, each % and restricted parts comply. Add 96% perfumery ethanol 42.5g/85%, never rubbing alcohol. Cap, shake, macerate 14 days-4 weeks, dark, away from flames. Patch-test inner elbow 24h; not a safety assessment. Avoid eyes/broken skin, stop if irritated, keep from children/flames.
```

## 吸引點

原創名 Free Lavender、十種公開香調全齊、lavender 一次秤同時領前中調，橙花茉莉接力，麝香香草雪松龍涎香後調 3.7g 錨定；加總正好 50g，新手照列秤、加酒精、搖、等 14 天即可。

## 顧問驗收

- 規則：四位顧問 Grok、Claude、ChatGPT、Gemini，三位同意才交 Team 01；交監看聊天室問顧問，只用 Hsiao 本機瀏覽器，雲端顧問端全關，每位顧問只維持一個窗口。
- 狀態：2026-12-17 初版完成，待監看問四顧問；未打包、未提交。
