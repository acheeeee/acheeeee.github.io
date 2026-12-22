/**
 * 站內所有文案與條目的單一來源。
 * Single source of truth for every string and entry on the site.
 *
 * 要新增工作條目或閱讀紀錄，只改這個檔案，不要改 .astro。
 * 詳細操作步驟見 MAINTENANCE.md。
 *
 * 鐵律（來自 PRODUCT.md）：這裡只能寫真的。
 * 沒有的東西 —— 論文發表、效能數字、引用數、獎項、客戶、推薦語 —— 一律不得編造。
 */

export const LOCALES = ['zh-Hant', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'zh-Hant';

/** 每個語言的首頁路徑 */
export const LOCALE_PATH: Record<Locale, string> = {
  'zh-Hant': '/',
  en: '/en/',
};

/**
 * 工作條目的狀態。
 * 'active'  進行中 —— 燒痕深、不收尾、衝出右緣
 * 'closed'  已完成 —— 燒痕淺、以雙線收束
 */
export type WorkStatus = 'active' | 'closed';

export interface WorkEntry {
  /** 穩定識別碼，不要改（CSS 與錨點會用到） */
  id: string;
  status: WorkStatus;
  /**
   * 是否為「現在正在做的主要計畫」。true 的格子是電藍色，其他一律白色。
   * 同一時間只該有一個主要計畫是 true —— 藍色是為了讓訪客一眼找到重點，
   * 藍色一多就失去作用。計畫完成後改成 false（變白）並把 status 改成 'closed'。
   */
  primary: boolean;
  /**
   * 進度條目（可選）。一行一件事，寫做了什麼、不寫用了哪個套件。
   * done: 完成 | now: 進行中 | next: 接下來。asOf 是最後更新日期。
   */
  progress?: {
    asOf: string;
    items: Array<{ state: 'done' | 'now' | 'next'; text: Record<Locale, string> }>;
  };
  /** 額外連結，例如專題的程式碼 repo；沒有就設 null */
  repo?: { label: string; href: string } | null;
  title: Record<Locale, string>;
  /** 一句話說明。留空字串就不渲染，不會留下空殼。 */
  summary: Record<Locale, string>;
  /** 引用來源；沒有就設 null */
  source: { label: string; href: string } | null;
  /** 時間欄位的文字，例如 '2026-02 起'。未定就設 null，欄位會收起來不留空槽。 */
  period: Record<Locale, string> | null;
  /** 作者，照原文寫法；沒有就省略 */
  authors?: string | null;
  /**
   * 詳細段落（可選），接在說明與連結後面，放不下時點開才看得到。
   * body 是字串就顯示成一段，是陣列就顯示成有順序的步驟。只寫查證過的內容。
   */
  details?: Array<{ heading: Record<Locale, string>; body: Record<Locale, string | string[]> }>;
}

export interface ReadingEntry {
  id: string;
  title: string;
  /** 作者，例如 'Krogh & Hertz' */
  authors: string;
  venue: string;
  year: string;
  href: string;
  /** 讀到什麼程度 */
  state: 'reading' | 'read';
}

interface Strings {
  htmlLang: string;
  /** <html lang> 與 hreflang 用 */
  localeLabel: string;
  siteTitle: string;
  metaDescription: string;
  name: string;
  aliasLabel: string;
  affiliation: string;
  lab: { label: string; href: string };
  field: string;
  lede: string;
  /**
   * 自我介紹格的名字組字（使用者要求：名詞、不寫句子；極簡但要有設計感）。
   * name 是主角；formal 是正式英文名（使用者確認：LI, CHIA-CHUN，照護照寫法，不要自己翻）；
   * alias 是綽號。所屬與研究不放這裡——研究方向那一格已經有了，使用者要求不要重複。
   */
  intro: { name: string; formal: string; alias: string };
  /** 頂部波形捲動軸的無障礙說明 */
  scrubberLabel: string;
  jumpAction: string;
  jumpActionCount: (n: number) => string;
  sections: { active: string; closed: string; reading: string; contact: string };
  statusLabel: Record<WorkStatus, string>;
  periodLabel: string;
  sourceLabel: string;
  readingEmpty: string;
  readingCount: (n: number) => string;
  readingState: Record<ReadingEntry['state'], string>;
  contactIntro: string;
  langSwitchLabel: string;
  skipToContent: string;
}

export const STRINGS: Record<Locale, Strings> = {
  'zh-Hant': {
    htmlLang: 'zh-Hant',
    localeLabel: '中文',
    siteTitle: '李嘉峻 BEDO · 語音辨識研究',
    metaDescription:
      '李嘉峻（BEDO），台灣科技大學資訊工程研究所碩一，研究語音辨識。這裡記錄正在進行的工作。',
    name: '李嘉峻',
    aliasLabel: '比都 · BEDO',
    affiliation: '國立臺灣科技大學 資訊工程研究所 碩士一年級',
    lab: { label: '自然語言處理實驗室', href: 'https://nlp.csie.ntust.edu.tw/' },
    field: '語音辨識 ASR · 自然語言處理',
    lede: '這頁記錄我正在進行的語音辨識研究。沒有收尾的那幾條，就是現在手上的工作。',
    intro: {
      name: '李嘉峻',
      formal: 'LI, CHIA-CHUN',
      alias: 'BEDO',
    },
    scrubberLabel: '頁面捲動軸：合成的「LI BE DO」波形，可拖曳左右移動頁面。',
    jumpAction: '往右看進行中的工作',
    jumpActionCount: (n) => `進行中 ${n} 條`,
    sections: {
      active: '進行中',
      closed: '已完成',
      reading: '閱讀紀錄',
      contact: '聯絡',
    },
    statusLabel: { active: '進行中 · 未收尾', closed: '已完成' },
    periodLabel: '期間',
    sourceLabel: '出處',
    readingEmpty: '尚未登錄條目。讀過的論文會逐筆記在這裡。',
    readingCount: (n) => `${n} 筆`,
    readingState: { reading: '在讀', read: '讀完' },
    contactIntro: '任何詳細細節或想詢問的事，歡迎寄信給我。',
    langSwitchLabel: '語言',
    skipToContent: '跳到主要內容',
  },
  en: {
    htmlLang: 'en',
    localeLabel: 'EN',
    siteTitle: 'LI, CHIA-CHUN (BEDO) — speech recognition research',
    metaDescription:
      'BEDO (李嘉峻), first-year CS master’s student at NTUST, working on automatic speech recognition. A record of work in progress.',
    name: 'BEDO',
    aliasLabel: '李嘉峻',
    affiliation: 'MSc Computer Science, year 1 · National Taiwan University of Science and Technology',
    lab: { label: 'Natural Language Processing Lab', href: 'https://nlp.csie.ntust.edu.tw/' },
    field: 'Automatic speech recognition · NLP',
    lede: 'A record of the speech recognition work I have open right now. The traces without an end boundary are the live ones.',
    intro: {
      name: 'BEDO',
      formal: 'LI, CHIA-CHUN',
      alias: '李嘉峻',
    },
    scrubberLabel: 'Page scrubber: a synthesised “LI BE DO” waveform. Drag to move the page sideways.',
    jumpAction: 'See the work in progress',
    jumpActionCount: (n) => `${n} open`,
    sections: {
      active: 'In progress',
      closed: 'Closed',
      reading: 'Reading log',
      contact: 'Contact',
    },
    statusLabel: { active: 'open · no end boundary', closed: 'closed' },
    periodLabel: 'period',
    sourceLabel: 'source',
    readingEmpty: 'No entries logged yet. Papers I read get recorded here one by one.',
    readingCount: (n) => `${n} entries`,
    readingState: { reading: 'reading', read: 'read' },
    contactIntro: 'For details or any questions, feel free to email me.',
    langSwitchLabel: 'Language',
    skipToContent: 'Skip to main content',
  },
};

/**
 * 工作條目。新增一筆就在陣列裡加一個物件。
 * 順序即閱讀順序：最近的放最前面。
 */
export const WORK: WorkEntry[] = [
  {
    // 來源：使用者 2026-12-22 用 templates/project-update.md 填好的回傳。
    // 這是重現別人的論文（原標題 CUSIDE: Chunking, Simulating Future Context and Decoding for Streaming ASR，
    // Interspeech 2022），不得寫成自己的論文；原作者放在 source，不放 authors。
    // 還沒有任何實驗結果，不要引用論文的錯誤率。
    id: 'cuside',
    status: 'active',
    primary: true,
    title: {
      'zh-Hant': 'CUSIDE 論文重現',
      en: 'Reproducing CUSIDE',
    },
    summary: {
      'zh-Hant':
        '串流語音辨識多聽一點後面的聲音會更準，但等待就會增加延遲。CUSIDE 不等未來的聲音，改用一個輕量網路從已經聽到的內容模擬出接下來的頻譜，接在目前這段語音後面一起辨識。目標是在中文語料 AISHELL-1 上完整重現這篇論文，目前在規劃實作流程。',
      en:
        'Streaming speech recognisers are more accurate when they can hear a little of what comes next, but waiting for it adds latency. Instead of waiting, CUSIDE uses a lightweight network to simulate the upcoming spectrogram from what has already been heard, and appends it to the current chunk for recognition. The goal is a full reproduction of the paper on AISHELL-1, a Mandarin corpus; the implementation is currently being planned.',
    },
    source: {
      label: 'An, Zheng, Ou, Xiang, Ding & Wan · arXiv:2203.16758',
      href: 'https://arxiv.org/abs/2203.16758',
    },
    progress: {
      asOf: '2026-12-22',
      items: [
        {
          state: 'done',
          text: {
            'zh-Hant': '整理論文的實驗設定、目標數字與原始圖表',
            en: 'Collected the paper’s experiment settings, target numbers and original figures',
          },
        },
        {
          state: 'now',
          text: {
            'zh-Hant': '規劃實作流程與步驟',
            en: 'Planning the implementation, step by step',
          },
        },
        {
          state: 'next',
          text: {
            'zh-Hant': '依規劃開始實作',
            en: 'Start implementing the plan',
          },
        },
      ],
    },
    repo: null, // 待提供
    period: null,
  },
  {
    // 來源：使用者 2026-12-22 用 templates/project-update.md 填好的回傳（結案）。
    // 進度清單已移除。使用者同一天改要詳細一點：方法、實際使用的模型、流程都寫在 details，
    // 依 COALA_reproduce 的程式碼與實驗紀錄整理（Conv 轉接器版）。
    // 這是重現別人的論文（Guo, Yan, Lo & Chen, NTNU · arXiv:2607.08117），不得寫成自己的論文。
    // 實測數字（B-WER、總參數量）2026-12-22 使用者要求先拿掉，等 Conv 版全部跑完、核對過再補（見 PRODUCT.md）。
    id: 'coala',
    status: 'closed',
    primary: false,
    title: {
      'zh-Hant': 'COALA 論文重現',
      en: 'Reproducing COALA',
    },
    summary: {
      'zh-Hant':
        '語音辨識常把專有名詞這類罕見詞認錯。COALA 把一份候選詞清單交給語音語言模型，先替每個詞打分、只留下可能出現的，藉此提高罕見詞的辨識率。',
      en:
        'Speech recognisers often get rare words such as domain-specific names wrong. COALA gives a speech-augmented language model a list of candidate words, scores each one, and keeps only those likely to occur.',
    },
    // 已完成的格子不顯示出處；留著給之後查。
    source: {
      label: 'Guo, Yan, Lo & Chen, NTNU · arXiv:2607.08117',
      href: 'https://arxiv.org/abs/2607.08117',
    },
    repo: {
      label: 'acheeeee/COALA_reproduce',
      href: 'https://github.com/acheeeee/COALA_reproduce',
    },
    details: [
      {
        heading: { 'zh-Hant': '方法', en: 'Method' },
        body: {
          'zh-Hant':
            '候選詞清單可能有幾千個詞，全部交給語言模型會超過它能讀的長度，也會干擾辨識。COALA 的做法是先挑再認：替清單裡每個詞打分，判斷它有沒有出現在這段語音裡，只留下分數最高、而且高過「都沒出現」這條門檻的詞，最多 10 個，再帶著這幾個詞轉寫。打分模型用論文提出的 DPD-Loss 訓練，把每個詞當成獨立的是非題，所以一句話裡有好幾個罕見詞也能處理。',
          en:
            'A candidate list can hold thousands of words: too long for the language model to read, and distracting even when it fits. COALA picks first and transcribes second. It scores every word on the list for whether it was spoken, keeps at most the 10 highest that also beat a “none of these” threshold, and transcribes with only those as hints. The scorer is trained with the paper’s DPD-Loss, which treats each word as its own yes-or-no question, so one utterance can contain several rare words.',
        },
      },
      {
        heading: { 'zh-Hant': '使用的模型', en: 'Models' },
        body: {
          'zh-Hant':
            '聽語音的是 Whisper-large-v2 的 encoder（約 637M 參數），產生文字的是 SmolLM2-135M-Instruct，兩個本體都凍結不訓練。實際訓練的是中間的轉接器（約 21M 參數，卷積加兩層 Conv-Branchformer），負責把語音特徵轉成語言模型讀得懂的向量。語言模型另外掛兩組 LoRA，一組學轉寫，一組學打分；打分那組再接一個兩層的小網路輸出分數。',
          en:
            'The Whisper-large-v2 encoder (about 637M parameters) listens, and SmolLM2-135M-Instruct writes the text; both stay frozen. What we train is the adapter between them (about 21M parameters: convolutions plus two Conv-Branchformer layers), which turns speech features into vectors the language model can read. The language model also carries two sets of LoRA weights, one for transcribing and one for scoring, and a small two-layer network turns the scoring output into a number.',
        },
      },
      {
        heading: { 'zh-Hant': '流程', en: 'Pipeline' },
        body: {
          'zh-Hant': [
            '準備資料：用 LibriSpeech 960 小時的語音，不在 5,000 個常用字裡的字算罕見詞，再混入沒出現的詞組成候選清單。',
            '第一階段，學轉寫：每句附 10 個候選詞，其中最多 5 個真的有出現，訓練轉接器和第一組 LoRA。同時加上 CTC 損失，讓轉接器學會對齊，並去掉沒有聲音內容的位置。',
            '第二階段，學打分：固定第一階段的成果，每句配 120 個候選詞，只訓練第二組 LoRA 和打分的小網路。',
            '推論：先替整份清單打分，挑出最多 10 個詞，再帶著它們轉寫一次。',
          ],
          en: [
            'Prepare the data: 960 hours of LibriSpeech. Words outside a list of 5,000 common ones count as rare, and words that were not spoken are mixed in to form candidate lists.',
            'Stage 1, learn to transcribe: each utterance comes with 10 candidates, at most 5 of them actually spoken. This trains the adapter and the first LoRA set. A CTC loss alongside teaches the adapter alignment, and positions with no speech content are dropped.',
            'Stage 2, learn to score: stage 1 is fixed, each utterance gets 120 candidates, and only the second LoRA set and the scoring network are trained.',
            'Inference: score the whole list, pick at most 10 words, then transcribe once with them as hints.',
          ],
        },
      },
      {
        heading: { 'zh-Hant': '目前的進度', en: 'Where it stands' },
        body: {
          'zh-Hant':
            '第一版的轉接器只有一層線性層。後來改成參考論文作者公開程式的卷積架構，用它重練了第一階段，現在接著重練第二階段。評估數字等全部跑完、核對過之後再補上。',
          en:
            'Our first adapter was a single linear layer. We have since switched to a convolutional design based on the authors’ released code and retrained stage 1 with it; stage 2 is now being retrained on top. Evaluation figures will be added once every run has finished and been checked.',
        },
      },
    ],
    period: null,
  },
  {
    // 來源：使用者 2026-12-22 用 templates/project-update.md 填好的回傳。
    // EQTransformer 只完成整合，還沒接即時資料跑過；偵測結果還沒送到下游的預警模型；準確度還沒評估——都不要寫成已完成。
    // 數字是接收量，不是偵測準確度。組員正在重新訓練 EQTransformer，權重與訓練資料等使用者更新後再補。
    // 不寫伺服器位址、帳號、MQTT topic 或內部路徑。
    id: 'realtime',
    status: 'active',
    primary: false,
    title: {
      'zh-Hant': '即時地震波形接收與 P 波偵測',
      en: 'Real-time Seismic Waveform Ingestion and P-wave Picking',
    },
    summary: {
      'zh-Hant':
        '透過 MQTT 即時接收 P-Alert 地震網的三軸加速度波形，逐站偵測 P 波到時，之後要作為地震預警模型的輸入。偵測有兩種可切換的方法：帶通濾波加 STA/LTA，以及深度學習模型 EQTransformer。STA/LTA 已接上即時資料試跑，EQTransformer 已整合進同一套流程。即時接收 679 個測站，約每秒 2,000 個封包（2026-12-16 實測，接收 20 秒）。',
      en:
        'Receives three-component acceleration waveforms from the P-Alert seismic network in real time over MQTT and picks P-wave arrivals station by station, intended as input for a downstream earthquake early warning model. Two interchangeable pickers are available: band-pass filtering with STA/LTA, and the deep-learning model EQTransformer. STA/LTA has had a trial run on the live stream, and EQTransformer is integrated into the same pipeline. It receives 679 stations live, about 2,000 packets per second (measured over 20 seconds on 2026-12-16).',
    },
    source: null,
    period: { 'zh-Hant': '2026-10 起', en: 'Since October 2026' },
  },
  {
    // 來源：使用者 2026-10-18 用 templates/project-update.md 填好的回傳。
    // 使用者只同意公開「轉錄速度」這個數字（含量測條件）；記憶體用量、錯誤率都不寫。
    // 課堂錄音與逐字稿沒有公開，不得寫成有公開資料集。中文名稱未提供，先用英文原名。
    // 期間回傳寫「2026-10 起」但狀態是已完成，待使用者確認，先不填。
    // 2026-10-25 使用者指定：放在原本「即時系統」的位置（黑客松上面）。
    id: 'audio-to-summarize',
    status: 'closed',
    primary: false,
    title: {
      'zh-Hant': 'Audio to Summarize',
      en: 'Audio to Summarize',
    },
    summary: {
      'zh-Hant':
        '在 Apple Silicon Mac 上本機批次轉錄課堂錄音的工具，以 MLX 執行 Cohere Transcribe 2B（int8 量化），長音檔在能量最低處切成 35 秒以內的片段。模型本身沒有語言偵測，因此改用中文模式解碼每個檔案的幾段樣本，依漢字比例判斷是英文還是中文授課；中文課保留英文術語、轉為台灣繁體，並移除模型在靜音段產生的重複輸出。輸出附時間標記的逐字稿與字幕，再交給 LLM 整理重點。在 MacBook Pro（M5、32GB）上約 50 倍即時速度：17 段真實課堂錄音（英文與中文授課）共 9 小時 54 分，純轉錄耗時 12 分鐘（不含模型載入與音檔轉檔）。',
      en:
        'A tool for batch-transcribing lecture recordings locally on Apple Silicon Macs, running Cohere Transcribe 2B (int8) with MLX and splitting long audio into segments of at most 35 s at low-energy points. Because the model has no language identification, each file is classified as English or Mandarin by decoding a few samples in Mandarin mode and measuring the share of Han characters. Mandarin output keeps English technical terms, is converted to Taiwan Traditional Chinese, and has the repetition loops the model produces on silence removed. The result is a timestamped transcript and subtitle file per recording, ready to hand to an LLM for summarization. About 50× real time on a MacBook Pro (M5, 32 GB): 17 real lecture recordings (English- and Mandarin-taught) totaling 9 h 54 min were transcribed in 12 minutes of decoding time (excluding model loading and audio conversion).',
    },
    source: null,
    repo: {
      label: 'acheeeee/audio-to-summarize',
      href: 'https://github.com/acheeeee/audio-to-summarize',
    },
    period: null,
  },
  {
    id: 'hackathon',
    status: 'closed',
    primary: false,
    title: {
      'zh-Hant': '2026 新北市 AI 智慧城市黑客松競賽',
      en: '2026 New Taipei City AI Smart City Hackathon',
    },
    summary: {
      'zh-Hant':
        '為新北市法制局做的訴願案 AI 輔助系統：從進件 PDF 擷取欄位、推薦適用法規並提示新舊法時效、比對歷史相似案例，再產出決定書草稿。檢索採 BM25（jieba 斷詞）加 Gemini 向量的混合檢索，所有引用法條都必須來自知識庫原文。後端 Python／FastAPI，前端 Vue。',
      en:
        'An AI assistant for administrative-appeal casework, built for the New Taipei City Legal Affairs Bureau: it extracts fields from incoming PDFs, recommends applicable statutes with amendment-timing alerts, retrieves similar past decisions, and drafts a decision. Retrieval is hybrid BM25 (jieba) plus Gemini embeddings, and every cited statute must come from the knowledge base verbatim. Python / FastAPI backend, Vue frontend.',
    },
    source: null,
    repo: {
      label: 'acheeeee/AI_hackathon_20260912',
      href: 'https://github.com/acheeeee/AI_hackathon_20260912',
    },
    period: null,
  },
  {
    // 來源：使用者 2026-10-15 提供的論文 LaTeX 原稿。大學畢業論文，沒有投稿——不得寫成或暗示已發表。
    // 使用者要求不標類型。數字照原稿，不要改寫成更好看的。年份未提供，不要自己補。
    id: 'heatwave-thesis',
    status: 'closed',
    primary: false,
    authors: 'LI CHIA-CHUN, PEI-CHEN LEE, CHUN-LIN CHENG',
    title: {
      'zh-Hant': 'Efficient 3-Day European Heatwave Forecasting using TSBPCA-optimized LSTM',
      en: 'Efficient 3-Day European Heatwave Forecasting using TSBPCA-optimized LSTM',
    },
    summary: {
      'zh-Hant':
        '熱浪預警要提前得夠早，也要能在一般硬體上跑。輸入是 ERA5 再分析資料中 2000–2023 年歐洲夏季的四個氣象場（2 公尺氣溫、表層土壤濕度、500 hPa 重力位高度、850 hPa 氣溫）。TSBPCA（時序串流批次 PCA）把約 11 萬維的網格資料壓成 8 個主成分，再由兩層輕量 LSTM 讀過去 10 天，提前三天判斷是否發生熱浪。TSBPCA 用串流 QR 分解逐批更新投影基底，不建完整的共變異數矩陣，記憶體需求從標準 PCA 的 100 GB 以上降到 10 GB 以下。評估以召回率優先：測試集 Recall 0.53、Precision 0.26。',
      en:
        'Heatwave warnings need enough lead time and have to run on ordinary hardware. The input is four ERA5 reanalysis fields over Europe for the 2000–2023 summers: 2 m temperature, top-layer soil moisture, 500 hPa geopotential and 850 hPa temperature. TSBPCA (temporal streaming batch PCA) compresses the roughly 113,000-dimensional grid to 8 components, and a two-layer lightweight LSTM reads the past 10 days to flag a heatwave three days ahead. TSBPCA updates its projection basis batch by batch with a streaming QR decomposition and never builds the full covariance matrix, cutting memory from over 100 GB with standard PCA to under 10 GB. Evaluation favours recall: 0.53 recall and 0.26 precision on the test set.',
    },
    source: null,
    repo: null,
    period: null,
  },
];

/**
 * 讀過的論文，最近讀的在前。陣列空的時候首頁會顯示誠實的空狀態。
 * 作者、出處、年份都要查證過再填（下面每篇都已對照原文、arXiv 摘要頁或 Crossref）。
 */
export const READING: ReadingEntry[] = [
  {
    // 2026-12-22 加入；標題、作者、年份對照 arXiv 摘要頁（v1 2020-12-10，未標投稿出處）
    id: 'zhang-u2-2020',
    title: 'Unified Streaming and Non-streaming Two-pass End-to-end Model for Speech Recognition',
    authors: 'Zhang et al.',
    venue: 'arXiv',
    year: '2020',
    href: 'https://arxiv.org/abs/2012.05481',
    state: 'read',
  },
  {
    // 2026-12-22 加入；對照 arXiv 摘要頁與 Crossref（10.21437/Interspeech.2022-11214）
    id: 'an-cuside-2022',
    title: 'CUSIDE: Chunking, Simulating Future Context and Decoding for Streaming ASR',
    authors: 'An et al.',
    venue: 'Interspeech',
    year: '2022',
    href: 'https://arxiv.org/abs/2203.16758',
    state: 'read',
  },
  {
    // 2026-12-22 加入；對照原文 PDF 與 Crossref
    id: 'hui-lidar-registration-2025',
    title: 'Multisource LiDAR Point Cloud Registration Method Based on Progressive Optimization of Triangular Mesh Similarity in Forest Environments',
    authors: 'Hui et al.',
    venue: 'IEEE JSTARS',
    year: '2025',
    href: 'https://doi.org/10.1109/JSTARS.2025.3628445',
    state: 'read',
  },
  {
    // 2026-10-16 加入；標題、作者、年份對照 arXiv 摘要頁（v1 2026-05-18，未標投稿出處）
    id: 'tsai-ctc-word-spotting-2026',
    title: 'Contextual Biasing for Streaming ASR via CTC-based Word Spotting',
    authors: 'Tsai, Lo, Sun & Chen',
    venue: 'arXiv',
    year: '2026',
    href: 'https://arxiv.org/abs/2605.18222',
    state: 'read',
  },
  {
    id: 'coala-2026',
    title: 'COALA: Robust Contextualized Speech-augmented Language Modeling for ASR via Contrastive Regularizer and Biasing Score Estimation',
    authors: 'Guo, Yan, Lo & Chen',
    venue: 'arXiv',
    year: '2026',
    href: 'https://arxiv.org/abs/2607.08117',
    state: 'read',
  },
  {
    id: 'storn-price-1997',
    title: 'Differential Evolution – A Simple and Efficient Heuristic for Global Optimization over Continuous Spaces',
    authors: 'Storn & Price',
    venue: 'Journal of Global Optimization',
    year: '1997',
    href: 'https://doi.org/10.1023/A:1008202821328',
    state: 'read',
  },
  {
    id: 'krogh-hertz-1991',
    title: 'A Simple Weight Decay Can Improve Generalization',
    authors: 'Krogh & Hertz',
    venue: 'NIPS',
    year: '1991',
    href: 'https://papers.baulab.info/papers/Krogh-1991.pdf',
    state: 'read',
  },
];

export interface EducationEntry {
  /** 學位層級，例如 碩士 / 學士 / 高中 */
  level: Record<Locale, string>;
  school: Record<Locale, string>;
  /** 系所；高中沒有就設 null */
  department: Record<Locale, string> | null;
  /** 期間，例如 '2026 –'。未確認就設 null，畫面上會收起來 */
  period: string | null;
  current: boolean;
}

/**
 * 教育背景，最近的在前。照片右邊那塊留白顯示。
 * 來源：使用者 2026-10-03 提供。期間（年份）尚未提供，不要自己補。
 */
export const EDUCATION: EducationEntry[] = [
  {
    level: { 'zh-Hant': '碩士', en: 'MSc' },
    school: { 'zh-Hant': '國立臺灣科技大學', en: 'NTUST' },
    department: { 'zh-Hant': '資訊工程研究所', en: 'Computer Science & Information Engineering' },
    period: null,
    current: true,
  },
  {
    level: { 'zh-Hant': '學士', en: 'BSc' },
    school: { 'zh-Hant': '國立中興大學', en: 'NCHU' },
    department: { 'zh-Hant': '應用數學系', en: 'Applied Mathematics' },
    period: null,
    current: false,
  },
  {
    level: { 'zh-Hant': '高中', en: 'High school' },
    school: { 'zh-Hant': '臺北市立松山高級中學', en: 'Songshan Senior High School, Taipei' },
    department: null,
    period: null,
    current: false,
  },
];

export interface ContactChannel {
  id: string;
  label: string;
  /** 面板上顯示的值 */
  value: string;
  href: string;
}

export const CONTACT: ContactChannel[] = [
  { id: 'email', label: 'EMAIL', value: 'ach3r204@gmail.com', href: 'mailto:ach3r204@gmail.com' },
  { id: 'github', label: 'GITHUB', value: 'acheeeee', href: 'https://github.com/acheeeee' },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'bedo-lee',
    href: 'https://www.linkedin.com/in/bedo-lee-858726404',
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: 'be_do_in_gatao',
    href: 'https://www.instagram.com/be_do_in_gatao/',
  },
];

export const SITE_ORIGIN = 'https://acheeeee.github.io';
