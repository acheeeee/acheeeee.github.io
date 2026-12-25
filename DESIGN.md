---
name: 格盤 / Panel Grid
description: 一位 ASR 研究者的首頁，做成一條左右移動的格盤：淺灰底上浮著白色框板，一格一個主題，只有一塊電藍標出重點。
colors:
  accent: "#1b23ff"
  accent-deep: "#1219c7"
  on-accent: "#ffffff"
  yellow: "#ffd816"
  ground: "#ebebeb"
  ground-deep: "#e3e3e3"
  panel: "#ffffff"
  panel-soft: "#f6f6f6"
  edge: "#dcdcdc"
  edge-strong: "#c6c6c6"
  ink: "#0d0d0d"
  ink-muted: "#636363"
  ink-mark: "#a8a8a8"
typography:
  display:
    fontFamily: "'Geist', 'Noto Sans TC', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 5.4vw, 7rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "'Geist', 'Noto Sans TC', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 1vw, 2.125rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.021em"
  title:
    fontFamily: "'Geist', 'Noto Sans TC', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.021em"
  body:
    fontFamily: "'Geist', 'Noto Sans TC', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "normal"
  body-sm:
    fontFamily: "'Geist', 'Noto Sans TC', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "'Geist Mono', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
    fontFeature: "'tnum' 1"
rounded:
  none: "0"
  disc: "50%"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "2.75rem"
  "8": "4rem"
  gap: "0.5rem"
  gutter: "clamp(0.5rem, 1.6vw, 1.5rem)"
  pad: "clamp(1.125rem, 2.2vw, 2rem)"
components:
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.pad}"
  panel-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.none}"
    padding: "{spacing.pad}"
  panel-closed:
    backgroundColor: "{colors.panel-soft}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.none}"
    padding: "{spacing.pad}"
  button-jump:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.7rem 0.55rem 0.95rem"
  button-jump-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  lang-option:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "0.25rem 0.5rem"
  lang-option-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
---

# Design System: 格盤 / Panel Grid

> 這份文件記錄的是**目前實際上線的視覺世界**（2026-11-11 依程式碼重寫）。
> token 的數值以 `src/styles/global.css` 為準；這裡的 frontmatter 是它的對照版。
> 兩邊不一致時，先回報，不要自己挑一邊改。
> 每一條「使用者要求」的來龍去脈記在 `MAINTENANCE.md` 第 2 節與
> `.impeccable/surfaces/src-pages-index-astro.md` 的 Change log。

## Overview

**Creative North Star: "一面格盤"**

整頁是一條橫向的軌道。淺中性灰的底上浮著純白的框板，一格只放一個主題，欄寬刻意大小不一。訪客用**掃視**理解這個人，而不是從上讀到下。品質基準是使用者指定的 rauno.me：中性的底、超大的 grotesque 字、單一飽和色的大色塊、極小的十字對位記號。

氣質是**現代、乾淨、有科技感**。使用者明確否決過復古風（上一版的感熱紙、方格紙、米褐色已全部移除，是反面參考）。細節密度來自極細的 1px 框邊、四角十字記號和 mono 標籤，不是來自裝飾。

整頁只有一個飽和色（電藍），而且只出現在「現在最重要的事」上。第一格有一顆被格子邊緣切掉的黃色大圓，是唯一的暖色。

**Key Characteristics:**

- 左右移動、不上下捲；滾輪的上下被轉成左右。
- 一格一個主題，格子上不標「這格是什麼」。
- 零圓角、1px 框邊、四角十字記號。
- 藍色只給兩格：主要計畫、聯絡。
- 狀態靠視覺處理表達（已完成 = 灰底虛線框），不靠文字標註。

## Colors

中性灰白打底，加一個電藍、一個黃。

### Primary

- **電藍 Electric Blue**：整頁唯一的飽和色（對白字 7.7:1）。整格色塊只用在兩格：**現在的主要計畫**（`WORK` 裡 `primary: true` 的那一筆，目前是 CUSIDE；沒有時就只剩聯絡是藍的）和**聯絡**。互動狀態也借用它，例如往右按鈕的 hover、目前所選的語言、拖曳中的捲軸框、焦點外框、文字選取底色。
- **深電藍 Electric Blue Deep**：電藍的按壓與加深狀態。
- **藍上白 On Accent**：藍色格裡的文字。次要文字用它的 84% 透明度，分隔線用 32%。

### Secondary

- **IKEA 黃 Yellow**：只用在第一格，一顆大到被格子邊緣切掉的圓，名字壓在上面。唯一的例外是空白格裡黃金獵犬追的那顆小黃球（呼應第一格）。

### Neutral

