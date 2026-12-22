# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

主要訪客是**同行**：NLP / 語音領域的研究者、研究所同儕、實驗室與業界的工程師。

次要訪客是**想確認「這個人在做什麼」的人**——看到名字之後想知道背景、經歷與聯絡方式的對象（例如實習或合作的接洽者）。

進站來源（已確認三種）：

- 履歷上的連結
- GitHub profile 的個人網站欄位
- 他人轉發的連結

訪客的任務很一致：在短時間內確認「這個人在做什麼研究、到什麼程度、怎麼聯絡」。

## Product Purpose

李嘉峻（綽號「比都」／BEDO）的個人網站。台科大（NTUST）資工所碩一，研究領域為 NLP 中的 ASR（自動語音辨識）。

這個站要讓同行看見他在做什麼、經歷到哪裡、以及如何聯絡他。首頁是單頁入口，同時承載自我介紹、進行中的工作、經歷與聯絡方式；成功的定義是訪客不必離站或另外搜尋，就能回答「他在做什麼」並拿到聯絡方式。

## Positioning

這不是成果展示櫃，而是**公開進行中的研究軌跡**。站上要出現的內容是進行中的論文重現、讀過的論文筆記、side projects——也就是過程本身，而不是一份完成品清單。對一個碩一研究者來說，正在讀什麼、正在重現什麼，比獎項列表更能讓同行判斷他的方向與程度。

## Operating Context

- 訪客幾乎都是「先看到名字，再來驗證這個人」的情境，不是主動搜尋進站。
- 站的所屬網域為 GitHub Pages 使用者站 `acheeeee.github.io`，推上 `main` 後由 GitHub Actions（`withastro/action@v4`）自動建置部署。
- 內容會隨學期與研究進度持續累積；結構必須能在不重做的前提下長出新區塊。

## Capabilities and Constraints

**技術**（由既有程式碼決定，非本次新選）

- Astro 7 靜態站，Node >= 22.12。
- 純靜態輸出，部署在 GitHub Pages：沒有後端、沒有資料庫、沒有表單接收端。對外互動只能靠 `mailto:` 與外部連結。

**內容結構**

- 首頁：單頁入口，包含自我介紹、進行中的工作、經歷、聯絡方式。
- 已確認後續會長出的區塊／路由：關於我、我做的研究、讀過的論文（筆記）、side projects。
- 中英**雙語**是硬需求。雙語的實作方式（i18n 路由分流，或單頁並呈）**尚未決定**。

**聯絡方式（範圍已確認，僅這四項）**

- Email：`ach3r204@gmail.com`（確認直接公開露出）
- GitHub：`https://github.com/acheeeee`
- LinkedIn：`https://www.linkedin.com/in/bedo-lee-858726404`
- Instagram：`https://www.instagram.com/be_do_in_gatao/`

**明確未定**

- 「讀過的論文」要公開到什麼程度（條目清單／完整筆記）。

**已確認不做**

- 不提供可下載的履歷 PDF。

## Brand Commitments

- 本名：李嘉峻。正式英文名：**LI, CHIA-CHUN**（使用者確認）。對外慣用綽號：比都 / BEDO。
- 教育背景（使用者 2026-10-03 提供）：碩士 國立臺灣科技大學 資訊工程研究所（就讀中）；學士 國立中興大學 應用數學系；高中 臺北市立松山高級中學。**年份尚未提供，不要自己補。**
- 所屬實驗室：臺灣科技大學 自然語言處理實驗室，`https://nlp.csie.ntust.edu.tw/`（名稱取自該網站標題）。
- 網域：`acheeeee.github.io`（GitHub 帳號 `acheeeee`）。
- 沒有 logo、沒有既定品牌色或字體規範。
- 現有 favicon 仍是 Astro 預設圖示，屬於待替換的佔位資產，不是品牌承諾。

## Evidence on Hand

**進行中**

- **即時地震波形接收與 P 波偵測**（原「即時系統」，使用者 2026-12-22 用問卷回傳；2026-10 起）：透過 MQTT 即時接收 P-Alert 地震網的三軸加速度波形，逐站偵測 P 波到時，之後要作為地震預警模型的輸入。偵測方法可切換：帶通濾波＋STA/LTA、EQTransformer。沒有公開程式碼。
  可公開的數字**只有接收量**：679 個測站、約每秒 2,000 個封包（2026-12-16 實測，接收 20 秒）。這不是偵測準確度。
  **還沒做到，不得寫成完成**：EQTransformer 只完成整合、還沒接即時資料跑過；偵測結果還沒送到下游的預警模型；P 波偵測準確度還沒評估，不寫任何準確度或「預期可達」。組員正在用台灣資料重新訓練 EQTransformer，權重與訓練資料等使用者更新後再補。不得寫出伺服器位址、帳號、MQTT topic 或內部路徑。
