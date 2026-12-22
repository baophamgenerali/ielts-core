/* ==========================================================================
   IELTS CORE: Knowledge-First 42-Module iPhone 13 Application Engine
   - Zero-Scroll 5-Step Tap-Next Deck for all 42 modules (15 Grammar + 27 Skills)
   - Auto Error-Log capture on wrong Step 5 reasoning answer (Chưa sửa -> Đang sửa -> Đã vá)
   - Vocab 360 Bottom Sheet on red-underlined academic words without leaving deck
   - Full-text Markdown drawer ("Xem toàn bài dạng văn bản" from curriculum-42)
   - Interactive Appendix A-G (90-Day Roadmap, Study Log, 60s Planning Timer, Vocab Bank 8/7)
   - Preserves CDI Practice: Hard-Cap Writing Rubric, Micro-Test, Dictation, Speaking Lab
   ========================================================================== */

(function () {
  'use strict';

  const { VOCAB_BANK, LESSONS, IDEA_TOPICS, LENS_META, BASIC_WORDS_45 } = window.IELTS_DATA;
  const {
    WRITING_PROMPTS = {},
    SPEAKING_PROMPTS = {},
    PARAPHRASE_MATRIX = [],
    MICRO_TESTS = { reading: [], listening: [] },
    DICTATION_SETS = []
  } = window.IELTS_PEDAGOGY || {};
  const LIVE_API = window.IELTS_LIVE_API || null;
  const DB = window.IELTS_DB || null;
  const RUBRIC = window.IELTS_RUBRIC || null;
  const CURR42 = window.IELTS_CURRICULUM_42 || null;
  const DECK42 = window.IELTS_DECK_42 || { DECKS: [], VOCAB_BANK_8: [], FUNCTION_PHRASES_7: [], byId: {}, byNum: {} };

  // =========================================================================
  // 1. UNIFIED 42-MODULE ARCHITECTURE & LEGACY ID BRIDGE
  // =========================================================================
  const SKILL_TREE_42 = [
    {
      id: 'writing',
      name: 'Writing',
      color: 'navy',
      tag: '11 bài',
      desc: '6 dạng biểu đồ Task 1 và 5 dạng luận học thuật Task 2 theo ví dụ thật.',
      parts: [
        {
          id: 'task1',
          name: 'Task 1 (Biểu đồ, Bản đồ, Quy trình)',
          desc: '6 bài từ Bài 16 đến Bài 21: đọc xu hướng, chia không gian và viết Overview rõ ràng.',
          deckIds: ['w-line', 'w-static', 'w-maps', 'w-process', 'w-mixed', 'w-future']
        },
        {
          id: 'task2',
          name: 'Viết Phần 2 (Nghị luận 5 dạng)',
          desc: '5 bài từ Bài 22 đến Bài 26: giữ lập trường xuyên suốt và viết đoạn theo Luận điểm, Giải thích, Ví dụ.',
          deckIds: ['w-opinion', 'w-discuss', 'w-outweigh', 'w-probsol', 'w-twopart']
        }
      ]
    },
    {
      id: 'reading',
      name: 'Reading',
      color: 'crimson',
      tag: '8 bài',
      desc: 'Định vị bằng chứng, phân biệt Sai với Không có thông tin và loại phương án nhiễu.',
      parts: [
        {
          id: 'p1',
          name: 'Bài đọc 1 (Nhóm đi theo thứ tự)',
          desc: 'Bài 27 đến Bài 29: Điền từ vào ghi chú, Trả lời ngắn và Đúng / Sai / Không có thông tin.',
          deckIds: ['r-gapfill', 'r-shortans', 'r-tfng']
        },
        {
          id: 'p2',
          name: 'Bài đọc 2 (Quan điểm & Phân đoạn)',
          desc: 'Bài 30 đến Bài 32: Đồng ý / Không đồng ý, Chọn tiêu đề đoạn và Nối thông tin tên riêng.',
          deckIds: ['r-ynng', 'r-headings', 'r-features']
        },
        {
          id: 'p3',
          name: 'Bài đọc 3 (Lập luận sâu & Bẫy nhiễu)',
          desc: 'Bài 33 và Bài 34: Nối vế câu lọc ngữ pháp và Trắc nghiệm nhiều lựa chọn.',
          deckIds: ['r-endings', 'r-mcq']
        }
      ]
    },
    {
      id: 'listening',
      name: 'Listening',
      color: 'crimson',
      tag: '4 bài',
      desc: 'Bắt bẫy người nói tự sửa, định hướng bản đồ và nghe biển báo chuyển mục.',
      parts: [
        {
          id: 'l12',
          name: 'Phần 1 & Phần 2 (Đời sống & Bản đồ)',
          desc: 'Bài 35 và Bài 36: điền biểu mẫu né bẫy tự sửa và giữ điểm xuất phát trên bản đồ.',
          deckIds: ['l-form', 'l-maps']
        },
        {
          id: 'l34',
          name: 'Phần 3 & Phần 4 (Thảo luận & Bài giảng)',
          desc: 'Bài 37 và Bài 38: bẫy đồng ý một phần và biển báo chuyển mục bài giảng.',
          deckIds: ['l-part3', 'l-lecture']
        }
      ]
    },
    {
      id: 'speaking',
      name: 'Speaking',
      color: 'navy',
      tag: '4 bài',
      desc: 'Mở rộng câu tự nhiên không học vẹt, kể chuyện 4 chặng và sửa 3 lỗi phát âm.',
      parts: [
        {
          id: 'sp1',
          name: 'Phần 1 & Phát âm cốt lõi',
          desc: 'Bài 39 và Bài 42: khung Trước đây – Thay đổi – Hiện tại và sửa âm cuối, trọng âm, ngắt cụm.',
          deckIds: ['s-part1', 's-pronun']
        },
        {
          id: 'sp23',
          name: 'Phần 2 & Phần 3 (Kể chuyện & Thảo luận)',
          desc: 'Bài 40 và Bài 41: kể chuyện 4 chặng và mở rộng ý Trả lời, Lý do, Ví dụ.',
          deckIds: ['s-part2', 's-part3']
        }
      ]
    }
  ];

  const LEGACY_TO_DECK = {
    'wt1-dynamic': 'w-line', 'writing-t1-dynamic': 'w-line',
    'wt1-static': 'w-static', 'writing-t1-static': 'w-static',
    'wt1-table-pie': 'w-static', 'writing-t1-table-pie': 'w-static',
    'wt1-maps': 'w-maps', 'writing-t1-maps': 'w-maps',
    'wt1-process': 'w-process', 'writing-t1-process': 'w-process',
    'wt1-mixed': 'w-mixed', 'writing-t1-mixed': 'w-mixed',
    'wt1-future': 'w-future', 'writing-t1-future': 'w-future',
    'wt2-opinion': 'w-opinion', 'writing-t2-opinion': 'w-opinion',
    'wt2-paragraph-style': 'w-opinion', 'writing-t2-academic-style': 'w-opinion',
    'wt2-discussion': 'w-discuss', 'writing-t2-discussion': 'w-discuss',
    'wt2-outweigh': 'w-outweigh', 'writing-t2-outweigh': 'w-outweigh',
    'wt2-problem-solution': 'w-probsol', 'writing-t2-problem-solution': 'w-probsol',
    'wt2-two-part': 'w-twopart', 'writing-t2-two-part': 'w-twopart',
    'read-completion': 'r-gapfill', 'reading-p1-completion': 'r-gapfill', 'reading-p1-gap-fill': 'r-gapfill',
    'reading-p1-short-answer': 'r-shortans',
    'read-tfng-ynng': 'r-tfng', 'reading-p1-tfng': 'r-tfng',
    'reading-p2-ynng': 'r-ynng',
    'read-headings': 'r-headings', 'reading-p2-headings': 'r-headings',
    'read-features-info': 'r-features', 'reading-p2-features': 'r-features',
    'read-endings': 'r-endings', 'reading-p3-endings': 'r-endings',
    'read-mcq': 'r-mcq', 'reading-p3-mcq': 'r-mcq',
    'list-part1': 'l-form', 'listening-p1-distractor': 'l-form',
    'list-part2': 'l-maps', 'listening-p2-maps': 'l-maps',
    'list-part3': 'l-part3', 'listening-p3-partly-agree': 'l-part3',
    'list-part4': 'l-lecture', 'listening-p4-signposting': 'l-lecture',
    'list-mcq-matching': 'l-lecture', 'listening-p4-mcq-matching': 'l-lecture',
    'speak-part1': 's-part1', 'speaking-p1-interview': 's-part1', 'speaking-p1-then-now': 's-part1',
    'speak-part2': 's-part2', 'speaking-p2-narrative': 's-part2',
    'speak-part3': 's-part3', 'speaking-p3-discussion': 's-part3', 'speaking-p3-are': 's-part3',
    'speak-pronunciation': 's-pronun', 'speaking-p1-pronunciation': 's-pronun', 'speaking-pronunciation': 's-pronun',
    'gram-present-tenses': 'g-tenses', 'grammar-present-tenses': 'g-tenses',
    'gram-past-perfect': 'g-tenses', 'grammar-past-perfect': 'g-tenses', 'grammar-chart-tenses': 'g-tenses',
    'gram-comparisons': 'g4', 'grammar-comparison': 'g4',
    'grammar-superlatives': 'g-superlatives',
    'gram-passive': 'g1', 'grammar-passive-maps': 'g1',
    'grammar-passive-present': 'g-passive-proc',
    'gram-participle': 'g-sequencers', 'grammar-participle': 'g-sequencers', 'grammar-sequencers': 'g-sequencers',
    'grammar-future-projections': 'g-future',
    'gram-relative': 'g3', 'grammar-relative': 'g3', 'grammar-relative-clauses': 'g3',
    'gram-although-despite': 'g2', 'grammar-concession': 'g2',
    'gram-hedging': 'g-hedging', 'grammar-hedging': 'g-hedging', 'grammar-modal-hedging': 'g-hedging',
    'gram-gerund-inf': 'g5', 'grammar-gerund-inf': 'g5',
    'gram-inversion-cleft': 'g5', 'grammar-inversion-cleft': 'g5', 'grammar-nominalization': 'g5',
    'gram-usedto-would': 'g-usedto', 'grammar-usedto-would': 'g-usedto', 'grammar-used-to-would': 'g-usedto',
    'gram-stative': 'g-usedto', 'grammar-stative': 'g-usedto',
    'gram-conditionals': 'g-conditionals', 'grammar-conditionals': 'g-conditionals',
    'gram-articles': 'g-articles', 'grammar-articles': 'g-articles',
    'gram-sva': 'g-articles', 'grammar-sva': 'g-articles', 'grammar-articles-plurals': 'g-articles',
    'vocab-6lens-paraphrase': 'g-6lens'
  };

  function resolveDeck(idOrNum) {
    if (idOrNum === null || idOrNum === undefined) return null;
    if (typeof idOrNum === 'number' || /^\d+$/.test(String(idOrNum))) {
      return DECK42.byNum[Number(idOrNum)] || null;
    }
    const key = String(idOrNum).trim();
    if (DECK42.byId[key]) return DECK42.byId[key];
    const mapped = LEGACY_TO_DECK[key];
    return mapped ? (DECK42.byId[mapped] || null) : null;
  }

  // Keep legacy LESSONS enriched for Writing Rubric Grader prompts
  const LEGACY_BY_ID = new Map();
  LESSONS.forEach((l) => {
    const dk = resolveDeck(l.id);
    l.knowId = dk ? dk.alias : l.id;
    l.shortLabel = dk ? `Bài ${dk.num} · ${dk.shortTitle}` : cleanDash(l.title);
    LEGACY_BY_ID.set(l.id, l);
    LEGACY_BY_ID.set(l.knowId, l);
  });

  const SPEAKING_LINKED_DECKS = {
    part1: ['s-part1', 'g-usedto', 's-pronun'],
    part2: ['s-part2', 'g-tenses', 's-pronun'],
    part3: ['s-part3', 'g-hedging', 'g2']
  };

  const OFFICIAL_PRACTICE_LINKS = [
    { badge: 'Bài nghe trên lớp', title: 'Video Listening: Vietnam Coffee Exports (YouTube Short)', url: 'https://www.youtube.com/shorts/Qijq59T27dM' },
    { badge: 'British Council', title: 'Academic Listening (Audio + Transcript + Key)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening' },
    { badge: 'British Council', title: 'Academic Reading & Mock Tests', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic' },
    { badge: 'British Council', title: 'IELTS Familiarisation Test (Thi máy thật)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test' },
    { badge: 'IDP Official', title: 'IDP 75 Free IELTS Practice Tests', url: 'https://ielts.idp.com/prepare/all-test-types/all-skills/practice-test' },
    { badge: 'DOL Tự học', title: 'Free IELTS Online Test', url: 'https://tuhoc.dolenglish.vn/luyen-thi-ielts/free-ielts-online-test' },
    { badge: 'STUDY4', title: 'Luyện từng Passage / Part Online', url: 'https://study4.com/' }
  ];

  const IDEA_TOPIC_KEYWORDS = {
    education: 'education', 'tech-ai': 'technology', environment: 'environment',
    'work-remote': 'employment', health: 'health', transport: 'transport',
    culture: 'culture', hobbies: 'leisure', housing: 'housing',
    government: 'government', crime: 'crime', economy: 'economy',
    media: 'media', 'science-health': 'medicine', family: 'family'
  };

  // =========================================================================
  // 2. PERSISTENT STATE (ALL localStorage CALLS WRAPPED IN try/catch)
  // =========================================================================
  const STORAGE_KEY = 'ielts_core_companion_v1';

  function defaultExamDateStr() {
    const d = new Date(Date.now() + 90 * 86400000);
    return d.toISOString().slice(0, 10);
  }

  function normalizeMistakeStatusLabel(raw) {
    if (raw === 'Đã vá' || raw === 'Retested') return 'Đã vá';
    if (raw === 'Đang sửa' || raw === 'Practising') return 'Đang sửa';
    return 'Chưa sửa';
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        const normStatus = {};
        if (p.mistakeStatus && typeof p.mistakeStatus === 'object') {
          Object.keys(p.mistakeStatus).forEach((k) => {
            normStatus[k] = normalizeMistakeStatusLabel(p.mistakeStatus[k]);
          });
        }
        return {
          learnerName: p.learnerName || 'Học viên IELTS',
          examModule: p.examModule === 'General' ? 'General' : 'Academic',
          targetBand: p.targetBand || '6.5',
          examDate: p.examDate || defaultExamDateStr(),
          savedVocab: Array.isArray(p.savedVocab) ? p.savedVocab : [],
          notes: p.notes && typeof p.notes === 'object' ? p.notes : {},
          drafts: p.drafts && typeof p.drafts === 'object' ? p.drafts : {},
          masteredLessons: Array.isArray(p.masteredLessons) ? p.masteredLessons : [],
          lastWritingBands: p.lastWritingBands && typeof p.lastWritingBands === 'object' ? p.lastWritingBands : { wt1: null, wt2: null },
          fsrsCards: Array.isArray(p.fsrsCards) ? p.fsrsCards : [],
          mistakes: Array.isArray(p.mistakes) ? p.mistakes : [],
          skillChecks: p.skillChecks && typeof p.skillChecks === 'object' ? p.skillChecks : {},
          studyLogs: Array.isArray(p.studyLogs) ? p.studyLogs : [],
          mistakeStatus: normStatus,
          mistakeSchedule: p.mistakeSchedule && typeof p.mistakeSchedule === 'object' ? p.mistakeSchedule : {},
          planning: p.planning && typeof p.planning === 'object' ? p.planning : {},
          assessment: p.assessment && typeof p.assessment === 'object' ? p.assessment : {}
        };
      }
    } catch (_) {}
    return {
      learnerName: 'Học viên IELTS',
      examModule: 'Academic',
      targetBand: '6.5',
      examDate: defaultExamDateStr(),
      savedVocab: [],
      notes: {},
      drafts: {},
      masteredLessons: [],
      lastWritingBands: { wt1: null, wt2: null },
      fsrsCards: [],
      mistakes: [],
      skillChecks: {},
      studyLogs: [],
      mistakeStatus: {},
      mistakeSchedule: {},
      planning: {},
      assessment: {}
    };
  }

  let store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
    updateBadges();
  }

  function isDeckDone(deck) {
    if (!deck) return false;
    return store.masteredLessons.includes(deck.id) || store.masteredLessons.includes(deck.alias);
  }

  function setDeckDone(deck, isDone) {
    if (!deck) return;
    const keep = store.masteredLessons.filter((x) => x !== deck.id && x !== deck.alias);
    if (isDone) keep.push(deck.id);
    store.masteredLessons = keep;
    saveStore();
  }

  // Runtime UI state
  const ui = {
    tab: 'home',              // home | knowledge | practice | progress
    homeQuery: '',
    // Active Zero-Scroll 6-Step Lesson Deck (Bước 1-4 Bản chất + Bước 5 Tầng 1 + Bước 6 Tầng 2)
    deckOpen: false,
    deckId: null,
    deckStep: 1,              // 1..6
    deckQuizPick: null,       // null | 0 | 1 | 2 (Tầng 1)
    deckAutoLoggedStep: false,
    deckTier2Pick: null,      // null | 0 | 1 | 2 (Tầng 2)
    deckTier2Logged: false,
    // Tab 2: Knowledge (4 subtabs)
    kSubTab: 'skills',        // skills | grammar | vocab | appendix
    kSkill: null,             // null | writing | reading | listening | speaking
    kPart: null,              // null | task1 | task2 | p1 | p2 | p3 | l12 | l34 | sp1 | sp23
    vocabBankTopic: 'vb-edu',
    // Appendix 60s Planning Prep Timer
    prep60Sec: 60,
    prep60Id: null,
    // Tab 3: Practice & Grading (Tầng 3)
    pSubTab: 'writing',       // writing | speaking | microtest | scanner
    pWritingLessonId: 'wt1-dynamic',
    pWritingVariantIdx: 0,
    pSelfChecks: {},
    rubricLoading: false,
    rubricResult: null,
    ltLoading: false,
    ltResult: null,
    // Speaking Voice Lab
    speakLabPart: 'part1',
    speakPart2Idx: 0,
    speakTranscript: '',
    speakInterim: '',
    speakDurationSec: 30,
    speakAnalysis: null,
    speakPronChecks: { endings: false, stress: false, chunking: false },
    speechRec: null,
    speechRecSupported: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    examTimerId: null,
    examTimerSec: 0,
    examTimerLabel: '',
    recorder: null,
    recChunks: [],
    recUrl: null,
    recTimer: null,
    recSeconds: 0,
    isRecording: false,
    // Micro-Test + Dictation + WaveSurfer
    mtActive: null,
    mtPane: 'passage',
    mtTimerId: null,
    mtSec: 600,
    mtAnswers: {},
    mtSubmitted: false,
    mtFocusEvIdx: null,
    mtHighlightMode: false,
    mtHighlightedSents: {},
    mtShowTranscript: true,
    dicIdx: 0,
    dicInput: '',
    dicRate: 1.0,
    dicResult: null,
    mp3Url: null,
    mp3Name: '',
    wsLoopA: null,
    wsLoopB: null,
    // Scanner & Ideas
    scannerInput: '',
    scannerResultHtml: '',
    scannerFoundCount: 0,
    scannerReadingLoading: false,
    linearMode: false,
    activeIdeaTopic: IDEA_TOPICS[0].id,
    ideaCollocLoading: false,
    ideaLiveCollocs: {},
    // Vocab & FSRS
    vocabQuery: '',
    dbCards: [],
    dueCards: [],
    mistakes: [],
    testLogs: [],
    reviewMode: null,
    reviewQueue: [],
    reviewIdx: 0,
    reviewRevealed: false,
    reviewInput: '',
    sprintTimerId: null,
    sprintSec: 60,
    sprintPairs: [],
    sprintRightOrder: [],
    sprintLeftPick: null,
    sprintMatched: [],
    sprintMistakes: 0,
    sprintDone: false,
    // Progress Tab
    progSubTab: 'overview',   // overview | errors | backup
    mistakeFilter: 'all',     // all | Chưa sửa | Đang sửa | Đã vá
    activeVocab: null
  };

  // DOM References
  const appMain = document.getElementById('appMain');
  const navButtons = Array.from(document.querySelectorAll('.nav-item'));
  const knowledgeBadge = document.getElementById('knowledgeBadge');

  // Deck & Full-Text Reference DOM
  const deckOverlay = document.getElementById('deckOverlay');
  const deckShell = document.getElementById('deckShell');
  const fullTextBackdrop = document.getElementById('fullTextBackdrop');
  const ftCloseBtn = document.getElementById('ftCloseBtn');
  const ftMeta = document.getElementById('ftMeta');
  const ftTitle = document.getElementById('ftTitle');
  const ftBody = document.getElementById('ftBody');

  // Vocab 360 Sheet DOM
  const vocabBackdrop = document.getElementById('vocabBackdrop');
  const sheetCloseBtn = document.getElementById('sheetCloseBtn');
  const sheetVocabWord = document.getElementById('sheetVocabWord');
  const sheetVocabIpa = document.getElementById('sheetVocabIpa');
  const sheetVocabBand = document.getElementById('sheetVocabBand');
  const sheetVocabTags = document.getElementById('sheetVocabTags');
  const sheetVocabVi = document.getElementById('sheetVocabVi');
  const sheetVocabPos = document.getElementById('sheetVocabPos');
  const sheetVocabSimple = document.getElementById('sheetVocabSimple');
  const sheetVocabEx = document.getElementById('sheetVocabEx');
  const sheetVocabCollocRow = document.getElementById('sheetVocabCollocRow');
  const sheetVocabCollocs = document.getElementById('sheetVocabCollocs');
  const sheetYouGlishLink = document.getElementById('sheetYouGlishLink');
  const sheetSkellLink = document.getElementById('sheetSkellLink');
  const sheetSpeakBtn = document.getElementById('sheetSpeakBtn');
  const sheetSaveBtn = document.getElementById('sheetSaveBtn');
  const sheetSaveLabel = document.getElementById('sheetSaveLabel');

  // Shared Knowledge Quick-View Sheet DOM
  const knowledgeBackdrop = document.getElementById('knowledgeBackdrop');
  const ksCloseBtn = document.getElementById('ksCloseBtn');
  const ksPath = document.getElementById('ksPath');
  const ksTitle = document.getElementById('ksTitle');
  const ksIdTag = document.getElementById('ksIdTag');
  const ksBody = document.getElementById('ksBody');
  const ksCopyBtn = document.getElementById('ksCopyBtn');
  const ksOpenFullBtn = document.getElementById('ksOpenFullBtn');
  let activeQuickDeck = null;

  // Settings Modal DOM
  const settingsBackdrop = document.getElementById('settingsBackdrop');
  const settingsCloseBtn = document.getElementById('settingsCloseBtn');
  const settingsForm = document.getElementById('settingsForm');
  const setLearnerName = document.getElementById('setLearnerName');
  const setTargetBand = document.getElementById('setTargetBand');
  const setExamDate = document.getElementById('setExamDate');

  // Toast DOM
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const toastUndo = document.getElementById('toastUndo');
  let toastTimeout = null;
  let undoCallback = null;

  // =========================================================================
  // 3. HELPERS (Strict zero em-dash sanitizer, Toast, Copy, Speech)
  // =========================================================================
  function cleanDash(str) {
    return String(str || '')
      .replace(/\s*\u2014\s*/g, ': ')
      .replace(/\u2014/g, ', ');
  }

  function escHtml(str) {
    return cleanDash(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function showToast(msg, onUndo) {
    clearTimeout(toastTimeout);
    toastText.textContent = cleanDash(msg);
    if (typeof onUndo === 'function') {
      undoCallback = onUndo;
      toastUndo.classList.remove('hidden');
    } else {
      undoCallback = null;
      toastUndo.classList.add('hidden');
    }
    toastEl.classList.add('show');
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
      undoCallback = null;
    }, onUndo ? 4500 : 2400);
  }

  toastUndo.addEventListener('click', () => {
    if (undoCallback) {
      const fn = undoCallback;
      undoCallback = null;
      toastEl.classList.remove('show');
      fn();
    }
  });

  function copyText(text, label) {
    const clean = cleanDash(text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(() => showToast(label || 'Đã sao chép')).catch(() => fallbackCopy(clean, label));
    } else {
      fallbackCopy(clean, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(label || 'Đã sao chép'); } catch (_) {}
    document.body.removeChild(ta);
  }

  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function speakText(text, rate) {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ đọc giọng nói');
      return;
    }
    stopSpeech();
    const cleaned = String(text || '').replace(/\*\*/g, '').replace(/\s*\/\s*/g, ', ');
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'en-GB';
    utter.rate = rate || 1.0;
    window.speechSynthesis.speak(utter);
  }

  function updateBadges() {
    const dueCount = ui.dueCards ? ui.dueCards.length : 0;
    if (knowledgeBadge) {
      if (dueCount > 0) {
        knowledgeBadge.textContent = dueCount > 99 ? '99+' : String(dueCount);
        knowledgeBadge.classList.remove('hidden');
      } else {
        knowledgeBadge.classList.add('hidden');
      }
    }
  }

  // =========================================================================
  // 4. VOCAB AUTO-HIGHLIGHT (RED ACADEMIC UNDERLINES) & 360 BOTTOM DRAWER
  // =========================================================================
  const vocabLookup = new Map();
  const vocabTerms = [];

  // Enrich vocabLookup with both VOCAB_BANK and DECK42.VOCAB_BANK_8
  VOCAB_BANK.forEach((item) => {
    const b = item.base.toLowerCase();
    const forms = new Set([item.w.toLowerCase(), b]);
    if (!b.includes(' ')) {
      forms.add(b + 's'); forms.add(b + 'es'); forms.add(b + 'ed');
      forms.add(b + 'd'); forms.add(b + 'ing');
      if (b.endsWith('e')) forms.add(b.slice(0, -1) + 'ing');
      if (b.endsWith('y')) { forms.add(b.slice(0, -1) + 'ies'); forms.add(b.slice(0, -1) + 'ied'); }
    }
    forms.forEach((f) => {
      if (!vocabLookup.has(f)) { vocabLookup.set(f, item); vocabTerms.push(f); }
    });
  });

  (DECK42.VOCAB_BANK_8 || []).forEach((grp) => {
    (grp.items || []).forEach((it) => {
      const k = it.en.toLowerCase();
      if (!vocabLookup.has(k)) {
        const obj = { w: it.en, base: it.en, band: '6.5', vi: it.vi, simple45: grp.topic, ex: it.note };
        vocabLookup.set(k, obj);
        vocabTerms.push(k);
      }
    });
  });

  vocabTerms.sort((a, b) => b.length - a.length);
  const vocabRegex = new RegExp('\\b(' + vocabTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi');
  const ACADEMIC_SUFFIX_RE = /(tion|sion|ment|ity|ance|ence|ive|ous|able|ible|ize|ise|logy|ship|ward|ated|ising|izing|ally|arily)$/i;
  const STEP4_STOPWORDS = new Set([
    'about', 'after', 'again', 'among', 'around', 'because', 'before', 'being', 'between',
    'built', 'chart', 'charts', 'child', 'children', 'cities', 'clear', 'could', 'countries',
    'country', 'daily', 'during', 'early', 'every', 'family', 'fewer', 'first', 'found',
    'graph', 'great', 'group', 'groups', 'having', 'higher', 'hours', 'house', 'houses',
    'large', 'later', 'level', 'levels', 'local', 'lower', 'major', 'making', 'money',
    'month', 'months', 'never', 'north', 'number', 'often', 'older', 'online', 'other',
    'others', 'people', 'period', 'place', 'places', 'point', 'power', 'public', 'quite',
    'rather', 'right', 'school', 'schools', 'second', 'seven', 'share', 'shows', 'since',
    'small', 'south', 'spend', 'spent', 'start', 'state', 'still', 'stores', 'study',
    'table', 'taken', 'their', 'there', 'these', 'thing', 'things', 'think', 'third',
    'those', 'three', 'times', 'today', 'total', 'train', 'trains', 'under', 'until',
    'using', 'water', 'where', 'which', 'while', 'women', 'words', 'world', 'would',
    'years', 'young', 'student', 'students', 'person', 'parents', 'workers', 'sales'
  ]);

  function highlightStep4Upgrade(rawText) {
    // Convert **upgraded** segments to <strong> while underlining academic English words in red
    const tokens = [];
    const stash = (html) => {
      const id = `@@VT${tokens.length}@@`;
      tokens.push(html);
      return id;
    };

    const underlineWords = (chunk, insideBold) => {
      let s = chunk.replace(vocabRegex, (match) => {
        const key = match.toLowerCase();
        return stash(`<button type="button" class="vocab-hit" data-vocab-key="${escHtml(key)}">${escHtml(match)}</button>`);
      });
      s = s.replace(/\b([A-Za-z][A-Za-z-]{3,})\b/g, (word) => {
        const low = word.toLowerCase();
        if (BASIC_WORDS_45 && BASIC_WORDS_45.has(low)) return word;
        if (STEP4_STOPWORDS.has(low)) return word;
        if (LIVE_API && LIVE_API.isBasicCEFR(low)) return word;
        const isAwl = Boolean(LIVE_API && LIVE_API.isAWLWord(low));
        const cefr = LIVE_API ? LIVE_API.getWordCEFR(low) : '';
        const shouldHit = isAwl || cefr === 'B2' || cefr === 'C1' || cefr === 'C2' ||
          (insideBold && low.length >= 5) ||
          (low.length >= 7 && ACADEMIC_SUFFIX_RE.test(low));
        if (!shouldHit) return word;
        return stash(`<button type="button" class="vocab-hit" data-vocab-custom="${escHtml(word)}">${escHtml(word)}</button>`);
      });
      return s;
    };

    const parts = String(rawText || '').split(/\*\*([^*]+)\*\*/g);
    let out = '';
    for (let i = 0; i < parts.length; i += 1) {
      const seg = cleanDash(parts[i]);
      if (i % 2 === 1) {
        const processed = underlineWords(seg, true);
        out += `<strong>${escHtml(processed)}</strong>`;
      } else {
        const processed = underlineWords(seg, false);
        out += escHtml(processed);
      }
    }
    out = out.replace(/@@VT(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function scanExternalText(rawText) {
    const safe = escHtml(rawText);
    const foundSet = new Set();
    const tokens = [];
    let processed = safe.replace(vocabRegex, (match) => {
      const key = match.toLowerCase();
      const item = vocabLookup.get(key);
      foundSet.add(item ? item.base : key);
      const idx = tokens.length;
      tokens.push(`<button type="button" class="vocab-hit" data-vocab-key="${escHtml(key)}">${match}</button>`);
      return `__VTOK_${idx}__`;
    });

    processed = processed.replace(/\b([A-Za-z]{5,})\b/g, (word) => {
      if (word.startsWith('__VTOK_')) return word;
      const lower = word.toLowerCase();
      if (BASIC_WORDS_45.has(lower) || STEP4_STOPWORDS.has(lower)) return word;
      if (LIVE_API && LIVE_API.isBasicCEFR(lower)) return word;
      const cefr = LIVE_API ? LIVE_API.getWordCEFR(lower) : '';
      const isAwl = LIVE_API ? LIVE_API.isAWLWord(lower) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2' || isAwl) {
        foundSet.add(lower);
        return `<button type="button" class="vocab-hit" data-vocab-custom="${escHtml(word)}" data-cefr="${cefr}">${word}</button>`;
      }
      if (!cefr && lower.length >= 7 && (lower.length >= 9 || ACADEMIC_SUFFIX_RE.test(lower))) {
        foundSet.add(lower);
        return `<button type="button" class="vocab-hit" data-vocab-custom="${escHtml(word)}">${word}</button>`;
      }
      return word;
    });

    processed = processed.replace(/__VTOK_(\d+)__/g, (_, i) => tokens[Number(i)]);
    return { html: processed.replace(/\n/g, '<br>'), count: foundSet.size };
  }

  function applyLinearthinking(rawText) {
    let s = escHtml(rawText || '');
    s = s.replace(/\(([^()]{3,140})\)/g, '<span class="lt-dim">($1)</span>');
    s = s.replace(/(^|[.!?]\s+)((?:Although|Though|Even though|While|Whereas|Despite|In spite of|Because|Since|When|Once|After|Before|Compared with|Overall|However|Nevertheless|Consequently|Moreover|In addition|In conclusion)[^.,!?]{2,110},)/g, '$1<span class="lt-dim">$2</span>');
    s = s.replace(/(,\s+(?:which|who|where|whose|after which|whereas|while|although|including|such as|leading to|resulting in|making)\b[^.!?]{3,120})(?=[.,!?]|$)/gi, '<span class="lt-dim">$1</span>');
    return s;
  }

  function isTermSaved(term) {
    const k = String(term || '').toLowerCase();
    return store.savedVocab.some((v) => String(v.base || v.word || '').toLowerCase() === k);
  }

  let lastFocusedEl = null;

  function formatPosVietnamese(rawPos) {
    const k = String(rawPos || '').trim().toLowerCase();
    const map = {
      v: 'Động từ', verb: 'Động từ',
      n: 'Danh từ', noun: 'Danh từ',
      adj: 'Tính từ', adjective: 'Tính từ',
      adv: 'Trạng từ', adverb: 'Trạng từ',
      conj: 'Liên từ nối mệnh đề', conjunction: 'Liên từ nối mệnh đề',
      prep: 'Giới từ', preposition: 'Giới từ',
      'v.p': 'Cụm động từ', 'n.p': 'Cụm danh từ', 'adj.p': 'Cụm tính từ',
      'n/v': 'Danh từ / Động từ', phr: 'Cụm từ cố định',
      idiom: 'Thành ngữ tự nhiên', colloc: 'Cụm từ ghép tự nhiên'
    };
    return map[k] || (rawPos ? String(rawPos) : 'Từ / Cụm từ học thuật');
  }

  function openVocabSheet(vocabObj) {
    lastFocusedEl = document.activeElement;
    ui.activeVocab = vocabObj;
    const word = vocabObj.base || vocabObj.w || vocabObj.word || '';
    const isAwl = Boolean(vocabObj.isAWL || (LIVE_API && LIVE_API.isAWLWord(word)));
    const isAcl = Boolean(vocabObj.isACL || (LIVE_API && LIVE_API.isACLCollocation(word)));

    sheetVocabWord.textContent = word;
    sheetVocabBand.textContent = `Mục tiêu ${vocabObj.band || '6.0+'}`;
    sheetVocabTags.innerHTML = [
      isAwl ? '<span class="tag-navy">Từ học thuật cốt lõi</span>' : '',
      isAcl ? '<span class="tag-crimson">Cụm từ ghép tự nhiên</span>' : ''
    ].join('');

    // Trình tự 3 bước bắt buộc: (1) Nghĩa tiếng Việt -> (2) Phát âm & Phiên âm -> (3) Từ loại & Cấu trúc câu
    sheetVocabVi.textContent = cleanDash(vocabObj.vi || 'Đang cập nhật nghĩa trong ngữ cảnh...');
    sheetVocabIpa.textContent = vocabObj.ipa ? `Phiên âm: ${vocabObj.ipa}` : 'Bấm nút bên cạnh để nghe cách phát âm chuẩn Anh';
    if (sheetVocabPos) {
      sheetVocabPos.textContent = `Từ loại: ${formatPosVietnamese(vocabObj.pos)}`;
    }
    sheetVocabSimple.textContent = vocabObj.simple45
      ? `Thay cho cách nói đơn giản: ${cleanDash(vocabObj.simple45)}`
      : 'Dùng trực tiếp trong câu học thuật';
    sheetVocabEx.textContent = cleanDash(vocabObj.ex || '');

    if (LIVE_API) {
      sheetYouGlishLink.href = LIVE_API.getYouGlishUrl(word);
      sheetSkellLink.href = LIVE_API.getSkellUrl(word);
    }

    const chips = [
      ...(Array.isArray(vocabObj.collocations) ? vocabObj.collocations : []),
      ...(Array.isArray(vocabObj.synonyms) ? vocabObj.synonyms : [])
    ].slice(0, 8);
    if (chips.length) {
      sheetVocabCollocs.innerHTML = chips.map((c) => `<button type="button" class="btn-sm soft" data-quick-speak="${escHtml(c)}">${escHtml(c)}</button>`).join('');
      sheetVocabCollocRow.classList.remove('hidden');
    } else {
      sheetVocabCollocRow.classList.add('hidden');
      sheetVocabCollocs.innerHTML = '';
    }

    sheetSaveLabel.textContent = isTermSaved(word) ? 'Đã lưu trong Sổ ôn lịch (1–3–7 ngày)' : 'Lưu vào Sổ ôn lịch (1–3–7 ngày)';
    vocabBackdrop.classList.add('open');
    vocabBackdrop.setAttribute('aria-hidden', 'false');
    sheetCloseBtn.focus();
  }

  async function openLiveVocabWord(rawWord, cefrHint) {
    const word = String(rawWord || '').trim();
    if (!word) return;
    const lower = word.toLowerCase();
    if (vocabLookup.has(lower)) {
      openVocabSheet(vocabLookup.get(lower));
      return;
    }

    openVocabSheet({
      base: word,
      band: cefrHint === 'C1' || cefrHint === 'C2' ? '7.0+' : '6.0+',
      cefr: cefrHint || (LIVE_API ? LIVE_API.getWordCEFR(word) : ''),
      ipa: 'Đang tra IPA và phát âm...',
      vi: 'Đang tải nghĩa tiếng Việt và Collocation...',
      simple45: 'Đang tìm từ đồng nghĩa...',
      ex: `Đang tải ví dụ thực tế cho "${word}"...`
    });

    if (!LIVE_API) return;
    const live = await LIVE_API.lookupWordFull(word);
    if (!vocabBackdrop.classList.contains('open') || !ui.activeVocab || (ui.activeVocab.base || '').toLowerCase() !== lower) {
      return;
    }
    if (!live) {
      openVocabSheet({
        base: word,
        band: '6.0+',
        cefr: cefrHint || '',
        ipa: 'Chế độ offline',
        vi: 'Chưa có mạng để tải nghĩa trực tuyến. Bạn vẫn nghe phát âm và lưu vào Sổ ôn lịch 1–3–7 ngày bình thường.',
        simple45: 'Đoán theo ngữ cảnh câu',
        ex: `Academic term: "${word}".`
      });
      return;
    }
    openVocabSheet({
      base: live.word || word,
      pos: live.partOfSpeech || '',
      band: live.cefr === 'C1' || live.cefr === 'C2' ? '7.0+' : '6.0+',
      cefr: live.cefr || cefrHint || '',
      ipa: live.phonetic || '',
      audio: live.audio || '',
      vi: live.vi || live.definition || 'Từ học thuật nâng cao',
      simple45: live.synonyms && live.synonyms.length ? live.synonyms.slice(0, 3).join(', ') : 'Từ học thuật',
      ex: live.example || live.definition || '',
      collocations: live.collocations || [],
      synonyms: live.synonyms || []
    });
  }

  function closeVocabSheet() {
    if (document.activeElement && vocabBackdrop.contains(document.activeElement)) document.activeElement.blur();
    vocabBackdrop.classList.remove('open');
    vocabBackdrop.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function' && document.contains(lastFocusedEl)) lastFocusedEl.focus();
  }

  sheetCloseBtn.addEventListener('click', closeVocabSheet);
  vocabBackdrop.addEventListener('click', (e) => { if (e.target === vocabBackdrop) closeVocabSheet(); });
  sheetVocabCollocs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quick-speak]');
    if (btn) speakText(btn.getAttribute('data-quick-speak'), 0.92);
  });

  sheetSpeakBtn.addEventListener('click', () => {
    if (!ui.activeVocab) return;
    const phrase = ui.activeVocab.base || ui.activeVocab.w;
    if (LIVE_API && ui.activeVocab.audio) {
      LIVE_API.playAudioUrl(ui.activeVocab.audio, () => speakText(phrase, 0.92));
    } else {
      speakText(phrase, 0.92);
    }
  });

  sheetSaveBtn.addEventListener('click', () => {
    if (!ui.activeVocab) return;
    const word = ui.activeVocab.base || ui.activeVocab.w;
    if (isTermSaved(word)) {
      removeVocabEntry(word).then((removed) => {
        sheetSaveLabel.textContent = 'Lưu vào Sổ ôn lịch (1–3–7 ngày)';
        if (removed) showToast(`Đã xóa "${removed.base}" khỏi Sổ ôn lịch`, () => saveVocabEntry(removed));
      });
    } else {
      saveVocabEntry({
        base: word,
        ipa: ui.activeVocab.ipa || '',
        band: ui.activeVocab.band || '6.0+',
        cefr: ui.activeVocab.cefr || '',
        vi: ui.activeVocab.vi || '',
        simple45: ui.activeVocab.simple45 || '',
        ex: ui.activeVocab.ex || '',
        audio: ui.activeVocab.audio || ''
      }).then(() => {
        sheetSaveLabel.textContent = 'Đã lưu trong Sổ ôn lịch (1–3–7 ngày)';
        showToast(`Đã lưu "${word}" vào lịch ôn 1 – 3 – 7 ngày`);
      });
    }
  });

  // =========================================================================
  // 5. FULL-TEXT MARKDOWN REFERENCE SHEET ("Xem toàn bài dạng văn bản")
  // =========================================================================
  function formatInlineMd(raw) {
    let s = escHtml(raw || '');
    s = s.replace(/`([^`]+)`/g, '<span class="md-inline-tag">$1</span>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s;
  }

  function renderMarkdown(md) {
    if (!md) return '';
    const lines = cleanDash(md).split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;
    let inTable = false;
    let tableRows = [];

    const flushLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    };
    const flushTable = () => {
      if (!inTable) return;
      inTable = false;
      const rows = tableRows.filter((r) => !/^\|\s*[-:]+/.test(r.trim()));
      if (rows.length) {
        const parseCells = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
        const head = parseCells(rows[0]);
        const body = rows.slice(1).map(parseCells);
        out.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${head.map((c) => `<th>${formatInlineMd(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${formatInlineMd(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      }
      tableRows = [];
    };

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const trim = line.trim();
      if (!trim) { flushLists(); flushTable(); continue; }
      if (trim.startsWith('|') && trim.endsWith('|')) {
        flushLists();
        inTable = true;
        tableRows.push(trim);
        continue;
      }
      flushTable();
      if (/^#{2,4}\s+/.test(trim)) {
        flushLists();
        out.push(`<h4>${formatInlineMd(trim.replace(/^#{2,4}\s+/, ''))}</h4>`);
      } else if (trim.startsWith('>')) {
        flushLists();
        out.push(`<blockquote>${formatInlineMd(trim.replace(/^>\s*/, ''))}</blockquote>`);
      } else if (/^[\*\-]\s+/.test(trim)) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul>'); inUl = true; }
        out.push(`<li>${formatInlineMd(trim.replace(/^[\*\-]\s+/, ''))}</li>`);
      } else if (/^\d+\.\s+/.test(trim)) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol>'); inOl = true; }
        out.push(`<li>${formatInlineMd(trim.replace(/^\d+\.\s+/, ''))}</li>`);
      } else {
        flushLists();
        out.push(`<p>${formatInlineMd(trim)}</p>`);
      }
    }
    flushLists();
    flushTable();
    return `<div class="md-reader">${out.join('')}</div>`;
  }

  function openFullTextSheet(deckIdOrNum) {
    const deck = resolveDeck(deckIdOrNum);
    if (!deck) return;
    const currObj = CURR42 && CURR42.byId ? CURR42.byId[deck.id] : null;
    ftMeta.textContent = `BÀI ${deck.num} · ${deck.part.toUpperCase()} · BẢN VĂN BẢN GỐC`;
    ftTitle.textContent = cleanDash(deck.title);
    if (currObj && currObj.fullMd) {
      ftBody.innerHTML = renderMarkdown(currObj.fullMd);
    } else {
      ftBody.innerHTML = `<div class="md-reader"><p>${escHtml(deck.step1.headline)}</p><p>${escHtml(deck.step3.why)}</p></div>`;
    }
    fullTextBackdrop.classList.add('open');
    fullTextBackdrop.setAttribute('aria-hidden', 'false');
    ftCloseBtn.focus();
  }

  function closeFullTextSheet() {
    if (document.activeElement && fullTextBackdrop.contains(document.activeElement)) document.activeElement.blur();
    fullTextBackdrop.classList.remove('open');
    fullTextBackdrop.setAttribute('aria-hidden', 'true');
  }

  ftCloseBtn.addEventListener('click', closeFullTextSheet);
  fullTextBackdrop.addEventListener('click', (e) => { if (e.target === fullTextBackdrop) closeFullTextSheet(); });

  // =========================================================================
  // 6. ZERO-SCROLL 6-STEP LESSON DECK (Ví dụ trước Quy tắc sau + Tầng 1 & Tầng 2)
  // =========================================================================
  const STEP_META = [
    null,
    { name: 'Ví dụ trước, quy tắc sau', nextLabel: 'Tiếp: Minh họa & Cấu trúc' },
    { name: 'Minh họa & Khung cấu trúc', nextLabel: 'Tiếp: Soi lỗi hay nhầm' },
    { name: 'Soi lỗi hay nhầm', nextLabel: 'Tiếp: Nâng câu đạt mục tiêu' },
    { name: 'Nâng câu từ cơ bản lên mục tiêu', nextLabel: 'Tiếp: Tầng 1 Nhận diện' },
    { name: 'Tầng 1 · Nhận diện câu đúng / sai', nextLabel: 'Tiếp: Tầng 2 Điền khung' },
    { name: 'Tầng 2 · Điền từ vào khung mẫu', nextLabel: '' }
  ];

  function openLessonDeck(idOrNum, startStep) {
    const deck = resolveDeck(idOrNum);
    if (!deck) {
      showToast('Không tìm thấy bài học tương ứng');
      return;
    }
    stopSpeech();
    ui.deckOpen = true;
    ui.deckId = deck.id;
    ui.deckStep = Math.min(6, Math.max(1, Number(startStep) || 1));
    ui.deckQuizPick = null;
    ui.deckAutoLoggedStep = false;
    ui.deckTier2Pick = null;
    ui.deckTier2Logged = false;
    deckOverlay.classList.remove('hidden');
    deckOverlay.setAttribute('aria-hidden', 'false');
    renderLessonDeck();
  }

  function closeLessonDeck() {
    stopSpeech();
    ui.deckOpen = false;
    deckOverlay.classList.add('hidden');
    deckOverlay.setAttribute('aria-hidden', 'true');
    render();
  }

  window.openLessonDeck = openLessonDeck;

  function formatStep1Example(rawText) {
    const parts = String(rawText || '').split(/\*\*([^*]+)\*\*/g);
    let out = '';
    for (let i = 0; i < parts.length; i += 1) {
      const seg = escHtml(parts[i]);
      if (i % 2 === 1) out += `<strong style="color:var(--navy);border-bottom:2px solid var(--crimson);">${seg}</strong>`;
      else out += seg;
    }
    return out;
  }

  function renderLessonDeck() {
    if (!ui.deckOpen) return;
    const deck = resolveDeck(ui.deckId);
    if (!deck) { closeLessonDeck(); return; }
    const step = ui.deckStep;
    const meta = STEP_META[step];
    const done = isDeckDone(deck);

    let stepBodyHtml = '';

    if (step === 1) {
      // NGUYÊN TẮC 2: Ví dụ trước (gạch chân/in đậm 1-2 cụm quan trọng), quy tắc sau!
      stepBodyHtml = `
        ${deck.step1.example ? `
          <div class="deck-step1-example">
            <span class="field-label" style="color:var(--navy);margin-bottom:2px;">VÍ DỤ TIẾNG ANH THẬT</span>
            <div>${formatStep1Example(deck.step1.example)}</div>
          </div>
        ` : ''}
        <div class="deck-headline-rule">${escHtml(deck.step1.headline)}</div>
        <ul class="deck-points">
          ${(deck.step1.points || []).map((pt, i) => `
            <li class="deck-point-row">
              <span class="deck-point-idx">${i + 1}</span>
              <span>${escHtml(pt)}</span>
            </li>
          `).join('')}
        </ul>
      `;
    } else if (step === 2) {
      const s2 = deck.step2 || {};
      stepBodyHtml = `
        ${s2.svg ? `<div class="deck-svg-frame">${s2.svg}</div>` : ''}
        ${Array.isArray(s2.rows) && s2.rows.length ? `
          <table class="deck-mini-table">
            <tbody>
              ${s2.rows.map((r) => `
                <tr>
                  <td>${escHtml(r[0] || '')}</td>
                  <td>${escHtml(r[1] || '')}${r[2] ? `<div class="helper-text">${escHtml(r[2])}</div>` : ''}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}
        ${s2.note ? `<div class="deck-causal-note"><strong>Lưu ý thực hành:</strong> ${escHtml(s2.note)}</div>` : ''}
      `;
    } else if (step === 3) {
      const s3 = deck.step3 || {};
      stepBodyHtml = `
        <div class="deck-contrast-card is-wrong">
          <span class="deck-contrast-tag">CHƯA CHUẨN</span>
          <div>${escHtml(s3.wrong || '')}</div>
        </div>
        <div class="deck-contrast-card is-right">
          <span class="deck-contrast-tag">CÁCH VIẾT CHUẨN</span>
          <div>${escHtml(s3.right || '')}</div>
        </div>
        <div class="deck-causal-note">
          <strong>Giải thích:</strong> ${escHtml(s3.why || '')}
        </div>
      `;
    } else if (step === 4) {
      const s4 = deck.step4 || {};
      stepBodyHtml = `
        <div class="deck-b50-block">
          <div class="field-label">CÂU CƠ BẢN</div>
          <div>${escHtml(s4.b50 || '')}</div>
        </div>
        <div class="deck-b65-block">
          <div class="field-label" style="color:var(--navy);">CÂU ĐÃ NÂNG CẤP</div>
          <div>${highlightStep4Upgrade(s4.b65 || '')}</div>
        </div>
        <div class="deck-audio-row">
          <span class="helper-text">Chạm từ gạch đỏ để học 3 bước (Nghĩa, Phát âm, Cách dùng).</span>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn-sm soft" id="deckSpeak10Btn">Nghe 1.0x</button>
            <button type="button" class="btn-sm outline" id="deckSpeak085Btn">0.85x</button>
          </div>
        </div>
        <div class="deck-causal-note">
          <strong>Bắc cầu nâng cấp:</strong> ${escHtml(s4.why || '')}
        </div>
      `;
    } else if (step === 5) {
      // TẦNG 1: NHẬN DIỆN (Không gợi ý trong ngoặc, phản hồi chẩn đoán 1 dòng)
      const s5 = deck.step5 || {};
      const picked = ui.deckQuizPick;
      const letters = ['A', 'B', 'C', 'D'];
      const isRight = picked !== null && picked === s5.ans;
      const isWrong = picked !== null && picked !== s5.ans;
      stepBodyHtml = `
        <div class="deck-quiz-q">${escHtml(s5.q || '')}</div>
        <div class="deck-opts">
          ${(s5.opts || []).map((opt, idx) => {
            let cls = 'deck-opt-btn';
            if (picked !== null) {
              if (idx === s5.ans && isRight) cls += ' is-correct';
              else if (idx === picked && isWrong) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-deck-opt="${idx}">
                <span class="deck-opt-letter">${letters[idx]}.</span>
                <span>${escHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${isRight ? `
          <div class="deck-feedback ok">
            <strong>Chính xác:</strong> ${escHtml(s5.okWhy || '')}
          </div>
        ` : ''}
        ${isWrong ? `
          <div class="deck-feedback err">
            <strong>Cách sửa:</strong> ${escHtml(s5.errWhy || '')}
            <div style="margin-top:4px;font-weight:700;color:var(--crimson);">
              Đã lưu vào Sổ Lỗi (${escHtml(s5.errLabel || 'Lỗi cần ôn lại')}) để nhắc ôn sau 1 ngày, 3 ngày và 7 ngày.
            </div>
          </div>
        ` : ''}
      `;
    } else {
      // TẦNG 2: KIỂM SOÁT — ĐIỀN TỪ VÀO KHUNG MẪU + CẦU NỐI SANG TẦNG 3
      const s6 = deck.step6 || {};
      const picked6 = ui.deckTier2Pick;
      const isRight6 = picked6 !== null && picked6 === s6.ans;
      const isWrong6 = picked6 !== null && picked6 !== s6.ans;
      const chosenWord = picked6 !== null && s6.choices ? s6.choices[picked6] : '______';
      const filledTemplate = escHtml(s6.template || '').replace(
        '______',
        `<span class="deck-fill-slot ${isRight6 ? 'filled-ok' : ''}">${escHtml(chosenWord)}</span>`
      );
      stepBodyHtml = `
        <div class="deck-quiz-q">${escHtml(s6.prompt || '')}</div>
        <div class="deck-fill-box">${filledTemplate}</div>
        <div class="deck-opts">
          ${(s6.choices || []).map((ch, idx) => {
            let cls = 'deck-opt-btn';
            if (picked6 !== null) {
              if (idx === s6.ans && isRight6) cls += ' is-correct';
              else if (idx === picked6 && isWrong6) cls += ' is-wrong';
            }
            return `
              <button type="button" class="${cls}" data-deck6-opt="${idx}">
                <span class="deck-opt-letter">${idx + 1}.</span>
                <span>${escHtml(ch)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${isRight6 ? `
          <div class="deck-feedback ok">
            <strong>Chính xác:</strong> ${escHtml(s6.okWhy || '')}
            ${s6.practice ? `<button type="button" class="deck-tier3-btn" data-go-tier3="${escHtml(s6.practice.tab)}" data-tier3-id="${escHtml(s6.practice.id)}">${escHtml(s6.practice.label)}</button>` : ''}
          </div>
        ` : ''}
        ${isWrong6 ? `
          <div class="deck-feedback err">
            <strong>Cách sửa:</strong> ${escHtml(s6.errWhy || '')}
            <div style="margin-top:4px;font-weight:700;color:var(--crimson);">
              Đã lưu câu này vào Sổ Lỗi để nhắc ôn sau 1 ngày, 3 ngày và 7 ngày. Hãy chọn lại từ đúng.
            </div>
          </div>
        ` : ''}
      `;
    }

    const canFinish = step === 6 && (ui.deckTier2Pick === (deck.step6 && deck.step6.ans) || done);
    const nextBtnText = step < 6
      ? meta.nextLabel
      : (canFinish ? `Hoàn thành Bài ${deck.num}` : 'Chọn từ điền vào khung ở trên');

    deckShell.innerHTML = `
      <header class="deck-top">
        <div class="deck-top-bar">
          <button type="button" class="icon-btn" id="deckCloseBtn" aria-label="Đóng bài học">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <button type="button" class="deck-fulltext-btn" id="deckOpenFullTextBtn">
            Xem toàn bài dạng văn bản
          </button>
        </div>
        <div class="deck-meta-line">BÀI ${deck.num} · ${escHtml(deck.shortTitle)} · BƯỚC ${step}/6</div>
        <div class="deck-seg-bar" aria-hidden="true">
          ${[1, 2, 3, 4, 5, 6].map((n) => `<span class="deck-seg ${n < step ? 'done' : n === step ? 'active' : ''}"></span>`).join('')}
        </div>
      </header>

      <div class="deck-body" id="deckStepViewport">
        <div class="deck-step-head">
          <div class="deck-step-kicker">BƯỚC ${step}/6 · ${escHtml(meta.name.toUpperCase())}</div>
          <h2 id="deckStepTitle" class="deck-step-title">${escHtml(deck.title)}</h2>
          ${step === 1 ? `<p class="deck-step-sub">${escHtml(deck.sub)}</p>` : ''}
        </div>
        ${stepBodyHtml}
      </div>

      <footer class="deck-bottom">
        ${step > 1 ? `<button type="button" class="deck-prev-btn" id="deckPrevBtn">Quay lại</button>` : ''}
        <button type="button" class="deck-next-btn ${step === 6 && canFinish ? 'finish' : ''}" id="deckNextBtn">
          ${escHtml(nextBtnText)}
        </button>
      </footer>
    `;
  }

  deckShell.addEventListener('click', (e) => {
    const t = e.target;
    const deck = resolveDeck(ui.deckId);
    if (!deck) return;

    if (t.closest('#deckCloseBtn')) {
      closeLessonDeck();
      return;
    }
    if (t.closest('#deckOpenFullTextBtn')) {
      openFullTextSheet(deck.id);
      return;
    }
    if (t.closest('#deckPrevBtn')) {
      stopSpeech();
      if (ui.deckStep > 1) {
        ui.deckStep -= 1;
        renderLessonDeck();
      }
      return;
    }
    if (t.closest('#deckSpeak10Btn')) {
      speakText(deck.step4.b65, 1.0);
      return;
    }
    if (t.closest('#deckSpeak085Btn')) {
      speakText(deck.step4.b65, 0.85);
      return;
    }

    // Tapping red-underlined word in Step 4 opens Vocab 360 Sheet WITHOUT leaving the deck
    const vocabHit = t.closest('.vocab-hit');
    if (vocabHit) {
      const k = vocabHit.getAttribute('data-vocab-key');
      const custom = vocabHit.getAttribute('data-vocab-custom');
      if (k && vocabLookup.has(k)) openVocabSheet(vocabLookup.get(k));
      else if (custom) openLiveVocabWord(custom, '');
      return;
    }

    // Step 5 (Tầng 1: Nhận diện)
    const optBtn = t.closest('[data-deck-opt]');
    if (optBtn) {
      const idx = Number(optBtn.getAttribute('data-deck-opt'));
      ui.deckQuizPick = idx;
      if (idx === deck.step5.ans) {
        renderLessonDeck();
      } else {
        if (!ui.deckAutoLoggedStep) {
          ui.deckAutoLoggedStep = true;
          const s5 = deck.step5;
          const errSkill = deck.skill === 'grammar' ? 'writing' : deck.skill;
          pushManualMistake({
            code: s5.errLabel || 'Lỗi cần ôn lại',
            skill: errSkill,
            category: `${s5.errLabel || 'Lỗi cần ôn lại'} · Bài ${deck.num}`,
            lessonId: deck.id,
            original: s5.opts[idx] || '',
            fix: s5.opts[s5.ans] || '',
            rule: s5.errWhy || ''
          }, true);
        }
        renderLessonDeck();
      }
      return;
    }

    // Step 6 (Tầng 2: Điền từ vào khung mẫu)
    const opt6Btn = t.closest('[data-deck6-opt]');
    if (opt6Btn && deck.step6) {
      const idx = Number(opt6Btn.getAttribute('data-deck6-opt'));
      ui.deckTier2Pick = idx;
      if (idx === deck.step6.ans) {
        setDeckDone(deck, true);
        renderLessonDeck();
      } else {
        if (!ui.deckTier2Logged) {
          ui.deckTier2Logged = true;
          const errSkill = deck.skill === 'grammar' ? 'writing' : deck.skill;
          pushManualMistake({
            code: (deck.step5 && deck.step5.errLabel) || 'Lỗi điền khung mẫu',
            skill: errSkill,
            category: `Điền khung mẫu · Bài ${deck.num}`,
            lessonId: deck.id,
            original: `${deck.step6.template} (chọn: ${deck.step6.choices[idx]})`,
            fix: deck.step6.choices[deck.step6.ans],
            rule: deck.step6.errWhy || ''
          }, true);
        }
        renderLessonDeck();
      }
      return;
    }

    // Direct bridge from Step 6 (Tầng 2) to Tab Luyện & Chấm (Tầng 3)
    const goTier3 = t.closest('[data-go-tier3]');
    if (goTier3) {
      const targetSub = goTier3.getAttribute('data-go-tier3') || 'writing';
      const targetId = goTier3.getAttribute('data-tier3-id') || '';
      setDeckDone(deck, true);
      closeLessonDeck();
      ui.pSubTab = targetSub;
      if (targetSub === 'writing' && targetId) {
        ui.pWritingLessonId = targetId;
        ui.pWritingVariantIdx = 0;
        ui.rubricResult = null;
      } else if (targetSub === 'speaking' && targetId) {
        ui.speakLabPart = targetId;
      }
      switchTab('practice', true);
      return;
    }

    if (t.closest('#deckNextBtn')) {
      stopSpeech();
      if (ui.deckStep < 6) {
        ui.deckStep += 1;
        renderLessonDeck();
        return;
      }
      if (ui.deckTier2Pick === (deck.step6 && deck.step6.ans) || isDeckDone(deck)) {
        setDeckDone(deck, true);
        const nextDeck = DECK42.byNum[deck.num + 1] || null;
        closeLessonDeck();
        if (nextDeck) {
          showToast(`Đã hoàn thành Bài ${deck.num}/${DECK42.DECKS.length}`, null);
        } else {
          showToast('Chúc mừng bạn đã hoàn thành trọn bộ 42 bài');
        }
      } else {
        showToast('Hãy chọn từ điền vào khung mẫu ở trên để chốt bài');
      }
    }
  });

  // =========================================================================
  // 7. NON-DESTRUCTIVE QUICK KNOWLEDGE CARD SHEET (FOR PRACTICE & CDI)
  // =========================================================================
  function openKnowledgeCardSheet(knowId) {
    const deck = resolveDeck(knowId);
    if (!deck) {
      showToast('Không tìm thấy thẻ kiến thức tương ứng');
      return;
    }
    activeQuickDeck = deck;
    ksPath.textContent = `BÀI ${deck.num} · ${deck.part.toUpperCase()}`;
    ksTitle.textContent = cleanDash(deck.title);
    ksIdTag.textContent = deck.alias;

    ksBody.innerHTML = `
      <div class="ks-block">
        <div class="item-title" style="margin-bottom:6px;">Bản chất giám khảo chấm</div>
        <div class="deck-headline-rule">${escHtml(deck.step1.headline)}</div>
      </div>
      <div class="ks-block">
        <div class="item-title" style="margin-bottom:6px;">Cặp đối chiếu Sai sang Đúng</div>
        <div class="deck-contrast-card is-wrong" style="margin-bottom:8px;">
          <span class="deck-contrast-tag">SAI</span>
          <div>${escHtml(deck.step3.wrong)}</div>
        </div>
        <div class="deck-contrast-card is-right">
          <span class="deck-contrast-tag">ĐÚNG</span>
          <div>${escHtml(deck.step3.right)}</div>
        </div>
        <p class="helper-text" style="margin-top:6px;">${escHtml(deck.step3.why)}</p>
      </div>
      <div class="ks-block">
        <div class="item-title" style="margin-bottom:6px;">Câu nâng cấp Band 6.5+</div>
        <div class="deck-b65-block">${highlightStep4Upgrade(deck.step4.b65)}</div>
      </div>
    `;

    knowledgeBackdrop.classList.add('open');
    knowledgeBackdrop.setAttribute('aria-hidden', 'false');
    ksCloseBtn.focus();
  }

  function closeKnowledgeCardSheet() {
    if (document.activeElement && knowledgeBackdrop.contains(document.activeElement)) document.activeElement.blur();
    knowledgeBackdrop.classList.remove('open');
    knowledgeBackdrop.setAttribute('aria-hidden', 'true');
  }

  window.openKnowledgeCardSheet = openKnowledgeCardSheet;

  ksCloseBtn.addEventListener('click', closeKnowledgeCardSheet);
  knowledgeBackdrop.addEventListener('click', (e) => { if (e.target === knowledgeBackdrop) closeKnowledgeCardSheet(); });
  ksBody.addEventListener('click', (e) => {
    const vh = e.target.closest('.vocab-hit');
    if (vh) {
      const k = vh.getAttribute('data-vocab-key');
      const custom = vh.getAttribute('data-vocab-custom');
      if (k && vocabLookup.has(k)) openVocabSheet(vocabLookup.get(k));
      else if (custom) openLiveVocabWord(custom, '');
    }
  });
  ksCopyBtn.addEventListener('click', () => {
    if (!activeQuickDeck) return;
    copyText(`${activeQuickDeck.title}\n- ${activeQuickDeck.step1.headline}\n- Đúng: ${activeQuickDeck.step3.right}`, 'Đã sao chép quy tắc cốt lõi');
  });
  ksOpenFullBtn.addEventListener('click', () => {
    if (!activeQuickDeck) return;
    const id = activeQuickDeck.id;
    closeKnowledgeCardSheet();
    ui.mtActive = null;
    stopMtTimer();
    openLessonDeck(id, 1);
  });

  function renderLinkedKnowledgeStrip(knowIds) {
    const seen = new Set();
    const decks = [];
    (knowIds || []).forEach((kid) => {
      const d = resolveDeck(kid);
      if (d && !seen.has(d.id)) { seen.add(d.id); decks.push(d); }
    });
    if (!decks.length) return '';
    return `
      <div class="ctx-know-bar" aria-label="Kiến thức khớp đề">
        <span class="ctx-label">Khớp đề:</span>
        <div class="ctx-know-scroll">
          ${decks.map((d) => `<button type="button" class="know-link-btn" data-open-know="${escHtml(d.id)}">Bài ${d.num}: ${escHtml(d.shortTitle)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  // Settings Modal
  function openSettingsModal() {
    setLearnerName.value = store.learnerName || 'Học viên IELTS';
    setTargetBand.value = store.targetBand || '6.5';
    setExamDate.value = store.examDate || defaultExamDateStr();
    settingsBackdrop.classList.add('open');
    settingsBackdrop.setAttribute('aria-hidden', 'false');
    setLearnerName.focus();
  }

  function closeSettingsModal() {
    settingsBackdrop.classList.remove('open');
    settingsBackdrop.setAttribute('aria-hidden', 'true');
  }

  settingsCloseBtn.addEventListener('click', closeSettingsModal);
  settingsBackdrop.addEventListener('click', (e) => { if (e.target === settingsBackdrop) closeSettingsModal(); });
  settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    store.learnerName = setLearnerName.value.trim() || 'Học viên IELTS';
    store.targetBand = setTargetBand.value || '6.5';
    store.examDate = setExamDate.value || defaultExamDateStr();
    saveStore();
    closeSettingsModal();
    render();
    showToast(`Đã cập nhật mục tiêu Band ${store.targetBand}`);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (vocabBackdrop.classList.contains('open')) closeVocabSheet();
      else if (knowledgeBackdrop.classList.contains('open')) closeKnowledgeCardSheet();
      else if (fullTextBackdrop.classList.contains('open')) closeFullTextSheet();
      else if (settingsBackdrop.classList.contains('open')) closeSettingsModal();
      else if (ui.deckOpen) closeLessonDeck();
    }
  });

  // =========================================================================
  // 8. DEXIE SYNC, AUTO ERROR-LOG & 42-MODULE FUSE SEARCH
  // =========================================================================
  function syncLocalFsrsAndMistakes() {
    store.fsrsCards = (ui.dbCards || []).map((c) => ({
      id: c.id, word: c.word || c.base, ipa: c.ipa || '', band: c.band || '6.0+',
      cefr: c.cefr || '', vi: c.vi || '', simple45: c.simple45 || '', ex: c.ex || '',
      audio: c.audio || '', due: c.due || Date.now(), stability: c.stability || 0,
      difficulty: c.difficulty || 5, reps: c.reps || 0, state: c.state || 0
    }));
    store.mistakes = (ui.mistakes || []).slice(0, 80);
    saveStore();
  }

  const REVIEW_DAY_STAGES = [1, 3, 7];

  function getMistakeSchedule(m) {
    const key = String(m.id || m.original || '');
    const sch = (store.mistakeSchedule && store.mistakeSchedule[key]) || null;
    if (sch) return sch;
    return { stage: 0, nextAt: (m.lastSeen || Date.now()) + 86400000 };
  }

  function formatMistakeScheduleLabel(m) {
    const st = getMistakeStatus(m);
    if (st === 'Đã vá') return 'Đã vững (hoàn tất 1–3–7 ngày)';
    const sch = getMistakeSchedule(m);
    const days = REVIEW_DAY_STAGES[Math.min(sch.stage || 0, 2)];
    const isDue = sch.nextAt <= Date.now();
    return isDue ? `Đến hạn ôn · Mốc ${days} ngày` : `Nhắc ôn sau ${days} ngày`;
  }

  async function pushManualMistake(entry, silentToast) {
    if (!entry) return;
    const dk = resolveDeck(entry.lessonId);
    const normalized = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      code: entry.code || inferErrorCode(entry),
      skill: entry.skill || 'writing',
      category: entry.category || 'Lỗi cần ôn lại',
      lessonId: dk ? dk.id : (entry.lessonId || 'g-articles'),
      original: String(entry.original || '').slice(0, 140),
      fix: String(entry.fix || '').slice(0, 140),
      rule: String(entry.rule || '').slice(0, 240),
      count: 1,
      lastSeen: Date.now()
    };

    const setInitialSchedule = (k) => {
      store.mistakeStatus[k] = 'Chưa sửa';
      if (!store.mistakeSchedule) store.mistakeSchedule = {};
      store.mistakeSchedule[k] = { stage: 0, nextAt: Date.now() + 86400000 };
    };

    if (DB && DB.isAvailable) {
      const saved = await DB.logMistake(normalized);
      await refreshDbState(false);
      const key = String((saved && saved.id) || normalized.id);
      setInitialSchedule(key);
      saveStore();
    } else {
      const existing = ui.mistakes.find((m) => m.original === normalized.original && m.category === normalized.category);
      if (existing) {
        existing.count = (existing.count || 1) + 1;
        existing.lastSeen = Date.now();
        setInitialSchedule(String(existing.id || existing.original));
      } else {
        ui.mistakes.unshift(normalized);
        setInitialSchedule(String(normalized.id));
      }
      syncLocalFsrsAndMistakes();
    }
    if (!silentToast) {
      showToast('Đã lưu vào Sổ Lỗi (nhắc ôn sau 1 ngày, 3 ngày và 7 ngày)');
    }
  }

  async function refreshDbState(shouldRender) {
    if (!DB || !DB.isAvailable) {
      if (store.fsrsCards && store.fsrsCards.length) {
        ui.dbCards = store.fsrsCards;
        ui.dueCards = ui.dbCards.filter((c) => (c.due || 0) <= Date.now());
      }
      if (store.mistakes && store.mistakes.length) ui.mistakes = store.mistakes;
      updateBadges();
      return;
    }
    const [all, due, mistakes, logs] = await Promise.all([
      DB.getAllVocabCards(),
      DB.getDueCards(Date.now()),
      DB.getMistakes(60),
      DB.getTestLogs(30)
    ]);
    ui.dbCards = all || [];
    ui.dueCards = due || [];
    // Merge any local mistakes if DB was empty on cold load
    if ((!mistakes || !mistakes.length) && store.mistakes && store.mistakes.length) {
      ui.mistakes = store.mistakes;
    } else {
      ui.mistakes = mistakes || [];
    }
    ui.testLogs = logs || [];
    store.savedVocab = ui.dbCards.map((c) => ({
      id: c.id, base: c.word, ipa: c.ipa || '', band: c.band || '6.0+',
      cefr: c.cefr || '', isAWL: Boolean(c.isAWL), isACL: Boolean(c.isACL),
      vi: c.vi || '', simple45: c.simple45 || '', ex: c.ex || '', audio: c.audio || '',
      due: c.due, reps: c.reps || 0
    }));
    syncLocalFsrsAndMistakes();
    if (shouldRender && !ui.deckOpen) render();
  }

  async function saveVocabEntry(entry) {
    const word = String(entry.base || entry.word || '').trim();
    if (!word) return;
    const payload = {
      base: word, word,
      ipa: entry.ipa || '',
      band: entry.band || '6.0+',
      cefr: entry.cefr || (LIVE_API ? LIVE_API.getWordCEFR(word) : '') || '',
      isAWL: Boolean(LIVE_API && LIVE_API.isAWLWord(word)),
      isACL: Boolean(LIVE_API && LIVE_API.isACLCollocation(word)),
      vi: entry.vi || '',
      simple45: entry.simple45 || '',
      ex: entry.ex || '',
      audio: entry.audio || ''
    };
    const idx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === word.toLowerCase());
    if (idx >= 0) store.savedVocab[idx] = Object.assign({}, store.savedVocab[idx], payload);
    else store.savedVocab.unshift(payload);
    saveStore();
    if (DB && DB.isAvailable) {
      await DB.upsertVocabCard(payload);
      await refreshDbState(!ui.deckOpen);
    } else if (!ui.deckOpen) {
      render();
    }
  }

  async function removeVocabEntry(word) {
    const lower = String(word || '').trim().toLowerCase();
    const idx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === lower);
    const removed = idx >= 0 ? store.savedVocab.splice(idx, 1)[0] : null;
    saveStore();
    if (DB && DB.isAvailable) {
      await DB.deleteVocabCardByWord(word);
      await refreshDbState(!ui.deckOpen);
    } else if (!ui.deckOpen) {
      render();
    }
    return removed;
  }

  // 42-Module Search Index (Fuse.js)
  const searchDocs42 = (DECK42.DECKS || []).map((d) => ({
    id: d.id,
    num: d.num,
    title: cleanDash(d.title),
    sub: cleanDash(d.sub),
    part: d.part,
    titleNorm: normalizeText(`${d.num} bai ${d.num} ${d.title} ${d.shortTitle} ${d.alias}`),
    kwNorm: normalizeText(`${d.sub} ${d.step1.headline} ${d.step2.note || ''} ${d.step3.wrong} ${d.step3.right} ${d.step3.why}`)
  }));

  const deckFuse = typeof window.Fuse === 'function'
    ? new window.Fuse(searchDocs42, {
        threshold: 0.34,
        ignoreLocation: true,
        keys: [
          { name: 'titleNorm', weight: 0.65 },
          { name: 'kwNorm', weight: 0.35 }
        ]
      })
    : null;

  function searchDecks42(query) {
    const q = normalizeText(query);
    if (!q) return [];
    const numMatch = q.match(/^(?:bai\s*)?(\d{1,2})$/);
    if (numMatch) {
      const exact = searchDocs42.find((d) => d.num === Number(numMatch[1]));
      if (exact) return [exact];
    }
    if (deckFuse) {
      return deckFuse.search(q).slice(0, 6).map((r) => r.item);
    }
    return searchDocs42.filter((d) => d.titleNorm.includes(q) || d.kwNorm.includes(q)).slice(0, 6);
  }

  // =========================================================================
  // 9. TIMERS (LIVE EXAM COUNTDOWN & 60s PLANNING SHEET TIMER)
  // =========================================================================
  function getCountdownParts() {
    const targetMs = new Date(`${store.examDate || defaultExamDateStr()}T09:00:00`).getTime();
    const diff = Math.max(0, targetMs - Date.now());
    return {
      d: String(Math.floor(diff / 86400000)).padStart(2, '0'),
      h: String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'),
      m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'),
      s: String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
    };
  }

  setInterval(() => {
    const dEl = document.getElementById('cdDays');
    if (!dEl) return;
    const p = getCountdownParts();
    dEl.textContent = p.d;
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    const sEl = document.getElementById('cdSecs');
    if (hEl) hEl.textContent = p.h;
    if (mEl) mEl.textContent = p.m;
    if (sEl) sEl.textContent = p.s;
  }, 1000);

  function stopPrep60Timer() {
    if (ui.prep60Id) { clearInterval(ui.prep60Id); ui.prep60Id = null; }
    const btn = document.getElementById('startPrep60Btn');
    if (btn) btn.textContent = 'Bắt đầu';
  }

  function startPrep60Timer() {
    stopPrep60Timer();
    if (ui.prep60Sec <= 0) ui.prep60Sec = 60;
    const clockEl = document.getElementById('prep60Clock');
    if (clockEl) clockEl.textContent = formatSec(ui.prep60Sec);
    const btn = document.getElementById('startPrep60Btn');
    if (btn) btn.textContent = 'Dừng';
    ui.prep60Id = setInterval(() => {
      ui.prep60Sec -= 1;
      const el = document.getElementById('prep60Clock');
      if (el) el.textContent = formatSec(Math.max(0, ui.prep60Sec));
      if (ui.prep60Sec <= 0) {
        stopPrep60Timer();
        showToast('Hết 60 giây lập dàn ý nháp');
      }
    }, 1000);
  }

  function resetPrep60Timer() {
    stopPrep60Timer();
    ui.prep60Sec = 60;
    const el = document.getElementById('prep60Clock');
    if (el) el.textContent = '01:00';
  }

  function getSkillTreeProgress(skillObj) {
    const ids = skillObj.parts.flatMap((p) => p.deckIds);
    const done = ids.filter((id) => isDeckDone(resolveDeck(id))).length;
    const total = ids.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function getGrammar15Progress() {
    const list = (DECK42.DECKS || []).filter((d) => d.skill === 'grammar');
    const done = list.filter(isDeckDone).length;
    const total = list.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct, list };
  }

  // =========================================================================
  // 10. TAB NAVIGATION & ROUTER
  // =========================================================================
  function switchTab(target, shouldRender) {
    stopSpeech();
    stopExamTimer();
    stopSprintTimer();
    stopPrep60Timer();
    ui.tab = target;
    navButtons.forEach((b) => {
      const active = b.getAttribute('data-tab') === target;
      b.classList.toggle('active', active);
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    if (shouldRender !== false) {
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      if (target === 'knowledge' && ui.tab === 'knowledge') {
        ui.kSkill = null;
        ui.kPart = null;
      }
      switchTab(target, true);
    });
  });

  function render() {
    if (ui.tab === 'home') renderHomeTab();
    else if (ui.tab === 'knowledge') renderKnowledgeTab();
    else if (ui.tab === 'practice') renderPracticeTab();
    else if (ui.tab === 'progress') renderProgressTab();
  }

  // =========================================================================
  // TAB 1: TRANG CHU (KNOWLEDGE-FIRST DASHBOARD, ZERO STREAK / GAMIFICATION)
  // =========================================================================
  function renderHomeTab() {
    const initial = (store.learnerName || 'H').trim().charAt(0).toUpperCase();
    const dueCount = ui.dueCards.length;
    const unfixedErrors = (ui.mistakes || []).filter((m) => getMistakeStatus(m) !== 'Đã vá').length;
    const totalDone42 = (DECK42.DECKS || []).filter(isDeckDone).length;
    const nextDeck = (DECK42.DECKS || []).find((d) => !isDeckDone(d)) || (DECK42.DECKS || [])[0];
    const gramProg = getGrammar15Progress();
    const cd = getCountdownParts();
    const q = ui.homeQuery.trim();
    const searchHits = q ? searchDecks42(q) : [];
    const looksEnglish = /^[a-zA-Z][a-zA-Z\s'-]{1,28}$/.test(q);

    appMain.innerHTML = `
      <header class="home-topbar">
        <button type="button" class="user-profile-btn" id="openSettingsFromProfile" aria-label="Cài đặt mục tiêu và ngày thi">
          <span class="avatar-square" aria-hidden="true">${escHtml(initial)}</span>
          <div class="user-meta">
            <div class="user-name">${escHtml(store.learnerName)}</div>
            <div class="helper-text">Mục tiêu Band ${escHtml(store.targetBand)}</div>
          </div>
        </button>
        <div class="topbar-right">
          <button type="button" class="mode-crimson-btn" id="toggleExamModuleBtn" aria-label="Chuyển đổi IELTS Academic và General">
            IELTS ${escHtml(store.examModule)}
          </button>
          <button type="button" class="icon-btn" id="homeBellBtn" aria-label="Mở sổ từ đến hạn ôn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            ${dueCount > 0 ? `<span class="bell-badge">${dueCount > 99 ? '99+' : dueCount}</span>` : ''}
          </button>
        </div>
      </header>

      <section class="hero-block" aria-label="Tìm kiếm bài học và từ vựng">
        <h1 class="page-title">Học chắc <span class="text-crimson">IELTS</span> 4 kỹ năng</h1>
        <p class="helper-text">Ví dụ trước, quy tắc sau, luyện 3 tầng và nhắc ôn Sổ Lỗi theo lịch 1–3–7 ngày.</p>
        <form id="homeSearchForm" class="search-form" role="search">
          <label for="homeSearchInput" class="sr-only">Tra từ tiếng Anh hoặc tìm trong 42 bài học</label>
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input id="homeSearchInput" class="search-input" type="search" autocomplete="off" value="${escHtml(ui.homeQuery)}" placeholder="Gõ từ tiếng Anh, Bài 16, Maps, remain...">
          ${q ? `<button type="button" class="search-clear-btn" id="clearHomeSearchBtn" aria-label="Xóa từ khóa">×</button>` : ''}
        </form>
        ${q ? `
          <div class="search-results-box">
            ${looksEnglish ? `
              <button type="button" class="search-result-row live-row" data-lookup-word="${escHtml(q)}">
                <div class="clean-list-main">
                  <div class="item-title">Tra từ vựng 3 bước: "${escHtml(q)}"</div>
                  <div class="helper-text">Nghĩa ngữ cảnh, phát âm chuẩn, từ loại và lưu ôn lịch 1–3–7 ngày</div>
                </div>
                <span class="tag-crimson">Tra từ</span>
              </button>
            ` : ''}
            ${searchHits.map((h) => `
              <button type="button" class="search-result-row" data-open-deck="${escHtml(h.id)}">
                <div class="clean-list-main">
                  <div class="item-title">${escHtml(h.title)}</div>
                  <div class="helper-text">${escHtml(h.sub)}</div>
                </div>
                <span class="tag-navy">6 bước</span>
              </button>
            `).join('')}
            ${!looksEnglish && !searchHits.length ? `
              <div class="search-result-row">
                <div class="helper-text">Không tìm thấy bài khớp "${escHtml(q)}". Thử gõ Maps, Process, Bài 16 hoặc từ tiếng Anh bất kỳ.</div>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </section>

      <section class="countdown-card" aria-label="Mục tiêu Band và đếm ngược ngày thi">
        <div class="target-crimson-box">
          <span class="target-crimson-label">Target</span>
          <span class="target-crimson-val">${escHtml(store.targetBand)}</span>
        </div>
        <div class="countdown-right">
          <div class="countdown-top">
            <div>
              <div class="countdown-heading">Đếm ngược ngày thi</div>
              <div class="countdown-sub">Dự kiến: ${escHtml(store.examDate)}</div>
            </div>
            <button type="button" class="gear-btn" id="openSettingsBtn" aria-label="Đổi Target Band và ngày thi">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </button>
          </div>
          <div class="countdown-grid" aria-live="off">
            <div class="cd-cell"><span class="cd-num" id="cdDays">${cd.d}</span><span class="cd-unit">Ngày</span></div>
            <div class="cd-cell"><span class="cd-num" id="cdHours">${cd.h}</span><span class="cd-unit">Giờ</span></div>
            <div class="cd-cell"><span class="cd-num" id="cdMins">${cd.m}</span><span class="cd-unit">Phút</span></div>
            <div class="cd-cell"><span class="cd-num" id="cdSecs">${cd.s}</span><span class="cd-unit">Giây</span></div>
          </div>
        </div>
      </section>

      <!-- Single Horizontal KPI Strip -->
      <section class="kpi-strip" aria-label="Tổng quan học tập">
        <div class="kpi-strip-item">
          <span class="kpi-strip-val">${totalDone42}/42</span>
          <span class="helper-text">Học phần xong</span>
        </div>
        <div class="kpi-strip-item">
          <span class="kpi-strip-val ${dueCount > 0 ? 'crimson' : ''}">${dueCount}</span>
          <span class="helper-text">Từ đến hạn ôn</span>
        </div>
        <div class="kpi-strip-item">
          <span class="kpi-strip-val ${unfixedErrors > 0 ? 'crimson' : ''}">${unfixedErrors}</span>
          <span class="helper-text">Lỗi lịch 1–3–7</span>
        </div>
      </section>

      <!-- Quy trình học 3 bước trên điện thoại (5 - 10 phút) -->
      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Quy trình học 3 bước (5–10 phút)</h2>
          <span class="helper-text">Rõ mạch, không rối</span>
        </div>
        <p class="helper-text">Mỗi khi có 5–10 phút rảnh, đi gọn đúng 3 bước dưới đây.</p>
      </div>

      <div class="clean-list" style="margin-bottom:14px;">
        <button type="button" class="clean-list-item" id="homeFlowStep1Btn" data-open-deck="${escHtml(nextDeck ? nextDeck.id : 'g-tenses')}">
          <span class="flow3-num">1</span>
          <div class="clean-list-main">
            <div class="item-title">Xem nhanh bản chất (2 phút)</div>
            <p class="helper-text">Tiếp theo: ${escHtml(nextDeck ? nextDeck.title : 'Bài 1')}</p>
          </div>
          <span class="tag-navy">Mở bài</span>
        </button>

        <button type="button" class="clean-list-item" id="homeGoGradeBtn">
          <span class="flow3-num crimson">2</span>
          <div class="clean-list-main">
            <div class="item-title">Luyện tập 3 tầng (3–5 phút)</div>
            <p class="helper-text">Nhận diện câu đúng/sai · Điền khung · Tự làm đề Cambridge &amp; Mindset</p>
          </div>
          <span class="tag-crimson">Luyện ngay</span>
        </button>

        <button type="button" class="clean-list-item" id="homeGoErrorLogBtn">
          <span class="flow3-num">3</span>
          <div class="clean-list-main">
            <div class="item-title">Ôn Sổ Lỗi &amp; Từ vựng (2 phút)</div>
            <p class="helper-text">Nhắc lịch 1 ngày – 3 ngày – 7 ngày (${unfixedErrors} lỗi · ${dueCount} từ đến hạn)</p>
          </div>
          <span class="tag-navy">Xem sổ</span>
        </button>
      </div>

      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Bốn kỹ năng (27 học phần)</h2>
          <span class="helper-text">6 khung / bài</span>
        </div>
        <p class="helper-text">Chạm từng kỹ năng để mở bài học vừa khít màn hình, không cần cuộn dài.</p>
      </div>

      <section class="skills-2x2" aria-label="Bốn kỹ năng IELTS">
        ${SKILL_TREE_42.map((sk) => {
          const prog = getSkillTreeProgress(sk);
          return `
            <button type="button" class="skill-tile" data-home-skill="${sk.id}">
              <div class="skill-tile-top">
                <span class="skill-tile-name">${escHtml(sk.name)}</span>
                <span class="corner-tag ${sk.color}">${escHtml(sk.tag)}</span>
              </div>
              <div class="skill-tile-stats">
                <span>${prog.done} / ${prog.total} bài</span>
                <span class="skill-tile-pct">${prog.pct}%</span>
              </div>
              <div class="prog-track">
                <div class="prog-fill ${sk.color === 'crimson' ? 'crimson' : ''}" style="width:${prog.pct}%;"></div>
              </div>
            </button>
          `;
        }).join('')}
      </section>

      <div class="section-head">
        <h2 class="section-title">Ngữ pháp nền &amp; Công cụ bổ trợ</h2>
        <p class="helper-text">15 bài Ngữ pháp lõi theo ví dụ thật và bộ Phụ lục A–G.</p>
      </div>

      <div class="clean-list">
        <button type="button" class="clean-list-item" id="homeGoGrammar15Btn">
          <div class="clean-list-main">
            <div class="item-title">Ngữ pháp lõi &amp; Diễn đạt lại (Bài 1 – 15)</div>
            <p class="helper-text">Đã hoàn thành ${gramProg.done}/${gramProg.total} bài theo luồng 6 bước</p>
          </div>
          <span class="tag-navy">${gramProg.pct}%</span>
        </button>
      </div>
    `;
  }

  // =========================================================================
  // TAB 2: KHO KIEN THUC (42 MODULES + VOCAB/FSRS/8-TOPIC BANK + APPENDIX A-G)
  // =========================================================================
  function renderSkillChecklistBlock(skillKey) {
    if (!CURR42 || !CURR42.skillChecklists || !CURR42.skillChecklists[skillKey]) return '';
    const ck = CURR42.skillChecklists[skillKey];
    const items = ck.items || [];
    const checkedArr = Array.isArray(store.skillChecks[skillKey]) ? store.skillChecks[skillKey] : [];
    return `
      <div class="accordion-stack" style="margin-top:14px;">
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>${escHtml(ck.title)} (${checkedArr.length}/${items.length})</span>
            <span class="helper-text">Tự soát</span>
          </summary>
          <div class="deep-md-inner">
            <div class="check-list">
              ${items.map((txt, idx) => `
                <label class="check-row">
                  <input type="checkbox" data-skill-chk="${escHtml(skillKey)}" data-chk-idx="${idx}" ${checkedArr.includes(idx) ? 'checked' : ''}>
                  <span>${escHtml(txt)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function renderKnowledgeSkillsSubtab() {
    if (!ui.kSkill) {
      return `
        <div class="section-head">
          <h2 class="section-title">Chọn Kỹ năng (27 học phần chuyên sâu)</h2>
          <p class="helper-text">Mỗi bài gói gọn trong 6 bước vừa khít màn hình: Ví dụ thật, Quy tắc, Soi lỗi, Nâng câu, Nhận diện và Điền khung.</p>
        </div>
        <div class="skills-2x2">
          ${SKILL_TREE_42.map((sk) => {
            const prog = getSkillTreeProgress(sk);
            return `
              <button type="button" class="skill-tile" data-k-skill="${sk.id}">
                <div class="skill-tile-top">
                  <span class="skill-tile-name">${escHtml(sk.name)}</span>
                  <span class="corner-tag ${sk.color}">${escHtml(sk.tag)}</span>
                </div>
                <div class="skill-tile-stats">
                  <span>${prog.done} / ${prog.total} bài</span>
                  <span class="skill-tile-pct">${prog.pct}%</span>
                </div>
                <div class="prog-track">
                  <div class="prog-fill ${sk.color === 'crimson' ? 'crimson' : ''}" style="width:${prog.pct}%;"></div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const skillObj = SKILL_TREE_42.find((s) => s.id === ui.kSkill);
    if (!skillObj) { ui.kSkill = null; return renderKnowledgeSkillsSubtab(); }

    if (!ui.kPart) {
      return `
        <nav class="breadcrumb-nav" aria-label="Đường dẫn kiến thức">
          <button type="button" class="bc-link" data-bc-level="root">4 Kỹ năng</button>
          <span class="bc-sep" aria-hidden="true">/</span>
          <span class="bc-current">${escHtml(skillObj.name)}</span>
        </nav>
        <div class="section-head">
          <h2 class="section-title">${escHtml(skillObj.name)}</h2>
          <p class="helper-text">${escHtml(skillObj.desc)}</p>
        </div>
        <div class="clean-list">
          ${skillObj.parts.map((pt) => {
            const done = pt.deckIds.filter((id) => isDeckDone(resolveDeck(id))).length;
            return `
              <button type="button" class="clean-list-item" data-k-part="${escHtml(pt.id)}">
                <div class="clean-list-main">
                  <div class="item-title">${escHtml(pt.name)}</div>
                  <p class="helper-text">${escHtml(pt.desc)}</p>
                </div>
                <span class="corner-tag ${skillObj.color}">${done}/${pt.deckIds.length} bài</span>
              </button>
            `;
          }).join('')}
        </div>
        ${renderSkillChecklistBlock(skillObj.id)}
      `;
    }

    const partObj = skillObj.parts.find((p) => p.id === ui.kPart);
    if (!partObj) { ui.kPart = null; return renderKnowledgeSkillsSubtab(); }
    const decks = partObj.deckIds.map(resolveDeck).filter(Boolean);

    return `
      <nav class="breadcrumb-nav" aria-label="Đường dẫn kiến thức">
        <button type="button" class="bc-link" data-bc-level="root">4 Kỹ năng</button>
        <span class="bc-sep" aria-hidden="true">/</span>
        <button type="button" class="bc-link" data-bc-level="skill">${escHtml(skillObj.name)}</button>
        <span class="bc-sep" aria-hidden="true">/</span>
        <span class="bc-current">${escHtml(partObj.name.split('(')[0].trim())}</span>
      </nav>
      <div class="section-head">
        <h2 class="section-title">${escHtml(partObj.name)}</h2>
        <p class="helper-text">Chạm vào bài học để mở luồng 6 bước vừa gọn 1 màn hình.</p>
      </div>
      <div class="clean-list">
        ${decks.map((d) => {
          const done = isDeckDone(d);
          return `
            <button type="button" class="clean-list-item" data-open-deck="${escHtml(d.id)}">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(d.title)}</div>
                <p class="helper-text">${escHtml(d.sub)}</p>
              </div>
              ${done ? '<span class="done-mark">Đã xong</span>' : '<span class="tag-navy">Học -></span>'}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderKnowledgeGrammarSubtab() {
    const gram = getGrammar15Progress();
    return `
      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Ngữ pháp lõi &amp; Diễn đạt lại (15 bài)</h2>
          <span class="helper-text">${gram.done}/${gram.total} xong</span>
        </div>
        <p class="helper-text">Ví dụ tiếng Anh thật trước, rút quy tắc ngắn sau, đi kèm 2 tầng luyện tập ngay trong bài.</p>
      </div>
      <div class="clean-list">
        ${gram.list.map((d) => {
          const done = isDeckDone(d);
          return `
            <button type="button" class="clean-list-item" data-open-deck="${escHtml(d.id)}">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(d.title)}</div>
                <p class="helper-text">${escHtml(d.sub)}</p>
              </div>
              ${done ? '<span class="done-mark">Đã xong</span>' : '<span class="tag-navy">Học -></span>'}
            </button>
          `;
        }).join('')}
      </div>
      ${renderSkillChecklistBlock('grammar')}
    `;
  }

  // FSRS Review Helpers
  function stopSprintTimer() {
    if (ui.sprintTimerId) { clearInterval(ui.sprintTimerId); ui.sprintTimerId = null; }
  }

  function buildReviewQueue(mode) {
    const due = (ui.dueCards || []).slice();
    const rest = (ui.dbCards || []).filter((c) => !due.some((d) => d.id === c.id));
    let pool = [...due, ...rest];
    if (mode === 'upgrade') {
      const hasBasic = pool.filter((c) => c.simple45 && c.simple45 !== 'Từ học thuật');
      if (hasBasic.length >= 3) pool = hasBasic;
    }
    if (!pool.length) {
      pool = VOCAB_BANK.slice(0, 12).map((v) => ({
        id: null, word: v.base, ipa: v.ipa || '', band: v.band || '6.0+',
        vi: v.vi, simple45: v.simple45 || '', ex: v.ex || '', due: Date.now()
      }));
    }
    return pool.slice(0, 15);
  }

  function startReviewMode(mode) {
    stopSpeech();
    stopSprintTimer();
    ui.reviewMode = mode;
    ui.reviewIdx = 0;
    ui.reviewRevealed = false;
    ui.reviewInput = '';
    if (mode === 'sprint') {
      const shuffled = PARAPHRASE_MATRIX.slice().sort(() => Math.random() - 0.5).slice(0, 6);
      ui.sprintPairs = shuffled.map((p, idx) => ({ id: idx, q: p.q, text: p.text }));
      ui.sprintRightOrder = ui.sprintPairs.map((p) => p.id).sort(() => Math.random() - 0.5);
      ui.sprintLeftPick = null;
      ui.sprintMatched = [];
      ui.sprintMistakes = 0;
      ui.sprintSec = 60;
      ui.sprintDone = false;
      render();
      ui.sprintTimerId = setInterval(() => {
        ui.sprintSec -= 1;
        const tEl = document.getElementById('sprintTimerVal');
        if (tEl) tEl.textContent = `${Math.max(0, ui.sprintSec)}s`;
        if (ui.sprintSec <= 0) { stopSprintTimer(); ui.sprintDone = true; render(); }
      }, 1000);
      return;
    }
    ui.reviewQueue = buildReviewQueue(mode);
    render();
  }

  function formatClozeSentence(card) {
    const word = String(card.word || card.base || '').trim();
    const ex = String(card.ex || '').trim();
    if (!ex) return `Context: "This factor is closely linked to <span class="cloze-blank">______</span> in society."`;
    const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${esc}[a-z]*\\b`, 'i');
    if (re.test(ex)) return escHtml(ex).replace(re, '<span class="cloze-blank">______</span>');
    return `${escHtml(ex)} (Từ cần điền: <span class="cloze-blank">______</span>)`;
  }

  function renderKnowledgeVocabSubtab() {
    const dueCount = ui.dueCards.length;
    const cards = ui.dbCards.length ? ui.dbCards : store.savedVocab;
    const vbTopics = DECK42.VOCAB_BANK_8 || [];
    const activeVb = vbTopics.find((x) => x.id === ui.vocabBankTopic) || vbTopics[0];
    const func7 = DECK42.FUNCTION_PHRASES_7 || [];

    if (ui.reviewMode === 'sprint') {
      const matchedSet = new Set(ui.sprintMatched);
      return `
        <div class="flat-section">
          <div class="kd-sec-head">
            <div>
              <h2 class="section-title">Paraphrase Sprint (60 giây)</h2>
              <p class="helper-text">Ghép cụm Câu hỏi bên trái với cụm tương đương trong Bài đọc bên phải.</p>
            </div>
            <span class="mt-timer" id="sprintTimerVal">${Math.max(0, ui.sprintSec)}s</span>
          </div>
          ${ui.sprintDone ? `
            <p class="item-title" style="margin:10px 0;">Hoàn thành: ${ui.sprintMatched.length}/6 cặp (nhầm ${ui.sprintMistakes} lần)</p>
            <div class="btn-row">
              <button type="button" class="btn-sm crimson" id="sprintRestartBtn">Lượt mới</button>
              <button type="button" class="btn-sm outline" id="reviewExitBtn">Quay lại</button>
            </div>
          ` : `
            <div class="sprint-2col">
              <div class="sprint-col">
                ${ui.sprintPairs.map((p) => `<button type="button" class="sprint-btn ${matchedSet.has(p.id) ? 'matched' : ''} ${ui.sprintLeftPick === p.id ? 'selected' : ''}" data-sprint-left="${p.id}" ${matchedSet.has(p.id) ? 'disabled' : ''}>${escHtml(p.q)}</button>`).join('')}
              </div>
              <div class="sprint-col">
                ${ui.sprintRightOrder.map((pid) => {
                  const p = ui.sprintPairs.find((x) => x.id === pid);
                  return `<button type="button" class="sprint-btn ${matchedSet.has(pid) ? 'matched' : ''}" data-sprint-right="${pid}" ${matchedSet.has(pid) ? 'disabled' : ''}>${escHtml(p.text)}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="btn-row"><button type="button" class="btn-sm outline" id="reviewExitBtn">Thoát</button></div>
          `}
        </div>
      `;
    }

    if (ui.reviewMode && ui.reviewQueue.length) {
      const card = ui.reviewQueue[ui.reviewIdx];
      const word = card.word || card.base || '';
      const prev = DB ? DB.previewIntervals(card) : { 1: '10 phút', 2: '12 giờ', 3: '2 ngày', 4: '4 ngày' };
      return `
        <div class="flat-section">
          <div class="kd-sec-head">
            <span class="item-title">Thẻ ${ui.reviewIdx + 1} / ${ui.reviewQueue.length}</span>
            <button type="button" class="btn-sm outline" id="reviewExitBtn">Thoát</button>
          </div>
          ${ui.reviewMode === 'cloze' ? `
            <p class="reading-serif" style="margin:10px 0;">${formatClozeSentence(card)}</p>
            <p class="helper-text">Nghĩa: ${escHtml(card.vi || '')} (Gợi ý: ${escHtml(word.charAt(0).toUpperCase())}..., ${word.length} ký tự)</p>
          ` : ui.reviewMode === 'upgrade' ? `
            <p class="helper-text" style="margin-top:8px;">Diễn đạt mức Band 4.5 cần nâng cấp:</p>
            <p class="page-title text-crimson" style="margin:4px 0;">${escHtml(card.simple45 || 'Diễn đạt cơ bản')}</p>
            <p class="helper-text">Nghĩa: ${escHtml(card.vi || '')}</p>
          ` : `
            <p class="helper-text" style="margin-top:8px;">Nghe và đọc đuổi theo cụm âm tự nhiên:</p>
            <p class="reading-serif" style="margin:8px 0;">${escHtml(card.ex || word)}</p>
            <div class="btn-row">
              <button type="button" class="btn-sm navy" data-shadow-play="0.85">Nghe 0.85x</button>
              <button type="button" class="btn-sm soft" data-shadow-play="1.0">Nghe 1.0x</button>
            </div>
          `}
          ${!ui.reviewRevealed ? `
            ${ui.reviewMode !== 'shadow' ? `
              <div style="margin-top:12px;">
                <input id="reviewClozeInput" type="text" class="text-input" autocomplete="off" value="${escHtml(ui.reviewInput)}" placeholder="Nhập từ Band 6.5...">
              </div>
              <div class="btn-row">
                <button type="button" class="btn-primary" id="reviewCheckBtn">Kiểm tra</button>
                <button type="button" class="btn-outline" id="reviewRevealBtn">Hiện đáp án</button>
              </div>
            ` : `<div class="btn-row"><button type="button" class="btn-primary full-width" id="reviewRevealBtn">Đã đọc xong, chấm độ nhớ</button></div>`}
          ` : `
            <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line);">
              <p class="page-title text-navy">${escHtml(word)}</p>
              <p class="helper-text">${escHtml(card.vi || '')}</p>
              ${card.ex ? `<p class="reading-serif" style="margin-top:6px;">${escHtml(card.ex)}</p>` : ''}
              <div class="btn-row">
                <button type="button" class="btn-sm soft" data-quick-speak="${escHtml(word)}">Nghe phát âm</button>
                <button type="button" class="btn-sm outline" data-lookup-word="${escHtml(word)}">Thẻ 360°</button>
              </div>
              <p class="helper-text" style="margin-top:10px;">Chọn mức nhớ để hệ thống xếp lịch ôn lại:</p>
              <div class="fsrs-rate-4">
                <button type="button" class="rate-btn again" data-fsrs-rate="1"><strong>Quên</strong><span class="helper-text">${escHtml(prev[1])}</span></button>
                <button type="button" class="rate-btn" data-fsrs-rate="2"><strong>Khó</strong><span class="helper-text">${escHtml(prev[2])}</span></button>
                <button type="button" class="rate-btn good" data-fsrs-rate="3"><strong>Tốt</strong><span class="helper-text">${escHtml(prev[3])}</span></button>
                <button type="button" class="rate-btn easy" data-fsrs-rate="4"><strong>Dễ</strong><span class="helper-text">${escHtml(prev[4])}</span></button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    return `
      <div class="flat-section" style="padding-top:0;">
        <div class="section-head">
          <div class="section-head-row">
            <h2 class="section-title">Ôn từ nhắc lịch (${dueCount} đến hạn)</h2>
            <button type="button" class="btn-sm soft" id="exportAnkiCsvBtn">Xuất thẻ Anki</button>
          </div>
          <p class="helper-text">${cards.length} từ đã lưu. Tự động nhắc ôn theo ngữ cảnh câu để nhớ lâu không cần học vẹt.</p>
        </div>

        <div class="fsrs-grid-4">
          <button type="button" class="fsrs-mode-card" data-start-review="cloze">
            <div class="item-title">1. Điền từ trong câu</div>
            <p class="helper-text">Điền khuyết theo ngữ cảnh</p>
          </button>
          <button type="button" class="fsrs-mode-card" data-start-review="upgrade">
            <div class="item-title">2. Nâng cấp từ vựng</div>
            <p class="helper-text">Đổi từ cơ bản sang học thuật</p>
          </button>
          <button type="button" class="fsrs-mode-card" data-start-review="sprint">
            <div class="item-title">3. Ghép từ đồng nghĩa</div>
            <p class="helper-text">Nối nhanh 6 cặp diễn đạt</p>
          </button>
          <button type="button" class="fsrs-mode-card" data-start-review="shadow">
            <div class="item-title">4. Nghe và đọc đuổi</div>
            <p class="helper-text">Luyện phát âm chậm 0.85x</p>
          </button>
        </div>

        <form id="vocabLiveForm" class="search-form">
          <label for="vocabSearchInput" class="sr-only">Tra từ vựng 3 bước</label>
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input id="vocabSearchInput" class="search-input" type="search" value="${escHtml(ui.vocabQuery)}" placeholder="Nhập từ bất kỳ (ví dụ: unwind, spacious, crucial)...">
        </form>
      </div>

      <!-- Appendix F: Vocabulary Bank 8 Core Topics & 7 Functions -->
      <div class="flat-section">
        <div class="section-head">
          <h3 class="section-title">Ngân hàng Từ vựng 8 Chủ đề &amp; 7 Nhóm câu nối</h3>
          <p class="helper-text">Cụm từ tự nhiên bám sát tài liệu lớp học. Chạm vào từ để mở Thẻ từ 3 bước hoặc nghe đọc.</p>
        </div>
        <label for="vbTopicSelect" class="field-label">Chọn 1 trong 8 chủ đề cốt lõi</label>
        <select id="vbTopicSelect" class="text-input" style="margin-bottom:10px;">
          ${vbTopics.map((tp) => `<option value="${escHtml(tp.id)}" ${activeVb && tp.id === activeVb.id ? 'selected' : ''}>${escHtml(tp.topic)}</option>`).join('')}
        </select>
        ${activeVb ? `
          <div class="clean-list">
            ${activeVb.items.map((it) => `
              <div class="clean-list-item">
                <button type="button" class="clean-list-main" style="text-align:left;" data-lookup-word="${escHtml(it.en)}">
                  <div class="item-title">${escHtml(it.en)} <span class="helper-text">· ${escHtml(it.vi)}</span></div>
                  <p class="helper-text">Cách ghép: ${escHtml(it.note)}</p>
                </button>
                <button type="button" class="btn-sm soft" data-quick-speak="${escHtml(it.en)}">Nghe</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="accordion-stack" style="margin-top:12px;">
          <details class="deep-md-details">
            <summary class="deep-md-summary">
              <span>7 nhóm cụm từ chức năng nối mạch ý</span>
              <span class="helper-text">Mở 7 nhóm</span>
            </summary>
            <div class="deep-md-inner">
              <div class="clean-list">
                ${func7.map((g) => `
                  <div class="clean-list-item" style="display:block;">
                    <div class="item-title">${escHtml(g.group)}</div>
                    <div class="btn-row" style="margin-top:6px;">
                      ${g.phrases.map((ph) => `<button type="button" class="btn-sm outline" data-quick-speak="${escHtml(ph)}">${escHtml(ph)}</button>`).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </details>
        </div>
      </div>

      <div class="flat-section">
        <div class="section-head">
          <h3 class="section-title">Sổ từ ôn lịch của bạn (${cards.length})</h3>
          <p class="helper-text">Chạm vào từ để mở Thẻ từ 3 bước (Nghĩa, Phát âm, Cấu trúc câu).</p>
        </div>
        ${!cards.length ? `
          <div class="empty-box">
            <div class="item-title">Chưa có từ nào được lưu</div>
            <p class="helper-text">Chạm từ gạch chân đỏ ở Bước 4 mỗi bài học để lưu từ vào lịch ôn 1–3–7 ngày.</p>
          </div>
        ` : `
          <div class="clean-list">
            ${cards.slice(0, 30).map((c) => {
              const w = c.word || c.base;
              const isDue = !c.due || c.due <= Date.now();
              return `
                <div class="clean-list-item">
                  <button type="button" class="clean-list-main" style="text-align:left;" data-lookup-word="${escHtml(w)}">
                    <div class="item-title">${escHtml(w)}</div>
                    <p class="helper-text">${escHtml(c.vi || '')}</p>
                  </button>
                  <span class="${isDue ? 'tag-crimson' : 'tag-navy'}">${isDue ? 'Đến hạn' : 'Đã ôn'}</span>
                  <button type="button" class="icon-btn" data-del-vocab="${escHtml(w)}" aria-label="Xóa từ ${escHtml(w)}">×</button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  }

  // Subtab 4: Interactive Appendix A - G (with 60s Planning Timer & Error Log Cycle)
  function renderKnowledgeAppendixSubtab() {
    const appData = (CURR42 && CURR42.APPENDIX) || { roadmap90: [], weeklyPlan: [], errorCodes: [], assessmentItems: [] };
    const pl = store.planning || {};
    const sa = store.assessment || {};
    const logs = store.studyLogs || [];
    const allM = ui.mistakes || [];

    return `
      <div class="section-head">
        <h2 class="section-title">Trọn bộ Phụ lục A - G tương tác</h2>
        <p class="helper-text">Lộ trình 90 ngày, Nhật ký học, Sổ Lỗi xoay vòng, Tờ nháp 60 giây và Tự đánh giá 1-5.</p>
      </div>

      <!-- 60-Second Prep Timer for Writing & Speaking Planning Sheets -->
      <div class="prep60-bar" aria-label="Đồng hồ nháp 60 giây">
        <div>
          <div class="item-title">Đồng hồ lập dàn ý nháp 60s</div>
          <p class="helper-text">Tập phản xạ gạch ý nhanh cho Task 2 &amp; Speaking Part 2</p>
        </div>
        <span class="prep60-clock" id="prep60Clock">${formatSec(ui.prep60Sec)}</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn-sm crimson" id="startPrep60Btn">${ui.prep60Id ? 'Chạy' : 'Bắt đầu'}</button>
          <button type="button" class="btn-sm outline" id="resetPrep60Btn">60s</button>
        </div>
      </div>

      <div class="accordion-stack">
        <!-- Appendix D: Writing Planning Sheets -->
        <details class="deep-md-details" open>
          <summary class="deep-md-summary">
            <span>Phụ lục D: Tờ nháp Writing Task 1 &amp; Task 2</span>
            <span class="helper-text">Tự lưu</span>
          </summary>
          <div class="deep-md-inner">
            <div class="plan-form-grid" style="margin-top:0;">
              <label class="field-label" for="plT1Meta">Task 1: Dạng biểu đồ, đơn vị &amp; mốc thì</label>
              <input id="plT1Meta" type="text" class="text-input" data-plan-field="t1Meta" value="${escHtml(pl.t1Meta || '')}" placeholder="VD: Dynamic 2000-2020 -> Quá khứ đơn, đơn vị %">
              <label class="field-label" for="plT1Ov">Task 1: Overview 2 câu (xu hướng + cực đại, không số)</label>
              <textarea id="plT1Ov" class="text-area" style="min-height:64px;" data-plan-field="t1Ov" placeholder="1. Xu hướng chung... 2. Đối tượng dẫn đầu...">${escHtml(pl.t1Ov || '')}</textarea>
              <label class="field-label" for="plT2Stance">Viết Phần 2: Lập trường &amp; 2 đoạn theo Luận điểm, Giải thích, Ví dụ</label>
              <textarea id="plT2Stance" class="text-area" style="min-height:76px;" data-plan-field="t2Stance" placeholder="Lập trường... Body 1 (Lăng kính 1)... Body 2 (Lăng kính 2)...">${escHtml(pl.t2Stance || '')}</textarea>
            </div>
          </div>
        </details>

        <!-- Appendix E: Speaking Planning Sheets -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục E: Tờ nháp Speaking 60s (Part 2 &amp; Part 3)</span>
            <span class="helper-text">4 chặng</span>
          </summary>
          <div class="deep-md-inner">
            <div class="plan-form-grid" style="margin-top:0;">
              <label class="field-label" for="plSp2">Part 2: 10 từ khóa cho 4 chặng kể chuyện (2 phút)</label>
              <textarea id="plSp2" class="text-area" style="min-height:68px;" data-plan-field="sp2" placeholder="1. Bối cảnh -> 2. Diễn biến -> 3. Cao trào -> 4. Bài học...">${escHtml(pl.sp2 || '')}</textarea>
              <label class="field-label" for="plSp3">Nói Phần 3: Khung Trả lời trực tiếp, Lý do và Ví dụ</label>
              <textarea id="plSp3" class="text-area" style="min-height:64px;" data-plan-field="sp3" placeholder="Trả lời thẳng -> Giải thích lý do -> Ví dụ xã hội...">${escHtml(pl.sp3 || '')}</textarea>
            </div>
          </div>
        </details>

        <!-- Appendix C: Error Log Quick Access -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục C: Sổ Lỗi Error Log (${allM.length} mục)</span>
            <span class="helper-text">Xoay vòng trạng thái</span>
          </summary>
          <div class="deep-md-inner">
            ${renderErrorLogSectionInner(appData)}
          </div>
        </details>

        <!-- Appendix A: 90-Day Roadmap -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục A: Lộ trình 90 ngày (Band 4.5 lên 6.0+)</span>
            <span class="helper-text">3 chặng</span>
          </summary>
          <div class="deep-md-inner">
            <div class="clean-list">
              ${appData.roadmap90.map((r) => `
                <div class="clean-list-item" style="display:block;">
                  <div style="display:flex;justify-content:space-between;gap:8px;">
                    <span class="item-title">${escHtml(r.phase)}</span>
                    <span class="tag-crimson">${escHtml(r.weeks)}</span>
                  </div>
                  <p class="helper-text" style="margin-top:4px;"><strong>Trọng tâm:</strong> ${escHtml(r.focus)}</p>
                  <p class="helper-text"><strong>Đầu ra:</strong> ${escHtml(r.outcome)}</p>
                </div>
              `).join('')}
            </div>
            <div class="item-title" style="margin:10px 0 6px;">Nhịp học tuần mẫu cho người đi làm</div>
            <div class="clean-list">
              ${appData.weeklyPlan.map((w) => `
                <div class="clean-list-item">
                  <span class="tag-navy">${escHtml(w.day)}</span>
                  <span class="clean-list-main">${escHtml(w.task)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </details>

        <!-- Appendix B: Study Log -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục B: Nhật ký học Study Log (${logs.length} buổi)</span>
            <span class="helper-text">Mức tự làm 1-5</span>
          </summary>
          <div class="deep-md-inner">
            <form id="studyLogForm" class="plan-form-grid" style="margin-top:0;">
              <select id="slSkill" class="text-input">
                <option value="Writing">Writing Academic</option>
                <option value="Reading">Reading Academic</option>
                <option value="Listening">Listening</option>
                <option value="Speaking">Speaking &amp; Phát âm</option>
                <option value="Grammar">Ngữ pháp lõi</option>
              </select>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <input id="slMins" type="number" min="5" max="240" value="35" class="text-input" placeholder="Số phút">
                <select id="slLevel" class="text-input">
                  <option value="1">Mức 1: Chưa hiểu</option>
                  <option value="2">Mức 2: Cần gợi ý</option>
                  <option value="3" selected>Mức 3: Tự làm còn lỗi</option>
                  <option value="4">Mức 4: Độc lập ổn</option>
                  <option value="5">Mức 5: Vững đề mới</option>
                </select>
              </div>
              <input id="slActivity" type="text" class="text-input" placeholder="Bài đã học (VD: Bài 16 Dynamic Charts)" required>
              <input id="slNext" type="text" class="text-input" placeholder="Trọng tâm buổi tới...">
              <button type="submit" class="btn-primary full-width">Lưu buổi học</button>
            </form>
            ${logs.length ? `
              <div class="clean-list" style="margin-top:10px;">
                ${logs.slice(0, 12).map((lg, idx) => `
                  <div class="clean-list-item">
                    <div class="clean-list-main">
                      <div class="item-title">${escHtml(lg.date)} · ${escHtml(lg.skill)} (${lg.mins}p · Mức ${lg.level}/5)</div>
                      <p class="helper-text">${escHtml(lg.activity)}${lg.next ? ` -> Tiếp: ${escHtml(lg.next)}` : ''}</p>
                    </div>
                    <button type="button" class="icon-btn" data-del-studylog="${idx}" aria-label="Xóa dòng nhật ký">×</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </details>

        <!-- Appendix F Quick Jump -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục F: Ngân hàng Từ vựng 8 Chủ đề &amp; 7 Chức năng</span>
            <span class="helper-text">Mở</span>
          </summary>
          <div class="deep-md-inner">
            <p class="helper-text" style="margin-bottom:8px;">Toàn bộ 8 chủ đề cốt lõi và 7 nhóm cụm từ nối đã được tích hợp tương tác cùng thẻ Từ vựng 360°.</p>
            <button type="button" class="btn-secondary full-width" id="jumpToVocabBankFBtn">Mở Vocab Bank 8 Chủ đề &amp; 7 Chức năng -></button>
          </div>
        </details>

        <!-- Appendix G: Self-Assessment 1-5 -->
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>Phụ lục G: Bảng tự đánh giá năng lực (Thang 1 - 5)</span>
            <span class="helper-text">9 tiêu chí</span>
          </summary>
          <div class="deep-md-inner">
            ${appData.assessmentItems.map((it) => {
              const v = sa[it.id] || { start: '', mid: '', end: '' };
              const opts = (cur) => [''].concat(['1', '2', '3', '4', '5']).map((n) => `<option value="${n}" ${String(cur) === n ? 'selected' : ''}>${n ? `Mức ${n}` : '-'}</option>`).join('');
              return `
                <div class="sa-row">
                  <div class="item-title">${escHtml(it.name)}</div>
                  <p class="helper-text">${escHtml(it.desc)}</p>
                  <div class="sa-grid-3">
                    <div><span class="field-label">Đầu kỳ</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="start">${opts(v.start)}</select></div>
                    <div><span class="field-label">Giữa kỳ</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="mid">${opts(v.mid)}</select></div>
                    <div><span class="field-label">Cuối kỳ</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="end">${opts(v.end)}</select></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </details>
      </div>
    `;
  }

  function renderKnowledgeTab() {
    let body = '';
    if (ui.kSubTab === 'skills') body = renderKnowledgeSkillsSubtab();
    else if (ui.kSubTab === 'grammar') body = renderKnowledgeGrammarSubtab();
    else if (ui.kSubTab === 'vocab') body = renderKnowledgeVocabSubtab();
    else body = renderKnowledgeAppendixSubtab();

    appMain.innerHTML = `
      <h1 class="page-title">Kho Kiến thức 42 Học phần</h1>
      <p class="helper-text">Mỗi bài học tập trung 1 mục tiêu cốt lõi, ví dụ thực tế trước rồi mới rút quy tắc.</p>
      <div class="top-subtabs cols-4" role="tablist" aria-label="Phân mục kho kiến thức">
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'skills'}" class="subtab-btn ${ui.kSubTab === 'skills' ? 'active' : ''}" data-k-subtab="skills">4 Kỹ năng</button>
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'grammar'}" class="subtab-btn ${ui.kSubTab === 'grammar' ? 'active' : ''}" data-k-subtab="grammar">Ngữ pháp</button>
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'vocab'}" class="subtab-btn ${ui.kSubTab === 'vocab' ? 'active' : ''}" data-k-subtab="vocab">Từ &amp; Ôn lịch</button>
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'appendix'}" class="subtab-btn ${ui.kSubTab === 'appendix' ? 'active' : ''}" data-k-subtab="appendix">Phụ lục A-G</button>
      </div>
      ${body}
    `;
  }

  // =========================================================================
  // TAB 3: PHONG LUYEN & CHAM BAI TANG 3 (CAMBRIDGE 8-21, MINDSET 2, COLLINS)
  // =========================================================================
  const WRITING_PLAIN_TITLES = {
    'wt1-dynamic': 'Biểu đồ có mốc thời gian (Đường / Cột qua nhiều năm)',
    'wt1-static': 'Biểu đồ tĩnh (1 năm hoặc 2 năm rời nhau)',
    'wt1-process': 'Sơ đồ quy trình sản xuất và tự nhiên',
    'wt1-maps': 'Bản đồ thay đổi không gian khu vực',
    'wt1-mixed': 'Hai biểu đồ kết hợp',
    'wt1-future': 'Biểu đồ kết hợp quá khứ và dự báo tương lai',
    'wt1-table-pie': 'Bảng số liệu và nhiều biểu đồ tròn',
    'wt2-opinion': 'Bài luận nêu quan điểm (Đồng ý hay Không đồng ý)',
    'wt2-discussion': 'Bài luận thảo luận hai chiều và nêu ý kiến riêng',
    'wt2-outweigh': 'Bài luận so sánh ưu điểm và nhược điểm',
    'wt2-problem-solution': 'Bài luận nguyên nhân và giải pháp',
    'wt2-two-part': 'Bài luận trả lời hai câu hỏi trực tiếp',
    'wt2-paragraph-style': 'Viết đoạn văn chuẩn và văn phong trang trọng'
  };

  function renderPracticeWriting() {
    const writingLessons = LESSONS.filter((l) => l.category === 'wt1' || l.category === 'wt2');
    const lesson = LEGACY_BY_ID.get(ui.pWritingLessonId) || writingLessons[0];
    const wp = WRITING_PROMPTS[lesson.id];
    const variants = (wp && Array.isArray(wp.variants) && wp.variants.length) ? wp.variants : null;
    const varIdx = variants ? Math.min(variants.length - 1, Math.max(0, ui.pWritingVariantIdx || 0)) : 0;
    const activeVariant = variants ? variants[varIdx] : null;
    const activePrompt = activeVariant ? activeVariant.prompt : (wp ? wp.prompt : '');
    const activeSvgKey = (activeVariant && activeVariant.svgKey) || (wp && wp.svgKey) || '';
    const activeSvg = activeSvgKey && DECK42.SVGS && DECK42.SVGS[activeSvgKey] ? DECK42.SVGS[activeSvgKey] : '';
    const selfChecks = (wp && Array.isArray(wp.selfCheck)) ? wp.selfCheck : [];
    const linkedIds = (wp && Array.isArray(wp.linkedKnowledgeIds) && wp.linkedKnowledgeIds.length)
      ? wp.linkedKnowledgeIds
      : [lesson.id, lesson.category === 'wt1' ? 'g4' : 'g2'];
    const draft = store.drafts[lesson.id] || '';
    const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    const targetWc = lesson.category === 'wt1' ? 150 : 250;
    const res = ui.rubricResult && ui.rubricResult.lessonId === lesson.id ? ui.rubricResult : null;
    const comp = (RUBRIC && store.lastWritingBands.wt1 && store.lastWritingBands.wt2)
      ? RUBRIC.computeWritingComposite(store.lastWritingBands.wt1, store.lastWritingBands.wt2)
      : null;

    return `
      ${renderLinkedKnowledgeStrip(linkedIds)}
      <div class="flat-section" style="padding-top:4px;">
        <label for="writingLessonSelect" class="field-label">Chọn dạng bài Viết (Tầng 3 · Tự làm hoàn chỉnh)</label>
        <select id="writingLessonSelect" class="text-input">
          ${writingLessons.map((l) => `<option value="${escHtml(l.id)}" ${l.id === lesson.id ? 'selected' : ''}>${l.category === 'wt1' ? 'Viết Phần 1' : 'Viết Phần 2'}: ${escHtml(WRITING_PLAIN_TITLES[l.id] || cleanDash(l.title))}</option>`).join('')}
        </select>

        ${variants ? `
          <label for="writingVariantSelect" class="field-label" style="margin-top:8px;">Chọn đề mẫu chuẩn (Cambridge / Mindset)</label>
          <select id="writingVariantSelect" class="text-input">
            ${variants.map((v, i) => `<option value="${i}" ${i === varIdx ? 'selected' : ''}>${escHtml(v.label)}</option>`).join('')}
          </select>
        ` : ''}

        ${activeSvg ? `<div class="deck-svg-frame" style="margin-top:10px;">${activeSvg}</div>` : ''}
        ${activePrompt ? `<div class="prompt-strip"><strong>Đề bài:</strong> ${escHtml(activePrompt)}</div>` : ''}

        <label for="practiceDraftInput" class="field-label" style="margin-top:8px;">Bài viết của bạn (tự lưu nháp trên máy)</label>
        <textarea id="practiceDraftInput" class="text-area" placeholder="Viết bài tiếng Anh tại đây để chấm 4 mục rõ ràng bằng tiếng Việt đời thường...">${escHtml(draft)}</textarea>
        <p class="helper-text" id="draftWordCount" style="margin-top:6px;">${wc} / ${targetWc} từ mục tiêu</p>

        ${selfChecks.length ? `
          <div class="selfcheck-box">
            <div class="field-label" style="color:var(--navy);margin-bottom:4px;">Bảng tiêu chí tự kiểm tra (Tầng 3)</div>
            <div class="check-list">
              ${selfChecks.map((sc, idx) => {
                const ckKey = `w_${lesson.id}_${idx}`;
                return `<label class="check-row"><input type="checkbox" data-selfcheck-key="${escHtml(ckKey)}" ${ui.pSelfChecks[ckKey] ? 'checked' : ''}><span>${escHtml(sc)}</span></label>`;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="btn-row">
          <button type="button" class="btn-crimson" id="runRubricBtn" ${ui.rubricLoading ? 'disabled' : ''}>${ui.rubricLoading ? 'Đang chấm...' : 'Chấm 4 mục chi tiết'}</button>
          <button type="button" class="btn-secondary" id="runLtBtn" ${ui.ltLoading ? 'disabled' : ''}>${ui.ltLoading ? 'Đang quét...' : 'Soát lỗi ngữ pháp'}</button>
          ${wp ? `<button type="button" class="btn-outline" id="loadBuggyBtn">Mẫu có lỗi</button>` : ''}
        </div>

        ${res ? `
          <div class="rubric-banner">
            <div>
              <div class="item-title" style="color:#FFFFFF;">Nhận xét bài viết 4 mục</div>
              <p class="countdown-sub">${res.wcInfo.effectiveWords} từ tự viết · ${res.complexCount}/${res.sentencesCount} câu phức · Từ học thuật: ${res.academicPct}%</p>
              <p class="countdown-sub">Điểm tổng Viết: (Phần 1 + 2 x Phần 2) / 3${comp ? ` = ${comp.toFixed(1)}` : ''}</p>
            </div>
            <div class="rubric-band-box">${res.overallBand.toFixed(1)}</div>
          </div>

          <div class="kpi-4-bar" aria-label="4 mục chấm điểm bài viết">
            ${res.criteria.map((cr) => `
              <div class="kpi-cell ${cr.capped ? 'capped' : ''}">
                <span class="kpi-code">${escHtml(cr.code)}</span>
                <span class="kpi-band">${cr.band}</span>
                <span class="kpi-weight">${cr.capped ? 'Cần sửa trước' : '25%'}</span>
              </div>
            `).join('')}
          </div>

          ${res.hardCaps.length ? `
            <div class="cap-alert" role="alert">
              <div class="cap-alert-title">Điểm cần khắc phục ưu tiên</div>
              ${res.hardCaps.map((c) => {
                const dk = resolveDeck(c.knowId);
                return `
                  <div style="margin-top:6px;">
                    <p><strong>${escHtml(c.code)}:</strong> ${escHtml(c.reason)}</p>
                    ${dk ? `<button type="button" class="know-link-btn crimson" style="margin-top:6px;" data-open-deck="${escHtml(dk.id)}">Ôn lại Bài ${dk.num}: ${escHtml(dk.shortTitle)}</button>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          <div class="criteria-list">
            ${res.criteria.map((cr) => `
              <div class="criteria-item">
                <div class="criteria-top">
                  <span class="item-title">${escHtml(cr.name)}</span>
                  <span class="criteria-score ${cr.capped ? 'capped' : ''}">Mức ${cr.band}</span>
                </div>
                <p class="helper-text">Đoạn đối chiếu: "${escHtml(cr.evidence)}"</p>
                <p style="margin-top:4px;"><strong>Gợi ý sửa:</strong> ${escHtml(cr.nextAction)}</p>
                ${cr.sampleFix ? `<div class="sample-fix-box"><strong>Câu mẫu viết chuẩn đối chiếu:</strong> ${escHtml(cr.sampleFix)}</div>` : ''}
              </div>
            `).join('')}
          </div>

          ${res.detectedMistakes && res.detectedMistakes.length ? `
            <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
              <div class="item-title">Các lỗi đã ghi nhận (${res.detectedMistakes.length})</div>
              <p class="helper-text">Lưu vào Sổ Lỗi để nhắc ôn sau 1 ngày, 3 ngày và 7 ngày.</p>
              ${res.detectedMistakes.slice(0, 6).map((m, mIdx) => {
                const dk = resolveDeck(m.lessonId);
                return `
                  <div class="criteria-item">
                    <div class="item-title">${escHtml(m.category)}</div>
                    <p class="helper-text">${escHtml(m.rule)}</p>
                    <div class="btn-row">
                      <button type="button" class="btn-sm crimson" data-push-rubric-err="${mIdx}">Lưu Sổ Lỗi (1–3–7 ngày)</button>
                      ${dk ? `<button type="button" class="know-link-btn" data-open-deck="${escHtml(dk.id)}">Bài ${dk.num}</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          ${res.diffView && res.diffView.hasChanges ? `
            <div style="margin-top:12px;">
              <div class="kd-sec-head">
                <h3 class="item-title">Đối chiếu bản sửa (giữ nguyên ý gốc)</h3>
                <button type="button" class="btn-sm navy" id="applyRubricFixBtn">Áp dụng bản sửa</button>
              </div>
              <div class="diff-stack">
                <div class="diff-box"><div class="field-label">Bài gốc</div><div class="reading-serif">${res.diffView.origHtml}</div></div>
                <div class="diff-box"><div class="field-label">Bản đã sửa</div><div class="reading-serif">${res.diffView.corrHtml}</div></div>
              </div>
            </div>
          ` : ''}
        ` : ''}

        ${ui.ltResult ? `
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
            <div class="item-title">Kết quả soát ngữ pháp: ${ui.ltResult.ok ? `${ui.ltResult.matches.length} gợi ý` : 'Chế độ ngoại tuyến'}</div>
            ${ui.ltResult.ok && ui.ltResult.matches.length ? ui.ltResult.matches.slice(0, 6).map((m, idx) => {
              const mapped = RUBRIC && RUBRIC.mapLtCategoryToLesson ? RUBRIC.mapLtCategoryToLesson(m.category, m.message) : { category: 'Lỗi ngữ pháp câu', lessonId: 'g-articles' };
              const dk = resolveDeck(mapped.lessonId);
              return `
                <div class="criteria-item">
                  <div class="item-title">${escHtml(mapped.category)}: "${escHtml(m.bad || m.contextTarget)}"</div>
                  <p class="helper-text">${escHtml(m.message)}</p>
                  <div class="btn-row">
                    ${m.replacements.map((rep) => `<button type="button" class="btn-sm soft" data-lt-idx="${idx}" data-lt-rep="${escHtml(rep)}">Sửa: ${escHtml(rep)}</button>`).join('')}
                    <button type="button" class="btn-sm crimson" data-push-lt-err="${idx}">Lưu Sổ Lỗi</button>
                    ${dk ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(dk.id)}">Bài ${dk.num}</button>` : ''}
                  </div>
                </div>
              `;
            }).join('') : `<p class="helper-text" style="margin-top:4px;">${escHtml(ui.ltResult.error || 'Không phát hiện lỗi chính tả hay ngữ pháp.')}</p>`}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPracticeSpeaking() {
    const partKey = ui.speakLabPart || 'part1';
    const sp = SPEAKING_PROMPTS[`speak-${partKey}`] || SPEAKING_PROMPTS['speak-part1'];
    const sa = ui.speakAnalysis;
    const pronCnt = (ui.speakPronChecks.endings ? 1 : 0) + (ui.speakPronChecks.stress ? 1 : 0) + (ui.speakPronChecks.chunking ? 1 : 0);
    const pronBand = pronCnt === 3 ? '7.0' : pronCnt === 2 ? '6.5' : pronCnt === 1 ? '6.0' : '5.0';
    const speakLinked = SPEAKING_LINKED_DECKS[partKey] || SPEAKING_LINKED_DECKS.part1;
    const cueCards = (sp && Array.isArray(sp.cueCards) && sp.cueCards.length) ? sp.cueCards : null;
    const c2Idx = cueCards ? Math.min(cueCards.length - 1, Math.max(0, ui.speakPart2Idx || 0)) : 0;
    const activeCue = cueCards ? cueCards[c2Idx].text : (sp && sp.cueCard ? sp.cueCard : '');
    const selfChecks = (sp && Array.isArray(sp.selfCheck)) ? sp.selfCheck : [];

    return `
      ${renderLinkedKnowledgeStrip(speakLinked)}
      <div class="flat-section" style="padding-top:4px;">
        <h2 class="section-title">Phòng Luyện Nói (Phần 1 – Phần 2 – Phần 3)</h2>
        <p class="helper-text">Bấm giờ thực tế, ghi âm nghe lại tại chỗ và nhận xét 4 mục rõ ràng.</p>
        <div class="pron-notice">
          <strong>Nguyên tắc kiểm tra phát âm:</strong> Độ rõ phát âm chỉ tự kiểm tra trên bản ghi âm thực tế, không chấm qua chữ viết.
        </div>

        <div class="top-subtabs" style="margin-top:8px;">
          <button type="button" class="subtab-btn ${partKey === 'part1' ? 'active' : ''}" data-speak-part="part1">Phần 1</button>
          <button type="button" class="subtab-btn ${partKey === 'part2' ? 'active' : ''}" data-speak-part="part2">Phần 2 (4 thẻ)</button>
          <button type="button" class="subtab-btn ${partKey === 'part3' ? 'active' : ''}" data-speak-part="part3">Phần 3 (5 dạng)</button>
        </div>

        ${cueCards ? `
          <label for="speakPart2Select" class="field-label" style="margin-top:8px;">Chọn 1 trong 4 thẻ gợi ý trọng tâm</label>
          <select id="speakPart2Select" class="text-input">
            ${cueCards.map((cc, i) => `<option value="${i}" ${i === c2Idx ? 'selected' : ''}>${escHtml(cc.label)}</option>`).join('')}
          </select>
        ` : ''}

        ${activeCue ? `<div class="prompt-strip" style="white-space:pre-line;">${escHtml(activeCue)}</div>` : ''}
        ${sp && sp.prompts ? `<div class="prompt-strip">${sp.prompts.map((p) => `<p style="margin-bottom:4px;">• ${escHtml(p)}</p>`).join('')}</div>` : ''}

        ${selfChecks.length ? `
          <div class="selfcheck-box">
            <div class="field-label" style="color:var(--navy);margin-bottom:4px;">Bảng tiêu chí tự kiểm tra khi nói (Tầng 3)</div>
            <div class="check-list">
              ${selfChecks.map((sc, idx) => {
                const ckKey = `s_${partKey}_${idx}`;
                return `<label class="check-row"><input type="checkbox" data-selfcheck-key="${escHtml(ckKey)}" ${ui.pSelfChecks[ckKey] ? 'checked' : ''}><span>${escHtml(sc)}</span></label>`;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="timer-box" id="examTimerVal">${ui.examTimerSec > 0 ? `${escHtml(ui.examTimerLabel)}: ${formatSec(ui.examTimerSec)}` : (partKey === 'part2' ? '01:00 / 02:00' : formatSec(sp ? sp.speakSec : 30))}</div>
        <div class="btn-row">
          ${partKey === 'part2' ? `<button type="button" class="btn-sm soft" data-start-timer="60" data-timer-label="Nháp 60s">Nháp 60s</button>` : ''}
          <button type="button" class="btn-sm navy" data-start-timer="${sp ? sp.speakSec : 30}" data-timer-label="Đang nói">Bấm giờ nói</button>
          ${ui.examTimerId ? `<button type="button" class="btn-sm outline" id="stopTimerBtn">Dừng</button>` : ''}
        </div>
      </div>

      <div class="flat-section">
        <div class="kd-sec-head">
          <h3 class="section-title">Ghi âm &amp; Nhận xét 4 mục</h3>
          <span class="helper-text">${ui.speechRecSupported ? 'Tự nhận giọng' : 'Nhập tay'}</span>
        </div>
        <p class="helper-text" id="recStatusText" style="margin-bottom:8px;">${ui.isRecording ? `Đang thu âm: ${formatSec(ui.recSeconds)}` : (ui.recUrl ? `Đã thu (${formatSec(ui.speakDurationSec)}), bấm phát lại bên dưới để tự nghe âm cuối.` : 'Bấm Ghi âm để thu giọng nói và tự chuyển thành văn bản.')}</p>
        <div class="btn-row" style="margin-top:0;">
          ${!ui.isRecording
            ? `<button type="button" class="btn-crimson" id="startRecBtn">Ghi âm giọng nói</button>`
            : `<button type="button" class="btn-primary" id="stopRecBtn">Dừng &amp; Phân tích</button>`}
          <button type="button" class="btn-outline" id="analyzeSpeakBtn">Nhận xét bài nói</button>
        </div>
        ${ui.recUrl ? `<div id="speakWaveBox" class="wave-box"></div><audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}

        <label for="speakTranscriptInput" class="field-label" style="margin-top:10px;">Nội dung bài nói của bạn</label>
        <textarea id="speakTranscriptInput" class="text-area" style="min-height:84px;" placeholder="Lời bạn nói hiện tự động tại đây hoặc dán bài nói để xem nhịp nói và nhận xét 4 mục...">${escHtml(ui.speakTranscript + (ui.speakInterim ? ' ' + ui.speakInterim : ''))}</textarea>

        ${sa ? `
          <div class="metrics-4">
            <div class="metric-cell"><span class="metric-val">${sa.wpm}</span><span class="helper-text">Từ / phút</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.fillersCount + sa.repeatsCount}</span><span class="helper-text">Ngập ngừng</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.b2c1Pct}%</span><span class="helper-text">Từ học thuật</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.complexCount}</span><span class="helper-text">Câu phức</span></div>
          </div>
          <div class="criteria-list">
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">1. Độ trôi chảy và mạch ý</span><span class="criteria-score">Mức ${sa.scores.fc}</span></div><p class="helper-text">${escHtml(sa.notes.fc)}</p></div>
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">2. Từ vựng và cách diễn đạt</span><span class="criteria-score">Mức ${sa.scores.lr}</span></div><p class="helper-text">${escHtml(sa.notes.lr)}</p></div>
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">3. Ngữ pháp và độ chính xác</span><span class="criteria-score">Mức ${sa.scores.gra}</span></div><p class="helper-text">${escHtml(sa.notes.gra)}</p></div>
            <div class="criteria-item">
              <div class="criteria-top"><span class="item-title">4. Phát âm rõ ràng (Nghe lại bản ghi)</span><span class="criteria-score">Tự soát ${pronBand}</span></div>
              <p class="helper-text">${escHtml(sa.notes.p)}</p>
              <div class="check-list">
                <label class="check-row"><input type="checkbox" data-pron-chk="endings" ${ui.speakPronChecks.endings ? 'checked' : ''}><span>Bật rõ âm cuối -s, -ed, -t, -k</span></label>
                <label class="check-row"><input type="checkbox" data-pron-chk="stress" ${ui.speakPronChecks.stress ? 'checked' : ''}><span>Đặt đúng trọng âm từ 2–3 âm tiết</span></label>
                <label class="check-row"><input type="checkbox" data-pron-chk="chunking" ${ui.speakPronChecks.chunking ? 'checked' : ''}><span>Ngắt nghỉ theo từng cụm nghĩa tự nhiên</span></label>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPracticeMicroTest() {
    const sets = DICTATION_SETS || [];
    const currDic = sets[ui.dicIdx % (sets.length || 1)];
    const readTests = MICRO_TESTS.reading || [];
    const listTests = MICRO_TESTS.listening || [];
    return `
      <div class="flat-section" style="padding-top:4px;">
        <h2 class="section-title">Đề mẫu Đọc &amp; Nghe (Cambridge 11–19 &amp; Tài liệu gốc)</h2>
        <p class="helper-text">Đồng hồ bấm giờ 10 phút, đánh dấu câu dẫn chứng, nộp bài tự soi đáp án và lưu câu sai vào Sổ Lỗi.</p>
        <div class="clean-list" style="margin-top:8px;">
          ${readTests.map((mt, idx) => `
            <div class="clean-list-item">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(mt.title)}</div>
                <p class="helper-text">Kỹ năng Đọc · ${(mt.questions || []).length} câu · 10 phút</p>
              </div>
              <button type="button" class="btn-sm crimson" data-start-mt="reading" data-mt-idx="${idx}">Làm bài</button>
            </div>
          `).join('')}
          ${listTests.map((mt, idx) => `
            <div class="clean-list-item">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(mt.title)}</div>
                <p class="helper-text">Kỹ năng Nghe có âm thanh · ${(mt.questions || []).length} câu · 10 phút</p>
              </div>
              <button type="button" class="btn-sm navy" data-start-mt="listening" data-mt-idx="${idx}">Nghe thi</button>
            </div>
          `).join('')}
        </div>
      </div>

      ${currDic ? `
        <div class="flat-section">
          ${renderLinkedKnowledgeStrip(currDic.linkedKnowledgeIds || ['l-form'])}
          <div class="kd-sec-head">
            <div>
              <h3 class="section-title">Nghe chép chính tả từng câu (${ui.dicIdx + 1}/${sets.length})</h3>
              <p class="helper-text">${escHtml(currDic.part)}: ${escHtml(currDic.hint)}</p>
            </div>
            <button type="button" class="btn-sm soft" id="nextDicBtn">Câu tiếp</button>
          </div>
          <div class="btn-row" style="margin-top:4px;margin-bottom:8px;">
            <button type="button" class="btn-sm navy" id="playDicBtn">Nghe (${ui.dicRate}x)</button>
            ${[0.75, 0.85, 1.0, 1.25].map((r) => `<button type="button" class="btn-sm outline ${ui.dicRate === r ? 'active' : ''}" data-dic-rate="${r}">${r}x</button>`).join('')}
          </div>
          <textarea id="dictationInput" class="text-area" style="min-height:80px;" placeholder="Gõ lại chính xác từng từ và âm cuối -s/-ed nghe được...">${escHtml(ui.dicInput)}</textarea>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="checkDicBtn">Soát chính tả</button>
            <button type="button" class="btn-outline" id="revealDicBtn">Xem câu gốc</button>
          </div>
          ${ui.dicResult ? `
            <div class="diff-box" style="margin-top:10px;">
              <div class="item-title">Độ khớp: ${ui.dicResult.pct}% (${ui.dicResult.matchedWords}/${ui.dicResult.totalWords} từ)</div>
              <div class="reading-serif" style="margin-top:6px;">${ui.dicResult.html}</div>
              ${ui.dicResult.endingAlerts.length ? `<p class="helper-text text-crimson" style="margin-top:6px;">Sót âm cuối (-s/-ed): ${escHtml(ui.dicResult.endingAlerts.join(', '))}</p>` : ''}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div class="flat-section">
        <div class="kd-sec-head">
          <div>
            <h3 class="section-title">Trình mở file nghe &amp; Lặp đoạn A–B</h3>
            <p class="helper-text">Mở file nghe từ điện thoại kèm tua lùi -3 giây / -5 giây để luyện nghe sâu.</p>
          </div>
          <label class="btn-sm soft" for="mp3FileInput" style="cursor:pointer;">Mở file nghe</label>
        </div>
        <input id="mp3FileInput" type="file" accept="audio/*" class="sr-only">
        ${ui.mp3Url ? `
          <p class="helper-text" style="margin-bottom:6px;">Tệp đang mở: ${escHtml(ui.mp3Name)}</p>
          <div id="mp3WaveBox" class="wave-box"></div>
          <audio id="localAudioEl" class="audio-native" controls src="${ui.mp3Url}"></audio>
          <div class="btn-row">
            <button type="button" class="btn-sm navy" id="wsPlayToggleBtn">Phát / Dừng</button>
            <button type="button" class="btn-sm outline" id="seekBack3">-3s</button>
            <button type="button" class="btn-sm outline" id="seekBack5">-5s</button>
            <button type="button" class="btn-sm outline" id="wsSetABtn">Điểm A</button>
            <button type="button" class="btn-sm outline" id="wsSetBBtn">Điểm B</button>
            ${ui.wsLoopA !== null ? `<button type="button" class="btn-sm crimson" id="wsClearLoopBtn">Tắt lặp</button>` : ''}
          </div>
        ` : ''}
      </div>

      <div class="flat-section">
        <h3 class="section-title">Nguồn đề thi thật miễn phí</h3>
        <p class="helper-text">Đề chuẩn từ British Council, IDP, DOL, STUDY4 và bài nghe video trên lớp.</p>
        <div class="clean-list" style="margin-top:8px;">
          ${OFFICIAL_PRACTICE_LINKS.map((lk) => `
            <a class="clean-list-item" href="${escHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(lk.title)}</div>
                <p class="helper-text">${escHtml(lk.badge)}</p>
              </div>
              <span class="helper-text">Mở</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderPracticeScannerAndIdeas() {
    if (LIVE_API && !LIVE_API.getCacheStats().oxfordLoaded) {
      LIVE_API.loadOxfordCEFR().catch(() => {});
    }
    const ideaTopic = IDEA_TOPICS.find((t) => t.id === ui.activeIdeaTopic) || IDEA_TOPICS[0];

    return `
      <div class="flat-section" style="padding-top:4px;">
        <div class="kd-sec-head">
          <div>
            <h2 class="section-title">Quét từ học thuật &amp; Tách trục chính câu</h2>
            <p class="helper-text">Dán đoạn tiếng Anh bất kỳ để tự gạch chân đỏ các từ học thuật quan trọng.</p>
          </div>
          <button type="button" class="btn-sm soft" id="loadWikiBtn" ${ui.scannerReadingLoading ? 'disabled' : ''}>${ui.scannerReadingLoading ? 'Đang tải...' : 'Đoạn mẫu'}</button>
        </div>
        <textarea id="scannerInput" class="text-area" placeholder="Dán đoạn Đọc hoặc Viết tiếng Anh vào đây...">${escHtml(ui.scannerInput)}</textarea>
        <div class="btn-row">
          <button type="button" class="btn-primary" id="runScanBtn">Quét từ khó</button>
          <button type="button" class="btn-outline" id="toggleLinearBtn">${ui.linearMode ? 'Tắt tách trục câu' : 'Làm nổi trục chính câu'}</button>
        </div>
        ${ui.scannerResultHtml ? `
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
            <p class="helper-text" style="margin-bottom:6px;">Khoanh vùng ${ui.scannerFoundCount} từ học thuật. Chạm từ gạch đỏ để học 3 bước.</p>
            <div class="reading-serif">${ui.linearMode ? applyLinearthinking(ui.scannerInput).replace(/\n/g, '<br>') : ui.scannerResultHtml}</div>
          </div>
        ` : ''}
      </div>

      <div class="flat-section">
        <h3 class="section-title">Gợi ý Ý tưởng 6 Lăng kính (15 chủ đề)</h3>
        <p class="helper-text">Bật luận điểm thực tế cho bài Viết Phần 2 và Nói Phần 3.</p>
        <select id="ideaTopicSelect" class="text-input" style="margin:8px 0 10px;">
          ${IDEA_TOPICS.map((t) => `<option value="${escHtml(t.id)}" ${t.id === ideaTopic.id ? 'selected' : ''}>${escHtml(t.vi)} (${escHtml(t.title)})</option>`).join('')}
        </select>
        <div class="clean-list">
          ${LENS_META.map((ln) => `
            <div class="clean-list-item">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(ln.short)}: ${escHtml(ln.label)}</div>
                <p class="helper-text">${escHtml(ideaTopic.lenses[ln.key])}</p>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="kd-sec-head" style="margin-top:12px;">
          <span class="item-title">Cụm từ ghép tự nhiên theo chủ đề</span>
          <button type="button" class="btn-sm soft" id="boostIdeaCollocBtn" data-topic-id="${escHtml(ideaTopic.id)}" ${ui.ideaCollocLoading ? 'disabled' : ''}>${ui.ideaCollocLoading ? 'Đang tải...' : 'Gợi ý thêm'}</button>
        </div>
        <div class="btn-row">
          ${ideaTopic.collocations.map((c) => `<button type="button" class="btn-sm outline" data-quick-speak="${escHtml(c.en)}">${escHtml(c.en)}</button>`).join('')}
          ${(ui.ideaLiveCollocs[ideaTopic.id] || []).map((p) => `<button type="button" class="btn-sm soft" data-lookup-word="${escHtml(p)}">${escHtml(p)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function renderPracticeTab() {
    let body = '';
    if (ui.pSubTab === 'writing') body = renderPracticeWriting();
    else if (ui.pSubTab === 'speaking') body = renderPracticeSpeaking();
    else if (ui.pSubTab === 'microtest') body = renderPracticeMicroTest();
    else body = renderPracticeScannerAndIdeas();

    appMain.innerHTML = `
      <h1 class="page-title">Phòng Luyện Tầng 3 &amp; Chấm bài</h1>
      <p class="helper-text">Đề mẫu Cambridge 8–21, Collins, Mindset 1–2 kèm bảng tự kiểm tra và chấm 4 mục.</p>
      <div class="top-subtabs cols-4" role="tablist" aria-label="Chế độ luyện tập">
        <button type="button" class="subtab-btn ${ui.pSubTab === 'writing' ? 'active' : ''}" data-p-subtab="writing">Viết</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'speaking' ? 'active' : ''}" data-p-subtab="speaking">Nói</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'microtest' ? 'active' : ''}" data-p-subtab="microtest">Đọc &amp; Nghe</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'scanner' ? 'active' : ''}" data-p-subtab="scanner">Quét &amp; Ý</button>
      </div>
      ${body}
      ${renderMicroTestModal()}
    `;

    requestAnimationFrame(() => {
      if (ui.mp3Url && document.getElementById('mp3WaveBox')) mountWaveSurfer('mp3WaveBox', ui.mp3Url);
      else if (ui.recUrl && document.getElementById('speakWaveBox')) mountWaveSurfer('speakWaveBox', ui.recUrl);
    });
  }

  // =========================================================================
  // TAB 4: TIEN DO & SO LOI (ERROR LOG: Chưa sửa -> Đang sửa -> Đã vá)
  // =========================================================================
  let radarChartInstance = null;

  function getMistakeStatus(m) {
    const key = String(m.id || m.original || '');
    return normalizeMistakeStatusLabel((store.mistakeStatus && store.mistakeStatus[key]) || m.status);
  }

  function inferErrorCode(m) {
    if (m.code) return m.code;
    const cat = String(m.category || '').toLowerCase();
    const sk = String(m.skill || 'writing').toLowerCase();
    if (sk === 'reading') {
      if (cat.includes('từ') || cat.includes('paraphrase')) return 'R-V';
      if (cat.includes('đoạn') || cat.includes('heading')) return 'R-L';
      return 'R-R';
    }
    if (sk === 'listening') {
      if (cat.includes('âm cuối') || cat.includes('-s')) return 'WF';
      if (cat.includes('sửa') || cat.includes('đồng ý')) return 'AT';
      return 'SR';
    }
    if (sk === 'speaking') return 'S-P1';
    if (cat.includes('overview') || cat.includes('số liệu') || cat.includes('vế')) return 'W-TA';
    if (cat.includes('mạo từ')) return 'W-AR';
    if (cat.includes('sva') || cat.includes('chủ')) return 'W-SV';
    if (cat.includes('phức') || cat.includes('although') || cat.includes('quan hệ')) return 'W-SB';
    if (cat.includes('hedging') || cat.includes('vơ đũa')) return 'W-HD';
    if (cat.includes('thì')) return 'W-T';
    return 'W-WF';
  }

  function computeAnalytics42() {
    const mistakesBySkill = { writing: 0, reading: 0, listening: 0, speaking: 0 };
    (ui.mistakes || []).forEach((m) => {
      if (getMistakeStatus(m) === 'Đã vá') return;
      const sk = (m.skill || 'writing').toLowerCase();
      if (mistakesBySkill[sk] !== undefined) mistakesBySkill[sk] += (m.count || 1);
    });

    const estSkill = (skillId) => {
      const skObj = SKILL_TREE_42.find((s) => s.id === skillId);
      const prog = skObj ? getSkillTreeProgress(skObj) : { pct: 0 };
      const gramPct = getGrammar15Progress().pct;
      const blendedPct = prog.pct * 0.75 + gramPct * 0.25;
      const pen = Math.min(0.8, (mistakesBySkill[skillId] || 0) * 0.1);
      return Math.max(4.5, Math.min(8.0, Math.round((4.5 + (blendedPct / 100) * 2.5 - pen) * 2) / 2));
    };

    return {
      radarBands: {
        Reading: estSkill('reading'),
        Writing: estSkill('writing'),
        Speaking: estSkill('speaking'),
        Listening: estSkill('listening')
      }
    };
  }

  function mountRadarChart(radarBands) {
    const canvas = document.getElementById('skillRadarCanvas');
    if (!canvas || typeof window.Chart === 'undefined') return;
    if (radarChartInstance) { try { radarChartInstance.destroy(); } catch (_) {} radarChartInstance = null; }
    const targetNum = parseFloat(store.targetBand) || 6.5;
    radarChartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'radar',
      data: {
        labels: ['Reading', 'Writing', 'Speaking', 'Listening'],
        datasets: [
          {
            label: 'Ước tính hiện tại',
            data: [radarBands.Reading, radarBands.Writing, radarBands.Speaking, radarBands.Listening],
            fill: true,
            backgroundColor: 'rgba(30, 58, 95, 0.14)',
            borderColor: '#1E3A5F',
            pointBackgroundColor: '#1E3A5F',
            borderWidth: 2
          },
          {
            label: `Mục tiêu ${targetNum}`,
            data: [targetNum, targetNum, targetNum, targetNum],
            fill: false,
            borderColor: '#C83E37',
            borderDash: [4, 4],
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#64748B', font: { size: 12, family: '-apple-system, BlinkMacSystemFont, sans-serif' } } } },
        scales: {
          r: {
            min: 4,
            max: 8,
            ticks: { stepSize: 1, display: false },
            grid: { color: '#E2E8F0' },
            angleLines: { color: '#E2E8F0' },
            pointLabels: { color: '#1E3A5F', font: { size: 12, weight: '700', family: '-apple-system, BlinkMacSystemFont, sans-serif' } }
          }
        }
      }
    });
  }

  function renderErrorLogSectionInner(appData) {
    const allM = ui.mistakes || [];
    const filteredM = ui.mistakeFilter === 'all'
      ? allM
      : allM.filter((m) => getMistakeStatus(m) === ui.mistakeFilter);
    const fixedCnt = allM.filter((m) => getMistakeStatus(m) === 'Đã vá').length;

    return `
      <p class="helper-text" style="margin-bottom:8px;">
        Mọi câu làm sai tự động lưu vào đây và nhắc ôn theo lịch <strong>1 ngày – 3 ngày – 7 ngày</strong> (${fixedCnt}/${allM.length} đã vững).
      </p>

      <div class="accordion-stack" style="margin-bottom:10px;">
        <details class="deep-md-details">
          <summary class="deep-md-summary">
            <span>+ Ghi thêm lỗi cần ôn (lịch 1–3–7 ngày)</span>
            <span class="helper-text">Mở</span>
          </summary>
          <div class="deep-md-inner">
            <form id="addManualErrorForm" class="plan-form-grid" style="margin-top:0;">
              <label for="errCodeSel" class="field-label">Chọn nhóm lỗi 4 kỹ năng</label>
              <select id="errCodeSel" class="text-input">
                ${(appData.errorCodes || []).map((ec) => `<option value="${escHtml(ec.code)}">${escHtml(ec.skill.toUpperCase())}: ${escHtml(ec.label)}</option>`).join('')}
              </select>
              <input id="errOrigInput" type="text" class="text-input" placeholder="Chỗ sai hoặc nhầm lẫn..." required>
              <input id="errFixInput" type="text" class="text-input" placeholder="Cách viết / cách làm đúng..." required>
              <button type="submit" class="btn-crimson full-width">Lưu vào Sổ Lỗi</button>
            </form>
          </div>
        </details>
      </div>

      <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
        ${['all', 'Chưa sửa', 'Đang sửa', 'Đã vá'].map((st) => `
          <button type="button" class="btn-sm outline ${ui.mistakeFilter === st ? 'active' : ''}" data-mistake-filter="${st}">${st === 'all' ? 'Tất cả' : st}</button>
        `).join('')}
      </div>

      ${!filteredM.length ? `
        <div class="empty-box">
          <div class="item-title">Không có lỗi nào ở mục này</div>
          <p class="helper-text">Khi bạn chọn nhầm ở bài tập Tầng 1, Tầng 2 hoặc chấm bài Tầng 3, câu sai sẽ tự lưu kèm lịch ôn 1 – 3 – 7 ngày tại đây.</p>
        </div>
      ` : `
        <div class="clean-list">
          ${filteredM.slice(0, 30).map((m) => {
            const dk = resolveDeck(m.lessonId);
            const st = getMistakeStatus(m);
            const sch = getMistakeSchedule(m);
            const schLabel = formatMistakeScheduleLabel(m);
            const stCls = st === 'Đã vá' ? 'st-retested' : st === 'Đang sửa' ? 'st-practising' : 'st-new';
            const key = String(m.id || m.original || '');
            const nextDays = sch.stage === 0 ? 'mốc 3 ngày' : sch.stage === 1 ? 'mốc 7 ngày' : 'Đã vững';
            return `
              <div class="clean-list-item">
                <div class="clean-list-main">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                    <span class="tag-navy">${escHtml(schLabel)}</span>
                    <span class="item-title">${escHtml(m.category)}</span>
                  </div>
                  <p class="helper-text">Chưa chuẩn: ${escHtml(m.original || '')} · Sửa đúng: ${escHtml(m.fix || '')}</p>
                  ${m.rule ? `<p class="helper-text">${escHtml(m.rule)}</p>` : ''}
                  <div class="btn-row" style="margin-top:6px;">
                    <button type="button" class="status-cycle-btn ${stCls}" data-cycle-status="${escHtml(key)}">${escHtml(st)}</button>
                    ${st !== 'Đã vá' ? `<button type="button" class="btn-sm navy" data-advance-review="${escHtml(key)}">Đã ôn đúng (${escHtml(nextDays)})</button>` : ''}
                    ${dk ? `<button type="button" class="btn-sm soft" data-open-deck="${escHtml(dk.id)}">Ôn Bài ${dk.num}</button>` : ''}
                  </div>
                </div>
                <button type="button" class="icon-btn" data-del-mistake="${m.id}" aria-label="Xóa lỗi này">×</button>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;
  }

  function renderProgressTab() {
    const an = computeAnalytics42();
    const stats = LIVE_API ? LIVE_API.getCacheStats() : { count: 0, max: 300 };
    const appData = (CURR42 && CURR42.APPENDIX) || { roadmap90: [], weeklyPlan: [], errorCodes: [], assessmentItems: [] };
    const totalDone42 = (DECK42.DECKS || []).filter(isDeckDone).length;
    const gramProg = getGrammar15Progress();

    let bodyHtml = '';
    if (ui.progSubTab === 'overview') {
      bodyHtml = `
        <div class="flat-section" style="padding-top:0;">
          <h2 class="section-title">Năng lực 4 kỹ năng &amp; Tiến độ 42 bài</h2>
          <p class="helper-text">Đã hoàn thành ${totalDone42}/42 học phần (Ngữ pháp lõi: ${gramProg.done}/${gramProg.total}).</p>
          <div class="band-4-strip">
            <div class="band-4-cell"><span class="helper-text">Reading</span><span class="band-4-val">${an.radarBands.Reading.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Writing</span><span class="band-4-val">${an.radarBands.Writing.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Speaking</span><span class="band-4-val">${an.radarBands.Speaking.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Listening</span><span class="band-4-val">${an.radarBands.Listening.toFixed(1)}</span></div>
          </div>
          <div class="radar-box"><canvas id="skillRadarCanvas" aria-label="Biểu đồ 4 kỹ năng"></canvas></div>
        </div>

        <div class="flat-section">
          <h2 class="section-title">Sổ Lỗi Cá Nhân (Error Log)</h2>
          ${renderErrorLogSectionInner(appData)}
        </div>
      `;
    } else if (ui.progSubTab === 'errors') {
      bodyHtml = `
        <div class="flat-section" style="padding-top:0;">
          <h2 class="section-title">Quản lý Sổ Lỗi chuyên sâu</h2>
          ${renderErrorLogSectionInner(appData)}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="flat-section" style="padding-top:0;">
          <h2 class="section-title">Xuất tài liệu &amp; Sao lưu dữ liệu</h2>
          <p class="helper-text">Xuất Sổ Lỗi ra PDF, xuất sổ từ sang Anki hoặc sao lưu toàn bộ tiến độ.</p>
          <div class="btn-row">
            <button type="button" class="btn-crimson" id="exportPdfBtn">Xuất Sổ Lỗi PDF</button>
            <button type="button" class="btn-primary" id="exportAnkiCsvBtn">Xuất Anki (.csv)</button>
            <button type="button" class="btn-outline" id="exportBackupBtn">Sao lưu (.json)</button>
            <label class="btn-outline" for="importBackupInput" style="cursor:pointer;">Khôi phục</label>
            <input id="importBackupInput" type="file" accept=".json,application/json" class="sr-only">
          </div>
          <div class="kd-sec-head" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);">
            <span class="helper-text">Bộ nhớ đệm từ điển offline: ${stats.count}/${stats.max} mục</span>
            <button type="button" class="btn-sm outline" id="clearApiCacheBtn">Xóa đệm</button>
          </div>
        </div>

        <div class="flat-section">
          <h3 class="section-title">Phụ lục A - G (Lộ trình, Nháp 60s, Tự đánh giá)</h3>
          <p class="helper-text">Mở nhanh trọn bộ công cụ học tập Phụ lục A đến Phụ lục G.</p>
          <div class="btn-row">
            <button type="button" class="btn-secondary full-width" id="openAppendixFromProgBtn">Mở Phụ lục A - G -></button>
          </div>
        </div>
      `;
    }

    appMain.innerHTML = `
      <h1 class="page-title">Tiến độ &amp; Sổ Lỗi</h1>
      <p class="helper-text">Theo dõi thực chất tiến độ 42 bài học và những lỗ hổng cần vá.</p>
      <div class="top-subtabs" role="tablist" aria-label="Phân mục tiến độ">
        <button type="button" class="subtab-btn ${ui.progSubTab === 'overview' ? 'active' : ''}" data-prog-subtab="overview">Tổng quan</button>
        <button type="button" class="subtab-btn ${ui.progSubTab === 'errors' ? 'active' : ''}" data-prog-subtab="errors">Sổ Lỗi (${ui.mistakes.length})</button>
        <button type="button" class="subtab-btn ${ui.progSubTab === 'backup' ? 'active' : ''}" data-prog-subtab="backup">Xuất &amp; Sao lưu</button>
      </div>
      ${bodyHtml}
    `;

    if (ui.progSubTab === 'overview') {
      requestAnimationFrame(() => mountRadarChart(an.radarBands));
    }
  }

  // =========================================================================
  // 11. MICRO-TEST MODAL, WAVESURFER, DICTATION, RECORDER & EXPORTERS
  // =========================================================================
  let wsInstance = null;

  function mountWaveSurfer(containerId, audioUrl) {
    const el = document.getElementById(containerId);
    if (!el || !audioUrl || typeof window.WaveSurfer === 'undefined') return;
    if (wsInstance) { try { wsInstance.destroy(); } catch (_) {} wsInstance = null; }
    try {
      wsInstance = window.WaveSurfer.create({
        container: el, waveColor: '#CBD5E1', progressColor: '#1E3A5F',
        cursorColor: '#C83E37', barWidth: 2, barGap: 2, barRadius: 2, height: 50, url: audioUrl
      });
      wsInstance.on('audioprocess', (sec) => {
        if (ui.wsLoopA !== null && ui.wsLoopB !== null && ui.wsLoopB > ui.wsLoopA && sec >= ui.wsLoopB) {
          wsInstance.setTime(ui.wsLoopA);
        }
      });
    } catch (_) {}
  }

  function computeDictationDiff(expectedRaw, typedRaw) {
    const norm = (s) => String(s || '').replace(/[.,!?;:"“”‘’]/g, '').replace(/\s+/g, ' ').trim();
    const expected = norm(expectedRaw);
    const typed = norm(typedRaw);
    const expWords = expected ? expected.split(' ') : [];
    const parts = (window.Diff && typeof window.Diff.diffWords === 'function')
      ? window.Diff.diffWords(expected, typed, { ignoreCase: true })
      : [{ value: typed }];

    let matchedWords = 0;
    const missedWords = [];
    const extraWords = [];
    const html = parts.map((p) => {
      const txt = escHtml(p.value);
      const toks = p.value.trim() ? p.value.trim().split(/\s+/) : [];
      if (p.removed) { toks.forEach((w) => missedWords.push(w)); return `<span class="diff-miss">${txt}</span>`; }
      if (p.added) { toks.forEach((w) => extraWords.push(w)); return `<span class="diff-wrong">${txt}</span>`; }
      matchedWords += toks.length;
      return `<span class="diff-ok">${txt}</span>`;
    }).join('');

    const endingAlerts = [];
    missedWords.forEach((mw) => {
      const lowM = mw.toLowerCase();
      if (/(s|es|ed|d)$/.test(lowM)) {
        const stem = lowM.replace(/(es|ed|s|d)$/, '');
        if (stem.length >= 3 && extraWords.some((ew) => ew.toLowerCase().startsWith(stem))) endingAlerts.push(mw);
      }
    });
    const pct = expWords.length ? Math.min(100, Math.round((matchedWords / expWords.length) * 100)) : 0;
    return { html, pct, matchedWords, totalWords: expWords.length, endingAlerts: Array.from(new Set(endingAlerts)) };
  }

  function stopMtTimer() { if (ui.mtTimerId) { clearInterval(ui.mtTimerId); ui.mtTimerId = null; } }

  function startMicroTest(skill, idx) {
    const pool = MICRO_TESTS[skill] || MICRO_TESTS.reading || [];
    if (!pool.length) return;
    const pickIdx = Math.max(0, Math.min(pool.length - 1, Number(idx) || 0));
    stopSpeech();
    stopMtTimer();
    ui.mtIdx = pickIdx;
    ui.mtActive = pool[pickIdx];
    ui.mtPane = 'passage';
    ui.mtSec = pool[pickIdx].durationSec || 600;
    ui.mtAnswers = {};
    ui.mtSubmitted = false;
    ui.mtFocusEvIdx = null;
    ui.mtHighlightMode = false;
    ui.mtHighlightedSents = {};
    ui.mtShowTranscript = skill === 'reading';
    render();
    ui.mtTimerId = setInterval(() => {
      ui.mtSec -= 1;
      const el = document.getElementById('mtTimerVal');
      if (el) el.textContent = formatSec(Math.max(0, ui.mtSec));
      if (ui.mtSec <= 0) { stopMtTimer(); submitMicroTest(); }
    }, 1000);
  }

  async function submitMicroTest() {
    if (!ui.mtActive || ui.mtSubmitted) return;
    stopMtTimer();
    ui.mtSubmitted = true;
    ui.mtShowTranscript = true;
    const qs = ui.mtActive.questions || [];
    let score = 0;
    for (let i = 0; i < qs.length; i += 1) {
      const q = qs[i];
      if (ui.mtAnswers[q.id] === q.correct) score += 1;
      else {
        const primaryKnow = (q.linkedKnowledgeIds && q.linkedKnowledgeIds[0]) || (ui.mtActive.skill === 'reading' ? 'r-tfng' : 'l-part3');
        await pushManualMistake({
          code: ui.mtActive.skill === 'reading' ? 'R-R' : 'AT',
          skill: ui.mtActive.skill,
          category: q.trapType,
          lessonId: primaryKnow,
          original: `${q.prompt.slice(0, 60)} (${ui.mtAnswers[q.id] || 'Bỏ trống'})`,
          fix: q.correct,
          rule: q.why
        }, true);
      }
    }
    await refreshDbState(false);
    render();
    showToast(`Kết quả làm bài: ${score}/${qs.length} câu đúng`);
  }

  function renderMicroTestModal() {
    if (!ui.mtActive) return '';
    const mt = ui.mtActive;
    const qs = mt.questions || [];
    const isList = mt.skill === 'listening';
    const score = ui.mtSubmitted ? qs.filter((q) => ui.mtAnswers[q.id] === q.correct).length : 0;

    return `
      <div class="mt-overlay" role="dialog" aria-modal="true" aria-labelledby="mtTitle">
        <div class="mt-shell">
          <div class="mt-header">
            <div style="min-width:0;">
              <div id="mtTitle" class="item-title">${escHtml(mt.title)}</div>
              <div class="helper-text">Bài luyện tập 10 phút</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="mt-timer" id="mtTimerVal">${formatSec(Math.max(0, ui.mtSec))}</span>
              <button type="button" class="icon-btn" id="closeMtBtn" aria-label="Đóng bài luyện tập">×</button>
            </div>
          </div>

          <div style="padding:0 16px;">
            <div class="top-subtabs" style="grid-template-columns:1fr 1fr;margin:6px 0;">
              <button type="button" class="subtab-btn ${ui.mtPane === 'passage' ? 'active' : ''}" data-mt-pane="passage">${isList ? 'Audio & Script' : 'Bài đọc'}</button>
              <button type="button" class="subtab-btn ${ui.mtPane === 'questions' ? 'active' : ''}" data-mt-pane="questions">Câu hỏi (${Object.keys(ui.mtAnswers).length}/${qs.length})</button>
            </div>
          </div>

          <div class="mt-body">
            ${renderLinkedKnowledgeStrip(mt.linkedKnowledgeIds || [])}
            ${ui.mtPane === 'passage' ? `
              <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
                ${isList ? `
                  <button type="button" class="btn-sm navy" id="mtPlay10">Nghe 1.0x</button>
                  <button type="button" class="btn-sm soft" id="mtPlay085">0.85x</button>
                  <button type="button" class="btn-sm outline" id="mtStopAudio">Dừng</button>
                  <button type="button" class="btn-sm outline" id="mtToggleScript">${ui.mtShowTranscript ? 'Ẩn Script' : 'Hiện Script'}</button>
                ` : `
                  <button type="button" class="btn-sm ${ui.mtHighlightMode ? 'crimson' : 'soft'}" id="mtToggleHlBtn">${ui.mtHighlightMode ? 'Đang bật gạch chân' : 'Đánh dấu câu'}</button>
                `}
              </div>
              ${(!isList || ui.mtShowTranscript) ? `
                <div class="reading-serif">
                  ${mt.sentences.map((s, idx) => `<span id="mtSent_${idx}" class="mt-sent ${ui.mtHighlightedSents[idx] ? 'user-hl' : ''} ${ui.mtSubmitted && ui.mtFocusEvIdx === idx ? 'ev-glow' : ''}" data-mt-sent="${idx}">${escHtml(s)}</span> `).join('')}
                </div>
              ` : `<div class="empty-box"><div class="item-title">Đang ẩn Script như thi thật</div><p class="helper-text">Bấm Nghe 1.0x rồi chuyển sang tab Câu hỏi.</p></div>`}
            ` : `
              ${ui.mtSubmitted ? `<div class="prompt-strip"><strong>Hậu kiểm:</strong> Đúng ${score}/${qs.length} câu. Các câu sai đã tự lưu vào Sổ Lỗi.</div>` : ''}
              <div class="clean-list">
                ${qs.map((q, idx) => {
                  const picked = ui.mtAnswers[q.id];
                  return `
                    <div class="clean-list-item" style="display:block;">
                      <div class="item-title">Câu ${idx + 1} (${escHtml(q.type)})</div>
                      <p style="margin-top:4px;">${escHtml(q.prompt)}</p>
                      <div class="choice-row">
                        ${q.options.map((opt) => {
                          let cls = 'choice-btn';
                          if (ui.mtSubmitted) {
                            if (opt === q.correct) cls += ' correct';
                            else if (opt === picked) cls += ' wrong';
                          } else if (opt === picked) cls += ' picked';
                          return `<button type="button" class="${cls}" data-mt-ans="${escHtml(q.id)}" data-mt-val="${escHtml(opt)}" ${ui.mtSubmitted ? 'disabled' : ''}>${escHtml(opt)}</button>`;
                        }).join('')}
                      </div>
                      ${ui.mtSubmitted ? `
                        <div style="margin-top:8px;">
                          <p class="helper-text"><strong>${escHtml(q.trapType)}:</strong> ${escHtml(q.paraphrase)}. ${escHtml(q.why)}</p>
                          <div class="btn-row" style="margin-top:6px;">
                            <button type="button" class="btn-sm soft" data-mt-ev="${q.evIdx}">Soi câu dẫn chứng</button>
                            ${(q.linkedKnowledgeIds || []).map((kid) => {
                              const dk = resolveDeck(kid);
                              return dk ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(dk.id)}">Bài ${dk.num}: ${escHtml(dk.shortTitle)}</button>` : '';
                            }).join('')}
                          </div>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
              <div style="margin-top:14px;">
                ${!ui.mtSubmitted
                  ? `<button type="button" class="btn-crimson full-width" id="submitMtBtn">Nộp bài &amp; Soi dẫn chứng</button>`
                  : `<button type="button" class="btn-primary full-width" id="restartMtBtn">Làm lại bài thi</button>`}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function stopExamTimer() { if (ui.examTimerId) { clearInterval(ui.examTimerId); ui.examTimerId = null; } }

  function startExamTimer(sec, label) {
    stopExamTimer();
    ui.examTimerSec = sec;
    ui.examTimerLabel = label;
    render();
    ui.examTimerId = setInterval(() => {
      ui.examTimerSec -= 1;
      const el = document.getElementById('examTimerVal');
      if (el) el.textContent = `${ui.examTimerLabel}: ${formatSec(Math.max(0, ui.examTimerSec))}`;
      if (ui.examTimerSec <= 0) { stopExamTimer(); showToast(`Hết giờ (${label})`); render(); }
    }, 1000);
  }

  function startSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      const rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (evt) => {
        let fin = '';
        let intr = '';
        for (let i = evt.resultIndex; i < evt.results.length; i += 1) {
          const t = evt.results[i][0] ? evt.results[i][0].transcript : '';
          if (evt.results[i].isFinal) fin += t + ' ';
          else intr += t;
        }
        if (fin.trim()) ui.speakTranscript = (ui.speakTranscript ? ui.speakTranscript + ' ' : '') + fin.trim();
        ui.speakInterim = intr;
        const ta = document.getElementById('speakTranscriptInput');
        if (ta) ta.value = (ui.speakTranscript + (ui.speakInterim ? ' ' + ui.speakInterim : '')).trim();
      };
      rec.onerror = () => {};
      rec.start();
      ui.speechRec = rec;
    } catch (_) {}
  }

  function stopSpeechRecognition() {
    if (ui.speechRec) { try { ui.speechRec.stop(); } catch (_) {} ui.speechRec = null; ui.speakInterim = ''; }
  }

  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showToast('Trình duyệt không hỗ trợ ghi âm'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      ui.recChunks = [];
      ui.speakTranscript = '';
      ui.speakInterim = '';
      ui.speakAnalysis = null;
      ui.recorder = new MediaRecorder(stream);
      ui.recorder.ondataavailable = (e) => { if (e.data.size > 0) ui.recChunks.push(e.data); };
      ui.recorder.onstop = () => {
        stopSpeechRecognition();
        const blob = new Blob(ui.recChunks, { type: 'audio/webm' });
        if (ui.recUrl) URL.revokeObjectURL(ui.recUrl);
        ui.recUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach((t) => t.stop());
        ui.isRecording = false;
        ui.speakDurationSec = Math.max(5, ui.recSeconds || 10);
        clearInterval(ui.recTimer);
        if (RUBRIC && ui.speakTranscript.trim()) {
          ui.speakAnalysis = RUBRIC.analyzeSpeakingTranscript(ui.speakTranscript, ui.speakDurationSec);
        }
        render();
      };
      ui.recorder.start();
      startSpeechRecognition();
      ui.isRecording = true;
      ui.recSeconds = 0;
      render();
      ui.recTimer = setInterval(() => {
        ui.recSeconds += 1;
        const st = document.getElementById('recStatusText');
        if (st) st.textContent = `Đang thu âm: ${formatSec(ui.recSeconds)}`;
      }, 1000);
    } catch (_) {
      showToast('Vui lòng cấp quyền Micro để ghi âm');
    }
  }

  function stopRecording() {
    stopSpeechRecognition();
    if (ui.recorder && ui.recorder.state !== 'inactive') ui.recorder.stop();
  }

  function toAsciiSafe(str) {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function exportStudyPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) { showToast('Chưa nạp được thư viện jsPDF'); return; }
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const margin = 15;
      const maxW = 180;
      let y = 18;
      const checkPage = (n) => { if (y + (n || 12) > 282) { doc.addPage(); y = 18; } };

      doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(30, 58, 95);
      doc.text(`IELTS CORE 42: ERROR LOG & FSRS SHEET (TARGET ${store.targetBand})`, margin, y); y += 8;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(100, 116, 139);
      doc.text(`Date: ${new Date().toISOString().slice(0, 10)} | Module: IELTS ${store.examModule} | Exam: ${store.examDate}`, margin, y); y += 9;

      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(200, 62, 55);
      doc.text('1. PERSONAL ERROR LOG', margin, y); y += 6;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(15, 23, 42);
      (ui.mistakes.length ? ui.mistakes.slice(0, 25) : [{ category: 'No errors logged yet', original: '-', fix: 'Complete Step 5 quizzes or Writing grader' }]).forEach((m, i) => {
        checkPage(14);
        const st = toAsciiSafe(getMistakeStatus(m));
        const lines = doc.splitTextToSize(`${i + 1}. [${st}] [${toAsciiSafe(m.category)}] ${toAsciiSafe(m.original)} -> ${toAsciiSafe(m.fix)}`, maxW);
        doc.text(lines, margin, y); y += lines.length * 4.6 + 2;
      });

      y += 4; checkPage(16);
      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(30, 58, 95);
      doc.text('2. SAVED VOCABULARY (FSRS)', margin, y); y += 6;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
      const src = (ui.dbCards.length ? ui.dbCards : VOCAB_BANK).slice(0, 35);
      src.forEach((c, i) => {
        checkPage(10);
        const lines = doc.splitTextToSize(`${i + 1}. ${toAsciiSafe(c.word || c.base)} : ${toAsciiSafe(c.vi || '')}`, maxW);
        doc.text(lines, margin, y); y += lines.length * 4.5 + 1.5;
      });
      doc.save(`ielts-core-error-log-${new Date().toISOString().slice(0, 10)}.pdf`);
      showToast('Đã xuất file PDF Sổ Lỗi và Từ vựng');
    } catch (_) {
      showToast('Không thể xuất file PDF');
    }
  }

  function exportAnkiCsv() {
    const cards = ui.dbCards.length ? ui.dbCards : VOCAB_BANK.slice(0, 20);
    const cell = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = ['Front,Back,Tags'];
    cards.forEach((c) => {
      const w = c.word || c.base || '';
      rows.push([cell(`${w} ${c.ipa || ''}`.trim()), cell(`${c.vi || ''} | ${c.ex || ''}`), cell(['ielts-core', c.cefr || ''].filter(Boolean).join(' '))].join(','));
    });
    const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'ielts_fsrs_anki.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Đã xuất ${cards.length} thẻ sang ielts_fsrs_anki.csv`);
  }

  // =========================================================================
  // 12. DELEGATED EVENT LISTENERS
  // =========================================================================
  appMain.addEventListener('submit', (e) => {
    if (e.target.id === 'homeSearchForm') {
      e.preventDefault();
      const q = ui.homeQuery.trim();
      const hits = searchDecks42(q);
      if (hits[0] && (normalizeText(q).startsWith('bai') || !/^[a-zA-Z]{4,}$/.test(q) || hits[0].titleNorm.includes(normalizeText(q)))) {
        openLessonDeck(hits[0].id, 1);
      } else if (/^[a-zA-Z][a-zA-Z\s'-]{1,28}$/.test(q)) {
        openLiveVocabWord(q, '');
      } else if (hits[0]) {
        openLessonDeck(hits[0].id, 1);
      }
    } else if (e.target.id === 'vocabLiveForm') {
      e.preventDefault();
      const inp = document.getElementById('vocabSearchInput');
      const w = (inp ? inp.value : ui.vocabQuery).trim();
      if (w) openLiveVocabWord(w, '');
    } else if (e.target.id === 'addManualErrorForm') {
      e.preventDefault();
      const code = (document.getElementById('errCodeSel') || {}).value || 'W-TA';
      const orig = ((document.getElementById('errOrigInput') || {}).value || '').trim();
      const fix = ((document.getElementById('errFixInput') || {}).value || '').trim();
      if (!orig || !fix) return;
      const meta = ((CURR42 && CURR42.APPENDIX && CURR42.APPENDIX.errorCodes) || []).find((x) => x.code === code) || { code, skill: 'writing', label: code, knowId: 'w-line' };
      pushManualMistake({
        code: meta.code,
        skill: meta.skill,
        category: `${meta.code}: ${meta.label}`,
        lessonId: meta.knowId,
        original: orig,
        fix,
        rule: meta.label
      }, false).then(() => render());
    } else if (e.target.id === 'studyLogForm') {
      e.preventDefault();
      const skill = (document.getElementById('slSkill') || {}).value || 'Writing';
      const mins = Number((document.getElementById('slMins') || {}).value) || 35;
      const level = Number((document.getElementById('slLevel') || {}).value) || 3;
      const activity = ((document.getElementById('slActivity') || {}).value || '').trim();
      const next = ((document.getElementById('slNext') || {}).value || '').trim();
      if (!activity) return;
      store.studyLogs.unshift({ date: new Date().toISOString().slice(0, 10), skill, mins, level, activity, next });
      saveStore();
      render();
      showToast('Đã lưu buổi học vào Study Log');
    }
  });

  appMain.addEventListener('input', (e) => {
    if (e.target.id === 'homeSearchInput') {
      const pos = e.target.selectionStart;
      ui.homeQuery = e.target.value;
      render();
      const el = document.getElementById('homeSearchInput');
      if (el) { el.focus(); if (typeof pos === 'number') el.setSelectionRange(pos, pos); }
    } else if (e.target.id === 'vocabSearchInput') {
      ui.vocabQuery = e.target.value;
    } else if (e.target.id === 'practiceDraftInput') {
      const val = e.target.value;
      store.drafts[ui.pWritingLessonId] = val;
      saveStore();
      const wcEl = document.getElementById('draftWordCount');
      const lesson = LEGACY_BY_ID.get(ui.pWritingLessonId);
      const target = lesson && lesson.category === 'wt1' ? 150 : 250;
      const wc = val.trim() ? val.trim().split(/\s+/).length : 0;
      if (wcEl) wcEl.textContent = `${wc} / ${target} từ mục tiêu`;
    } else if (e.target.id === 'speakTranscriptInput') {
      ui.speakTranscript = e.target.value;
    } else if (e.target.id === 'dictationInput') {
      ui.dicInput = e.target.value;
    } else if (e.target.id === 'scannerInput') {
      ui.scannerInput = e.target.value;
    } else if (e.target.matches('[data-plan-field]')) {
      const k = e.target.getAttribute('data-plan-field');
      store.planning[k] = e.target.value;
      saveStore();
    }
  });

  appMain.addEventListener('change', (e) => {
    if (e.target.id === 'writingLessonSelect') {
      ui.pWritingLessonId = e.target.value;
      ui.pWritingVariantIdx = 0;
      ui.rubricResult = null;
      ui.ltResult = null;
      render();
    } else if (e.target.id === 'writingVariantSelect') {
      ui.pWritingVariantIdx = Number(e.target.value) || 0;
      ui.rubricResult = null;
      render();
    } else if (e.target.id === 'speakPart2Select') {
      ui.speakPart2Idx = Number(e.target.value) || 0;
      render();
    } else if (e.target.matches('[data-selfcheck-key]')) {
      ui.pSelfChecks[e.target.getAttribute('data-selfcheck-key')] = Boolean(e.target.checked);
    } else if (e.target.id === 'vbTopicSelect') {
      ui.vocabBankTopic = e.target.value;
      render();
    } else if (e.target.id === 'ideaTopicSelect') {
      ui.activeIdeaTopic = e.target.value;
      render();
    } else if (e.target.matches('[data-pron-chk]')) {
      ui.speakPronChecks[e.target.getAttribute('data-pron-chk')] = Boolean(e.target.checked);
      render();
    } else if (e.target.matches('[data-skill-chk]')) {
      const sk = e.target.getAttribute('data-skill-chk');
      const idx = Number(e.target.getAttribute('data-chk-idx'));
      const arr = Array.isArray(store.skillChecks[sk]) ? store.skillChecks[sk] : [];
      if (e.target.checked && !arr.includes(idx)) arr.push(idx);
      else if (!e.target.checked) { const p = arr.indexOf(idx); if (p >= 0) arr.splice(p, 1); }
      store.skillChecks[sk] = arr;
      saveStore();
      render();
    } else if (e.target.matches('[data-sa-id]')) {
      const id = e.target.getAttribute('data-sa-id');
      const col = e.target.getAttribute('data-sa-col');
      if (!store.assessment[id]) store.assessment[id] = { start: '', mid: '', end: '' };
      store.assessment[id][col] = e.target.value;
      saveStore();
    } else if (e.target.id === 'mp3FileInput' && e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      if (ui.mp3Url) URL.revokeObjectURL(ui.mp3Url);
      ui.mp3Url = URL.createObjectURL(f);
      ui.mp3Name = f.name;
      render();
      showToast(`Đã nạp file ${f.name}`);
    } else if (e.target.id === 'importBackupInput' && e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const inc = parsed.store || parsed;
          store = Object.assign({}, store, inc);
          saveStore();
          if (DB && parsed.dexie) DB.importDexieSnapshot(parsed.dexie).then(() => refreshDbState(true));
          else render();
          showToast('Đã khôi phục dữ liệu sao lưu');
        } catch (_) {
          showToast('File JSON không hợp lệ');
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  appMain.addEventListener('click', (e) => {
    const t = e.target;

    // Open Zero-Scroll 5-Step Lesson Deck
    const openDeckBtn = t.closest('[data-open-deck]');
    if (openDeckBtn) {
      openLessonDeck(openDeckBtn.getAttribute('data-open-deck'), 1);
      return;
    }

    // Home actions
    if (t.closest('#openSettingsBtn') || t.closest('#openSettingsFromProfile')) { openSettingsModal(); return; }
    if (t.closest('#toggleExamModuleBtn')) {
      store.examModule = store.examModule === 'Academic' ? 'General' : 'Academic';
      saveStore();
      render();
      showToast(`Đã chuyển sang IELTS ${store.examModule}`);
      return;
    }
    if (t.closest('#homeBellBtn')) {
      ui.kSubTab = 'vocab';
      switchTab('knowledge', true);
      return;
    }
    if (t.closest('#homeGoGrammar15Btn')) {
      ui.kSubTab = 'grammar';
      switchTab('knowledge', true);
      return;
    }
    if (t.closest('#homeGoGradeBtn')) {
      ui.pSubTab = 'writing';
      switchTab('practice', true);
      return;
    }
    if (t.closest('#homeGoErrorLogBtn')) {
      ui.progSubTab = 'overview';
      switchTab('progress', true);
      return;
    }
    if (t.closest('#clearHomeSearchBtn')) {
      ui.homeQuery = '';
      render();
      return;
    }
    const homeSkillBtn = t.closest('[data-home-skill]');
    if (homeSkillBtn) {
      ui.kSubTab = 'skills';
      ui.kSkill = homeSkillBtn.getAttribute('data-home-skill');
      ui.kPart = null;
      switchTab('knowledge', true);
      return;
    }

    // 60s Planning Prep Timer in Appendix
    if (t.closest('#startPrep60Btn')) {
      if (ui.prep60Id) stopPrep60Timer();
      else startPrep60Timer();
      return;
    }
    if (t.closest('#resetPrep60Btn')) { resetPrep60Timer(); return; }
    if (t.closest('#jumpToVocabBankFBtn')) { stopPrep60Timer(); ui.kSubTab = 'vocab'; render(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (t.closest('#openAppendixFromProgBtn')) { ui.kSubTab = 'appendix'; switchTab('knowledge', true); return; }

    // Shared Quick Knowledge Sheet during Practice/CDI
    const openKnowBtn = t.closest('[data-open-know]');
    if (openKnowBtn) {
      openKnowledgeCardSheet(openKnowBtn.getAttribute('data-open-know'));
      return;
    }

    // Push Rubric / LanguageTool mistake to Error Log
    const pushRubricBtn = t.closest('[data-push-rubric-err]');
    if (pushRubricBtn && ui.rubricResult && Array.isArray(ui.rubricResult.detectedMistakes)) {
      const m = ui.rubricResult.detectedMistakes[Number(pushRubricBtn.getAttribute('data-push-rubric-err'))];
      if (m) pushManualMistake(m, false).then(() => render());
      return;
    }
    const pushLtBtn = t.closest('[data-push-lt-err]');
    if (pushLtBtn && ui.ltResult && Array.isArray(ui.ltResult.matches)) {
      const m = ui.ltResult.matches[Number(pushLtBtn.getAttribute('data-push-lt-err'))];
      if (m) {
        const mapped = RUBRIC && RUBRIC.mapLtCategoryToLesson ? RUBRIC.mapLtCategoryToLesson(m.category, m.message) : { category: m.category, lessonId: 'g-articles' };
        pushManualMistake({
          skill: 'writing',
          category: mapped.category,
          lessonId: mapped.lessonId,
          original: m.bad || m.contextTarget || '',
          fix: (m.replacements && m.replacements[0]) || 'Kiểm tra lại ngữ pháp câu này',
          rule: m.message
        }, false).then(() => render());
      }
      return;
    }

    // Vocab 360 triggers
    const vocabHit = t.closest('.vocab-hit');
    if (vocabHit) {
      const k = vocabHit.getAttribute('data-vocab-key');
      const custom = vocabHit.getAttribute('data-vocab-custom');
      if (k && vocabLookup.has(k)) openVocabSheet(vocabLookup.get(k));
      else if (custom) openLiveVocabWord(custom, vocabHit.getAttribute('data-cefr') || '');
      return;
    }
    const lookupBtn = t.closest('[data-lookup-word]');
    if (lookupBtn) { openLiveVocabWord(lookupBtn.getAttribute('data-lookup-word'), ''); return; }
    const quickSpeak = t.closest('[data-quick-speak]');
    if (quickSpeak) { speakText(quickSpeak.getAttribute('data-quick-speak'), 0.92); return; }

    // Knowledge subtabs & drill-down
    const kSubBtn = t.closest('[data-k-subtab]');
    if (kSubBtn) {
      stopSprintTimer();
      stopPrep60Timer();
      ui.reviewMode = null;
      ui.kSubTab = kSubBtn.getAttribute('data-k-subtab');
      render();
      return;
    }
    const kSkillBtn = t.closest('[data-k-skill]');
    if (kSkillBtn) { ui.kSkill = kSkillBtn.getAttribute('data-k-skill'); ui.kPart = null; render(); return; }
    const kPartBtn = t.closest('[data-k-part]');
    if (kPartBtn) { ui.kPart = kPartBtn.getAttribute('data-k-part'); render(); return; }
    const bcBtn = t.closest('[data-bc-level]');
    if (bcBtn) {
      const lvl = bcBtn.getAttribute('data-bc-level');
      if (lvl === 'root') { ui.kSkill = null; ui.kPart = null; }
      else if (lvl === 'skill') { ui.kPart = null; }
      render();
      return;
    }

    // Progress subtabs & Error Log cycle (Chưa sửa -> Đang sửa -> Đã vá)
    const progSub = t.closest('[data-prog-subtab]');
    if (progSub) { ui.progSubTab = progSub.getAttribute('data-prog-subtab'); render(); return; }
    const mfBtn = t.closest('[data-mistake-filter]');
    if (mfBtn) { ui.mistakeFilter = mfBtn.getAttribute('data-mistake-filter'); render(); return; }
    const cycBtn = t.closest('[data-cycle-status]');
    if (cycBtn) {
      const key = cycBtn.getAttribute('data-cycle-status');
      const curr = normalizeMistakeStatusLabel(store.mistakeStatus[key]);
      const next = curr === 'Chưa sửa' ? 'Đang sửa' : curr === 'Đang sửa' ? 'Đã vá' : 'Chưa sửa';
      store.mistakeStatus[key] = next;
      saveStore();
      render();
      showToast(`Trạng thái lỗi: ${next}`);
      return;
    }
    const advRevBtn = t.closest('[data-advance-review]');
    if (advRevBtn) {
      const key = advRevBtn.getAttribute('data-advance-review');
      if (!store.mistakeSchedule) store.mistakeSchedule = {};
      const currSch = store.mistakeSchedule[key] || { stage: 0, nextAt: Date.now() };
      const nextStage = (currSch.stage || 0) + 1;
      if (nextStage >= 3) {
        store.mistakeStatus[key] = 'Đã vá';
        store.mistakeSchedule[key] = { stage: 3, nextAt: Date.now() + 30 * 86400000 };
        showToast('Tuyệt vời! Bạn đã hoàn tất lịch ôn 1 – 3 – 7 ngày cho lỗi này');
      } else {
        const nextDays = REVIEW_DAY_STAGES[nextStage];
        store.mistakeStatus[key] = 'Đang sửa';
        store.mistakeSchedule[key] = { stage: nextStage, nextAt: Date.now() + nextDays * 86400000 };
        showToast(`Đã chuyển sang lịch nhắc ôn sau ${nextDays} ngày`);
      }
      saveStore();
      render();
      return;
    }
    const delSl = t.closest('[data-del-studylog]');
    if (delSl) {
      const idx = Number(delSl.getAttribute('data-del-studylog'));
      if (idx >= 0 && idx < store.studyLogs.length) {
        store.studyLogs.splice(idx, 1);
        saveStore();
        render();
        showToast('Đã xóa dòng Study Log');
      }
      return;
    }

    // Practice subtabs & Writing Hard Cap Rubric
    const pSubBtn = t.closest('[data-p-subtab]');
    if (pSubBtn) { stopSpeech(); stopExamTimer(); ui.pSubTab = pSubBtn.getAttribute('data-p-subtab'); render(); return; }

    if (t.closest('#loadBuggyBtn')) {
      const wp = WRITING_PROMPTS[ui.pWritingLessonId];
      if (wp && wp.buggySample) {
        store.drafts[ui.pWritingLessonId] = wp.buggySample;
        saveStore();
        render();
        showToast('Đã nạp bài mẫu có lỗi để thử chấm 4 mục');
      }
      return;
    }

    if (t.closest('#runRubricBtn') && RUBRIC) {
      const lesson = LEGACY_BY_ID.get(ui.pWritingLessonId);
      const ta = document.getElementById('practiceDraftInput');
      const text = (ta ? ta.value : store.drafts[ui.pWritingLessonId] || '').trim();
      if (!text) { showToast('Hãy viết bài hoặc bấm Mẫu có lỗi trước khi chấm'); return; }
      store.drafts[ui.pWritingLessonId] = text;
      saveStore();
      ui.rubricLoading = true;
      render();
      const wp = WRITING_PROMPTS[ui.pWritingLessonId];
      RUBRIC.gradeWriting({ text, lesson, prompt: wp ? wp.prompt : '', useLiveLT: true }).then(async (res) => {
        ui.rubricLoading = false;
        ui.rubricResult = res;
        if (lesson.category === 'wt1') store.lastWritingBands.wt1 = res.overallBand;
        else store.lastWritingBands.wt2 = res.overallBand;
        saveStore();
        await refreshDbState(false);
        render();
        showToast(`Kết quả chấm: Band ${res.overallBand.toFixed(1)}`);
      });
      return;
    }

    if (t.closest('#applyRubricFixBtn') && ui.rubricResult && ui.rubricResult.correctedText) {
      store.drafts[ui.pWritingLessonId] = ui.rubricResult.correctedText;
      saveStore();
      ui.rubricResult = null;
      render();
      showToast('Đã áp dụng bản sửa vào khung viết');
      return;
    }

    if (t.closest('#runLtBtn') && LIVE_API) {
      const ta = document.getElementById('practiceDraftInput');
      const text = (ta ? ta.value : store.drafts[ui.pWritingLessonId] || '').trim();
      if (!text) { showToast('Hãy nhập văn bản trước khi kiểm tra'); return; }
      ui.ltLoading = true;
      render();
      LIVE_API.checkGrammarLT(text).then((res) => { ui.ltLoading = false; ui.ltResult = res; render(); });
      return;
    }

    const ltRepBtn = t.closest('[data-lt-rep]');
    if (ltRepBtn && ui.ltResult && Array.isArray(ui.ltResult.matches)) {
      const m = ui.ltResult.matches[Number(ltRepBtn.getAttribute('data-lt-idx'))];
      const rep = ltRepBtn.getAttribute('data-lt-rep');
      const curr = store.drafts[ui.pWritingLessonId] || '';
      if (m && typeof m.offset === 'number') {
        store.drafts[ui.pWritingLessonId] = curr.slice(0, m.offset) + rep + curr.slice(m.offset + m.length);
        saveStore();
        ui.ltResult = null;
        render();
        showToast(`Đã sửa thành "${rep}"`);
      }
      return;
    }

    // Speaking Lab actions
    const spPartBtn = t.closest('[data-speak-part]');
    if (spPartBtn) { stopExamTimer(); ui.speakLabPart = spPartBtn.getAttribute('data-speak-part'); render(); return; }
    const timerBtn = t.closest('[data-start-timer]');
    if (timerBtn) { startExamTimer(Number(timerBtn.getAttribute('data-start-timer')), timerBtn.getAttribute('data-timer-label') || 'Đếm giờ'); return; }
    if (t.closest('#stopTimerBtn')) { stopExamTimer(); ui.examTimerSec = 0; render(); return; }
    if (t.closest('#startRecBtn')) { startRecording(); return; }
    if (t.closest('#stopRecBtn')) { stopRecording(); return; }
    if (t.closest('#analyzeSpeakBtn') && RUBRIC) {
      const ta = document.getElementById('speakTranscriptInput');
      const txt = (ta ? ta.value : ui.speakTranscript || '').trim();
      if (!txt) { showToast('Hãy ghi âm hoặc nhập transcript bài nói trước'); return; }
      ui.speakTranscript = txt;
      ui.speakAnalysis = RUBRIC.analyzeSpeakingTranscript(txt, ui.speakDurationSec || 30);
      render();
      return;
    }

    // CDI Micro-Test, Dictation & WaveSurfer
    const mtBtn = t.closest('[data-start-mt]');
    if (mtBtn) { startMicroTest(mtBtn.getAttribute('data-start-mt'), mtBtn.getAttribute('data-mt-idx')); return; }
    if (t.closest('#closeMtBtn')) { stopSpeech(); stopMtTimer(); ui.mtActive = null; render(); return; }
    const mtPaneBtn = t.closest('[data-mt-pane]');
    if (mtPaneBtn) { ui.mtPane = mtPaneBtn.getAttribute('data-mt-pane'); render(); return; }
    if (t.closest('#mtToggleHlBtn')) { ui.mtHighlightMode = !ui.mtHighlightMode; render(); return; }
    const mtSent = t.closest('[data-mt-sent]');
    if (mtSent && ui.mtHighlightMode) { const i = Number(mtSent.getAttribute('data-mt-sent')); ui.mtHighlightedSents[i] = !ui.mtHighlightedSents[i]; render(); return; }
    const mtAns = t.closest('[data-mt-ans]');
    if (mtAns && !ui.mtSubmitted) { ui.mtAnswers[mtAns.getAttribute('data-mt-ans')] = mtAns.getAttribute('data-mt-val'); render(); return; }
    if (t.closest('#submitMtBtn')) { submitMicroTest(); return; }
    if (t.closest('#restartMtBtn') && ui.mtActive) { startMicroTest(ui.mtActive.skill, ui.mtIdx || 0); return; }
    const mtEv = t.closest('[data-mt-ev]');
    if (mtEv) {
      const idx = Number(mtEv.getAttribute('data-mt-ev'));
      ui.mtFocusEvIdx = idx; ui.mtPane = 'passage'; ui.mtShowTranscript = true; render();
      requestAnimationFrame(() => { const el = document.getElementById(`mtSent_${idx}`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
      return;
    }
    if (t.closest('#mtPlay10') && ui.mtActive) { speakText(ui.mtActive.sentences.join(' '), 1.0); return; }
    if (t.closest('#mtPlay085') && ui.mtActive) { speakText(ui.mtActive.sentences.join(' '), 0.85); return; }
    if (t.closest('#mtStopAudio')) { stopSpeech(); return; }
    if (t.closest('#mtToggleScript')) { ui.mtShowTranscript = !ui.mtShowTranscript; render(); return; }

    if (t.closest('#playDicBtn') && DICTATION_SETS.length) { speakText(DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length].text, ui.dicRate); return; }
    const dicRate = t.closest('[data-dic-rate]');
    if (dicRate) { ui.dicRate = Number(dicRate.getAttribute('data-dic-rate')) || 1.0; render(); return; }
    if (t.closest('#checkDicBtn') && DICTATION_SETS.length) {
      const curr = DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length];
      const ta = document.getElementById('dictationInput');
      const typed = (ta ? ta.value : ui.dicInput || '').trim();
      if (!typed) { showToast('Hãy gõ câu bạn nghe được trước khi soát'); return; }
      ui.dicInput = typed;
      ui.dicResult = computeDictationDiff(curr.text, typed);
      render();
      return;
    }
    if (t.closest('#revealDicBtn') && DICTATION_SETS.length) {
      const curr = DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length];
      ui.dicInput = curr.text; ui.dicResult = computeDictationDiff(curr.text, curr.text); render(); return;
    }
    if (t.closest('#nextDicBtn') && DICTATION_SETS.length) { ui.dicIdx = (ui.dicIdx + 1) % DICTATION_SETS.length; ui.dicInput = ''; ui.dicResult = null; render(); return; }

    if (t.closest('#wsPlayToggleBtn')) { if (wsInstance) wsInstance.playPause(); return; }
    if (t.closest('#seekBack3')) { if (wsInstance) wsInstance.setTime(Math.max(0, wsInstance.getCurrentTime() - 3)); return; }
    if (t.closest('#seekBack5')) { if (wsInstance) wsInstance.setTime(Math.max(0, wsInstance.getCurrentTime() - 5)); return; }
    if (t.closest('#wsSetABtn') && wsInstance) { ui.wsLoopA = wsInstance.getCurrentTime(); showToast(`Điểm A: ${ui.wsLoopA.toFixed(1)}s`); render(); return; }
    if (t.closest('#wsSetBBtn') && wsInstance) { ui.wsLoopB = wsInstance.getCurrentTime(); showToast(`Lặp A - B (${ui.wsLoopB.toFixed(1)}s)`); render(); return; }
    if (t.closest('#wsClearLoopBtn')) { ui.wsLoopA = null; ui.wsLoopB = null; render(); return; }

    // Scanner & Ideas
    if (t.closest('#runScanBtn')) {
      const ta = document.getElementById('scannerInput');
      ui.scannerInput = (ta ? ta.value : ui.scannerInput).trim();
      if (!ui.scannerInput) { showToast('Hãy dán đoạn tiếng Anh trước khi quét'); return; }
      const r = scanExternalText(ui.scannerInput);
      ui.scannerResultHtml = r.html; ui.scannerFoundCount = r.count; render(); return;
    }
    if (t.closest('#toggleLinearBtn')) { ui.linearMode = !ui.linearMode; render(); return; }
    if (t.closest('#loadWikiBtn') && LIVE_API) {
      ui.scannerReadingLoading = true; render();
      LIVE_API.fetchAcademicReading('').then((art) => {
        ui.scannerReadingLoading = false;
        if (art) {
          ui.scannerInput = art.extract;
          const r = scanExternalText(art.extract);
          ui.scannerResultHtml = r.html; ui.scannerFoundCount = r.count;
          showToast(`Đã tải đoạn đọc: ${art.title}`);
        } else { showToast('Không tải được đoạn mẫu khi mất mạng'); }
        render();
      });
      return;
    }
    const boostIdea = t.closest('#boostIdeaCollocBtn');
    if (boostIdea && LIVE_API) {
      const tid = boostIdea.getAttribute('data-topic-id');
      const kw = IDEA_TOPIC_KEYWORDS[tid] || 'society';
      ui.ideaCollocLoading = true; render();
      LIVE_API.fetchCollocations(kw).then((dm) => {
        ui.ideaCollocLoading = false;
        const list = [...(dm.adjForNoun || []).slice(0, 6).map((a) => `${a} ${kw}`), ...(dm.synonyms || []).slice(0, 4)];
        ui.ideaLiveCollocs[tid] = Array.from(new Set(list));
        render();
      });
      return;
    }

    // FSRS Review actions
    const startRev = t.closest('[data-start-review]');
    if (startRev) { startReviewMode(startRev.getAttribute('data-start-review')); return; }
    if (t.closest('#reviewExitBtn')) { stopSpeech(); stopSprintTimer(); ui.reviewMode = null; render(); return; }
    if (t.closest('#sprintRestartBtn')) { startReviewMode('sprint'); return; }
    if (t.closest('#reviewCheckBtn')) {
      const inp = document.getElementById('reviewClozeInput');
      ui.reviewInput = (inp ? inp.value : '').trim();
      ui.reviewRevealed = true;
      render();
      return;
    }
    if (t.closest('#reviewRevealBtn')) { ui.reviewRevealed = true; render(); return; }
    const shadowBtn = t.closest('[data-shadow-play]');
    if (shadowBtn && ui.reviewQueue[ui.reviewIdx]) {
      const c = ui.reviewQueue[ui.reviewIdx];
      speakText(c.ex || c.word || c.base, Number(shadowBtn.getAttribute('data-shadow-play')) || 1.0);
      return;
    }
    const fsrsBtn = t.closest('[data-fsrs-rate]');
    if (fsrsBtn && ui.reviewQueue[ui.reviewIdx]) {
      const rating = Number(fsrsBtn.getAttribute('data-fsrs-rate')) || 3;
      const curr = ui.reviewQueue[ui.reviewIdx];
      (async () => {
        if (DB && curr && curr.id) { await DB.reviewCard(curr.id, rating); await refreshDbState(false); }
        else if (curr) {
          const day = 86400000;
          curr.due = Date.now() + (rating === 1 ? 600000 : rating === 2 ? 43200000 : rating === 3 ? 2 * day : 4 * day);
          curr.reps = (curr.reps || 0) + 1;
          syncLocalFsrsAndMistakes();
        }
        if (rating === 1) ui.reviewQueue.push(curr);
        if (ui.reviewIdx + 1 >= ui.reviewQueue.length) {
          ui.reviewMode = null; ui.reviewRevealed = false;
          showToast('Đã hoàn thành lượt ôn từ nhắc lịch');
        } else {
          ui.reviewIdx += 1; ui.reviewRevealed = false; ui.reviewInput = '';
        }
        render();
      })();
      return;
    }
    const sLeft = t.closest('[data-sprint-left]');
    if (sLeft && !ui.sprintDone) { ui.sprintLeftPick = Number(sLeft.getAttribute('data-sprint-left')); render(); return; }
    const sRight = t.closest('[data-sprint-right]');
    if (sRight && !ui.sprintDone) {
      const rid = Number(sRight.getAttribute('data-sprint-right'));
      if (ui.sprintLeftPick === null) { showToast('Chọn 1 cụm bên trái trước'); return; }
      if (ui.sprintLeftPick === rid) {
        ui.sprintMatched.push(rid); ui.sprintLeftPick = null;
        if (ui.sprintMatched.length >= ui.sprintPairs.length) { stopSprintTimer(); ui.sprintDone = true; showToast('Đã nối đúng 6/6 cặp'); }
      } else { ui.sprintMistakes += 1; ui.sprintLeftPick = null; showToast('Chưa khớp nghĩa, thử lại'); }
      render();
      return;
    }
    const delVocab = t.closest('[data-del-vocab]');
    if (delVocab) {
      const w = delVocab.getAttribute('data-del-vocab');
      removeVocabEntry(w).then((rem) => { if (rem) showToast(`Đã xóa "${rem.base}"`, () => saveVocabEntry(rem)); });
      return;
    }

    // Mistake delete & Exporters
    const delMis = t.closest('[data-del-mistake]');
    if (delMis) {
      const mid = Number(delMis.getAttribute('data-del-mistake'));
      if (DB && DB.isAvailable) {
        DB.deleteMistake(mid).then(() => refreshDbState(true));
      } else {
        ui.mistakes = ui.mistakes.filter((m) => Number(m.id) !== mid);
        syncLocalFsrsAndMistakes();
        render();
      }
      return;
    }
    if (t.closest('#exportPdfBtn')) { exportStudyPdf(); return; }
    if (t.closest('#exportAnkiCsvBtn')) { exportAnkiCsv(); return; }
    if (t.closest('#exportBackupBtn')) {
      (async () => {
        const dexie = DB ? await DB.exportDexieSnapshot() : null;
        const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), store, dexie }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `ielts-core-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Đã xuất file sao lưu (.json)');
      })();
      return;
    }
    if (t.closest('#clearApiCacheBtn') && LIVE_API) { LIVE_API.clearCache(); showToast('Đã xóa đệm API offline'); render(); return; }
  });

  // =========================================================================
  // 13. BOOTSTRAP, DEXIE INIT & SERVICE WORKER
  // =========================================================================
  updateBadges();
  render();

  if (DB && DB.isAvailable) {
    DB.initAndMigrate(store).then(() => refreshDbState(true));
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