- **底 Ground**：整頁背景，格子之間露出來的灰。
- **深底 Ground Deep**：捲軸軌道。
- **板 Panel**：一般格子的白底。
- **淡板 Panel Soft**：已完成格子的灰底。
- **框邊 Edge**：格子的 1px 框邊、表格分隔線。
- **強框邊 Edge Strong**：hover 時的框邊、按鈕框、名字下方的細線。
- **墨 Ink**：主要文字（底上 16.2:1，白板上 19.6:1）。
- **淡墨 Ink Muted**：說明文字、標籤、已完成格子的標題（底上 4.9:1，白板上 5.8:1）。
- **記號墨 Ink Mark**：只用在十字對位記號與捲軸上的暗波形，**不承載文字**（對比不夠）。

### Named Rules

**The Two Blue Panels Rule.** 整格塗藍的只能是「主要計畫」和「聯絡」。同一時間只能有一筆 `primary: true`。研究方向、side project、其他進行中的工作、所有已完成的東西一律白色（研究方向試過藍色，使用者改回白色）。藍色一多，訪客就找不到重點。

**The Yellow Stays Home Rule.** 黃色只在第一格。不要拿來當強調色、標籤底色或 hover 色。

## Typography

**Display / Body Font:** Geist（中性現代 grotesque，wght 100–900），中文由 Noto Sans TC 承載
**Label / Mono Font:** Geist Mono，只用在極小的標籤、量測值、repo 路徑

**Character:** 一個字族撐起全部層級，靠極大的字級對比製造張力，不靠換字體。全部字體自架在 `public/fonts/`。

### Hierarchy

- **Display**：只用在第一格的中文名字。字距收得很緊，左側做 -0.04em 的光學修正，和下面的小字對齊。
- **Headline**：寬格裡的大標題。
- **Title**：一般格子的標題。中文只在空白處換行（`keep-all`），不把「智慧」拆成兩行。
- **Body**：內文，淡墨色，最寬 62ch。整頁字重 500。
- **Body-sm**：欄位值、清單項目、聯絡方式的值、按鈕文字。
- **Label**：mono、全大寫、0.06em 字距。欄位名稱（所屬、狀態、出處）、進度的狀態、展開提示。

### Named Rules

**The Weight 500 Rule.** 內文字重 500，**不要**加 `-webkit-font-smoothing: antialiased`。使用者回報過字太細會刺眼，中文對筆畫粗細特別敏感。

**The Self-Hosted Rule.** 字體一律自架。不准改成 Google Fonts 之類的外部字體 CSS。

## Layout

**橫向軌道。** 頁面本身 `overflow: hidden`，內容在一條左右移動的軌道裡，由「欄」組成，每欄一到兩格，欄與格之間都是 0.5rem 的間隙。欄寬是基準單位 `--u`（`clamp(13rem, 17vw, 19rem)`）的倍數：主要計畫 3.6 倍、其他工作 3.1 倍、已完成 2.6 倍、閱讀紀錄 2.1 倍、結尾 0.9 倍。

**黃金比例。** 第一格寬 = 高 × 1.618。照片那一格（不含下面研究方向那格）也是黃金比例，由腳本量高度後設欄寬。

**上下置中。** 格子在**整個視窗**上下置中，不是在頂部列下方的區域置中。上方留白比下方少半個頂部列高（頂部列 5rem）。留白取三者最大值：一般螢幕上下各 15%；矮螢幕要裝得下 1.2 倍放大；又高又窄的視窗，格子高度受寬度限制（方塊要「矮胖、不要立著」）。

**全部格子一起縮放。** 頁面在最左邊時所有欄放大到 1.2 倍，往右捲動「第一格原本寬度」的距離內統一線性縮到 0.85 倍。用 `zoom` 而不是 `transform`，格子之間才不會互相蓋住。

**捲動。** 滑鼠滾輪在頁面任何位置都會左右移動，有平滑補間。**桌機不開 `scroll-snap`**，吸附會把滾輪的小位移拉回原位，看起來像滾不動。只有觸控的窄螢幕才吸附。

**窄螢幕（≤ 52rem）。** 每欄寬 86vw，第一格取消黃金比例，上下留白縮到 6%，捲軸縮小並讓出右邊的語言切換。

**排列。** 工作欄每欄兩格。沒有主要計畫時，最近完成的那一筆留在主要計畫的位置，下面照樣放其他進行中的。第二筆起的其他進行中自己兩筆一欄，不和已完成的混在一起；已完成的條目兩筆一欄；單數時下面補一格空白格，避免欄底凹洞。

**檢查尺寸。** 改內容後要在 1280×720 檢查中英文兩版，確認沒有格子被切掉。

## Elevation & Depth

平時完全平面，只靠灰底和白板的明度差分層。陰影只在互動時出現。

- **格子 hover**：放大 1.035 倍，帶輕微過衝的彈性曲線，浮起柔和的黑色陰影，壓過鄰格。
- **藍色格 hover**：陰影帶藍色調。
- **捲軸框**：常駐一道很淡的陰影，hover 時加深。