- **CUSIDE 論文重現**（使用者 2026-12-22 用問卷回傳，**現在的主要計畫**）：
  Keyu An, Huahuan Zheng, Zhijian Ou, Hongyu Xiang, Ke Ding, Guanglu Wan，
  *CUSIDE: Chunking, Simulating Future Context and Decoding for Streaming ASR*，Interspeech 2022，arXiv:2203.16758（已對照 arXiv）。這是**重現別人的論文**，不得寫成自己的論文。
  目標：在中文語料 AISHELL-1 上完整重現。進度（2026-12-22）：論文的設定、目標數字與圖表已整理；正在規劃實作流程；接下來開始實作。**還沒有任何實驗結果**，也不要引用論文的錯誤率，以免被當成自己的結果。程式碼 repo 待提供。

**已完成**

- **COALA 論文重現**（使用者 2026-12-22 用問卷回傳，結案）。使用者確認是台師大這篇（**不是** Favory 等人 2020 的同名音訊表徵論文）：
  Jhih-Rong Guo, Bi-Cheng Yan, Tien-Hong Lo, Berlin Chen（National Taiwan Normal University），
  *COALA: Robust Contextualized Speech-augmented Language Modeling for ASR via Contrastive Regularizer and Biasing Score Estimation*，
  arXiv:2607.08117。這是**重現別人的論文**，不得寫成自己的論文。Repo：`https://github.com/acheeeee/COALA_reproduce`（公開）。
  **數字先不公開**（使用者 2026-12-22）：等 Conv 版全部跑完、評分套件的版本確認過，才把數字放回網站。2026-12-22 已用官方指定的 `whisper_normalizer` 0.0.3 重算為 **23.40%／39.10%**，之後以這組為準，test-clean 寫「和論文幾乎相同」、不寫「同為 23.39」。以下是原本回傳的數字，在全部跑完之前**不得**寫上網站：不給候選詞清單（w/o Biasing）時，罕見詞錯誤率 B-WER 在 LibriSpeech test-clean 為 23.39%（論文 23.39%）、test-other 為 39.09%（論文 39.49%）；模型約 793M 參數（論文 777M）。條件：LibriSpeech 960 小時訓練、用論文作者的評分程式計算。提到這組數字時要一起寫模型比較大，**不得**寫成「全面追平」或「超越論文」。
  實際做法（2026-12-22 依 repo 程式碼與實驗紀錄整理，網站的詳細段落以此為準）：Whisper-large-v2 encoder（636.8M，凍結）＋ SmolLM2-135M-Instruct（134.5M，凍結）；**Conv 轉接器**（20.96M，三層卷積＋MLP＋兩層 Conv-Branchformer，參考論文作者公開的程式）、字元 CTC、兩組 LoRA（轉寫、打分）、打分用兩層 MLP。第一階段每句 10 個候選詞（最多 5 個有出現），第二階段每句 120 個、DPD-Loss；推論取前 10 名且要高過 `<unbiased>` 門檻。
  **還沒完成**：上面的 B-WER 是 Conv 版「不給清單」的結果；第二階段還沒接上 Conv 的第一階段重練，有清單的完整結果還沒有，**不得**拿舊的 Linear 版數字混著寫。使用者 2026-12-22 要求重跑並上傳，由 `~/Desktop/Paper/COALA_reproduce` 的 session「COALA Conv 版完整實驗與上傳」處理；GitHub 目前公開的 `RESULTS.md` 仍是 Linear 版（同條件 34.51%／49.46%）。跑完後把數字放回說明，並更新網站的「目前的進度」段落。
- **2026 新北市 AI 智慧城市黑客松競賽**，未獲獎。使用者決定頁面上**不特別寫出**「未獲獎」；但仍**不得**用任何措辭讓它讀起來像得獎、入圍或獲獎。
  作品：為新北市法制局做的訴願案 AI 輔助系統（進件 PDF 欄位擷取、法規推薦與新舊法時效提示、歷史相似案例比對、決定書草稿）。
  技術：BM25（jieba）＋ Gemini embedding 混合檢索、Python／FastAPI、Vue 前端；引用法條一律取自知識庫原文。
  Repo：`https://github.com/acheeeee/AI_hackathon_20260912`（內容依該 repo 的 `app/README.md` 與 `requirements.txt` 撰寫）。