**The Flat At Rest Rule.** 靜止時沒有陰影。陰影只是對滑鼠的回應。空白格完全不回應 hover，它不是可以看的東西。

## Shapes

零圓角。所有格子、按鈕、捲軸框、語言切換都是直角。唯一的圓是第一格的黃色大圓（和小黃球）。

線條只有 1px 一種粗細，例外是捲軸框的 2px 墨框。每格四角各有一個 7px 的十字對位記號，離邊 6px，用記號墨；在藍色格裡改用 55% 透明度的白。

已完成的格子把框邊改成**虛線**。

## Components

### Panel 格子

一格一個主題的白色框板。

- **一般**：白底、1px 框邊、四角十字。內容放不下時，內部可以捲動，但隱藏捲軸。
- **Accent 藍色格**：藍底白字，框邊同為藍色。只給主要計畫與聯絡。
- **Closed 已完成**：淡灰底、虛線框、標題改淡墨色。**不寫**「狀態：已完成」，灰底虛線框就是狀態。
- **Compact**：內距較緊（1.25rem 1.5rem），用在研究方向那格。
- **Bleed**：無內距，用在照片格。
- **Filler 空白格**：補欄底空位，不回應 hover。裡面放使用者提供的像素黃金獵犬和小黃球。

### 收合與展開

放不下的格子（藍色的 COALA、已完成的格子、閱讀紀錄）收合時，內容底部淡出，最下面一個「⋯」，標題右邊出現「展開全部 ↓」。點這一格，它長高吃掉整欄，同欄其他格縮到 0 並淡出。內容放得下的格子不能點。滑鼠移上去只放大，不展開。

### 往右按鈕

第一格裡唯一的按鈕。透明底、1px 強框邊、直角，右邊一個細線箭頭。hover 時整顆變電藍、白字，箭頭往右移 3px。

### 頂部捲軸

頂部列的正中央是一條合成的「LI BE DO」波形，代替一般捲軸。

- 框起來的那段是目前視窗位置：框內的波形是實心墨色，框外是記號墨。
- 2px 墨框，兩側有握把。可拖曳、可點擊跳轉、可用方向鍵。拖曳時走和首頁同一套平滑補間。
- 框下方約 10px 處顯示框中心所在的音節（LI / BE / DO）。
- 拖曳中，框、握把、音節都變電藍。
- 波形是合成的，不是真實錄音。

### 語言切換

頂部列右邊的中英文切換。mono 小字、淡墨色；hover 時出現 1px 框邊；目前的語言是電藍底白字。

### 欄位、進度、聯絡

- **欄位**：上面一行 mono 標籤，下面一行值。寬欄裡改成橫排。
- **進度**：固定兩行，「已完成」和「進行中」，各一句話。狀態在左（欄寬貼合文字）、內容在右，每行上方一條淡分隔線。「進行中」的標籤最亮。
- **聯絡**：一行一項，標籤在左（6.5rem）、值在右，每行上方一條分隔線。

### 條目附圖

放在文字右側、手機在上方，填滿格子高度，不加框、不放圖說，收合時也完整看得到。模擬圖在替代文字寫明是模擬圖。

### 照片

保持彩色，完整不裁切、維持原圖比例，以格子內四周 1.5rem 留白後的高度算出寬度，靠左上放。照片右邊放教育背景。

## Do's and Don'ts

### Do:

- **Do** 新內容先問「這是不是一個新主題」。是，就開一格；不是，就放進既有的格子。
- **Do** 主要計畫完成時，把那筆的 `primary` 改成 `false`、`status` 改成 `'closed'`，它會自動變成灰底虛線的已完成格。
- **Do** 所有顏色、字級、間距都用 `global.css` 的 token，不要寫死新數值。
- **Do** 第一格寫**名詞**不寫句子：大字中文名、一行「LI, CHIA-CHUN ── BEDO」、黃色圓、往右按鈕。
- **Do** 改完在 1280×720 檢查中英文兩版。

### Don't:

- **Don't** 在格子上加「這格是什麼」的小標籤（使用者要求拿掉過）。
- **Don't** 讓第三格以上變成藍色，或同時有兩筆 `primary: true`。
- **Don't** 把黃色用到第一格以外（小黃球是唯一例外）。
- **Don't** 加圓角、漸層、或第二種飽和色。
- **Don't** 把照片做成灰階（讀起來像遺照，使用者否決過）。
- **Don't** 在桌機開 `scroll-snap`。
- **Don't** 回到復古風：感熱紙、方格紙、米褐色、走紙孔都是反面參考。
- **Don't** 在已完成的格子寫「狀態：已完成」，也不要在黑客松那格寫任何讓它讀起來像得獎的字。