- **大學畢業論文**（使用者 2026-10-15 提供 LaTeX 原稿）：*Efficient 3-Day European Heatwave Forecasting using TSBPCA-optimized LSTM*，作者 LI CHIA-CHUN、PEI-CHEN LEE、CHUN-LIN CHENG。**沒有投稿**，不得寫成或暗示已發表（使用者要求格子上不標類型）。
  內容：TSBPCA（時序串流批次 PCA）壓縮 ERA5 歐洲夏季氣象場（2000–2023）＋輕量 LSTM，提前三天預測熱浪。原稿數字：降維記憶體需求由標準 PCA 的 100 GB 以上降到 10 GB 以下；測試集 Recall 0.5312、Precision 0.2615。這些數字可以引用，**不得**改寫成更好看的版本。年份未提供，不要自己補。

- **Audio to Summarize**（使用者 2026-10-18 用問卷回傳，2026-12-22 改寫）：在 Apple Silicon Mac 上離線批次轉錄課堂錄音，輸出逐字稿與字幕，搭配講義交給 Claude 整理重點。Repo：`https://github.com/acheeeee/audio-to-summarize`（公開）。
  這學期（2026-09 到 2026-11-10）的英文授課錄音：機器學習 17 段 10 小時 58 分＋資料庫系統 8 段 7 小時 4 分，共 25 段、18 小時 2 分；影像處理與實驗室會議兩段中文錄音不算在內。
  模型規格（讀自本機權重與設定檔）：Cohere Transcribe，約 20.7 億參數，48 層 Fast-Conformer 編碼器＋8 層 Transformer 解碼器，int8 權重約 2.4 GB，MLX 推論。
  可公開的實測數字**只有轉錄速度**：MacBook Pro（M5、32GB）上約 50 倍即時速度（不含模型載入與音檔轉檔；來自 19 段、約 15.8 小時的轉錄紀錄）。記憶體用量、錯誤率**不得**寫。課堂錄音與逐字稿**沒有公開**（含授課與實驗室會議內容），不得寫成有公開資料集。程式是在 Claude Code 協助下寫的。使用者要求網站不寫中英文判斷、也不寫「錄音檔全程不需上傳」。中文名稱未提供；期間待確認（回傳寫「2026-10 起」但狀態是已完成）。

**資產**

- 個人大頭照：`src/assets/bedo-portrait.jpeg`。786 × 983（約 4:5 直幅），109 KB（2026-10-04 換新）。鏡子自拍：白色亞麻襯衫、灰色細條紋西裝褲，米白牆面背景，頭部在畫面上緣，構圖到大腿。
  放在 `src/assets/` 而非 `public/`，以便由 Astro 的 `astro:assets` 做格式轉換與 srcset；引用時一律經過 `<Image />`。
  **解析度限制**：原圖僅 786px 寬，在 2x 螢幕上最多只能撐到約 390px 的 CSS 寬度。適合肖像卡或中等尺寸區塊，不足以做滿版 hero；若未來版面需要更大，必須向使用者索取更高解析度原檔，不得放大插值。

- 像素黃金獵犬：`src/assets/dog-source.png`，使用者 2026-10-17 提供的原圖；`src/assets/dog.png` 是去背後還原成 35×34 像素格的版本，用在空白格裡當裝飾；狗前面追的黃球 `src/assets/ball.png` 是自己畫的 8×8 像素圓。

**目前沒有，未來工作不得編造**

- 已發表論文（畢業論文不算，它沒有投稿）、引用數、模型或系統的效能數字
- 客戶、合作單位、推薦語、案例研究
- 獎項、媒體報導、演講紀錄
- 任何流量或使用者規模數據

## Product Principles

1. **誠實呈現階段。** 碩一、剛起步、黑客松沒得獎——都照實寫。進行中的工作不得被包裝成已完成的成果。
2. **「在做什麼」優先於「我是誰」。** 訪客是同行，最想要的是研究方向與進行中的工作，自我介紹服務於它。
3. **聯絡方式隨手可得。** 任何位置的訪客都能在不離站、不另外搜尋的情況下拿到聯絡方式。
4. **雙語對等。** 中英兩邊都要是完整內容，不能有一邊是殘缺的翻譯。
5. **可持續增長。** 結構要能持續加進研究、論文筆記、side projects，而不需要重做。

## Accessibility & Inclusion

雙語站必須正確標記語言：`lang` 屬性要隨實際內容語言切換，讓螢幕閱讀器用正確的語音引擎朗讀中英文段落。除此之外沒有建立其他特定標準。
