/* ==========================================================================
   IELTS CORE: Mobile-First Exam Dashboard Application Logic
   4 Tabs: Trang chu | Luyen & Cham | Kien thuc (3-Level Tree) | Tien do
   Preserves all academic data, live-api.js, Dexie/FSRS, WaveSurfer, Diff,
   rubric-engine.js, Chart.js Radar and jsPDF/Anki exporters.
   ========================================================================== */

(function () {
  'use strict';

  const { CATEGORIES, VOCAB_BANK, LESSONS, IDEA_TOPICS, LENS_META, BASIC_WORDS_45 } = window.IELTS_DATA;
  const LESSON_VOCAB = (window.IELTS_VOCAB_PACK && window.IELTS_VOCAB_PACK.LESSON_VOCAB) || {};
  const VISUALS = (window.IELTS_VISUALS && window.IELTS_VISUALS.VISUALS) || {};
  const {
    CONTRAST_PAIRS = {},
    WRITING_PROMPTS = {},
    SPEAKING_PROMPTS = {},
    PARAPHRASE_MATRIX = [],
    BAND_MORPH_SAMPLES = {},
    MICRO_TESTS = { reading: [], listening: [] },
    DICTATION_SETS = []
  } = window.IELTS_PEDAGOGY || {};
  const LIVE_API = window.IELTS_LIVE_API || null;
  const DB = window.IELTS_DB || null;
  const RUBRIC = window.IELTS_RUBRIC || null;
  const CURR42 = window.IELTS_CURRICULUM_42 || null;

  // =========================================================================
  // 1. STRICT 3-LEVEL KNOWLEDGE ARCHITECTURE (SKILL -> PART -> QUESTION TYPE)
  // =========================================================================
  const SKILL_TREE = [
    {
      id: 'reading',
      name: 'Reading',
      color: 'crimson',
      tag: 'Academic',
      desc: 'Đọc hiểu học thuật 3 bài đọc, kỹ thuật quét từ và né bẫy Paraphrase',
      parts: [
        {
          id: 'p1',
          name: 'Passage 1',
          desc: 'Văn bản thông tin thực tế, câu hỏi theo đúng thứ tự đoạn văn',
          lessonIds: ['read-tfng-ynng', 'read-completion']
        },
        {
          id: 'p2',
          name: 'Passage 2',
          desc: 'Đọc hiểu phân đoạn, nối tiêu đề và đối chiếu đặc điểm',
          lessonIds: ['read-headings', 'read-features-info']
        },
        {
          id: 'p3',
          name: 'Passage 3',
          desc: 'Lập luận học thuật chuyên sâu, trắc nghiệm 4 bẫy và nối vế câu',
          lessonIds: ['read-mcq', 'read-endings']
        }
      ]
    },
    {
      id: 'writing',
      name: 'Writing',
      color: 'navy',
      tag: 'Task 1 & 2',
      desc: 'Cấu trúc 4 đoạn chuẩn, khung câu học thuật và chấm 4 tiêu chí',
      parts: [
        {
          id: 'task1',
          name: 'Task 1',
          desc: 'Mô tả biểu đồ, quy trình, bản đồ và bảng số liệu (tối thiểu 150 từ)',
          lessonIds: ['wt1-dynamic', 'wt1-static', 'wt1-process', 'wt1-maps', 'wt1-mixed', 'wt1-future', 'wt1-table-pie']
        },
        {
          id: 'task2',
          name: 'Task 2',
          desc: 'Bài luận học thuật 5 dạng đề trọng tâm và chuẩn văn phong (tối thiểu 250 từ)',
          lessonIds: ['wt2-opinion', 'wt2-discussion', 'wt2-outweigh', 'wt2-problem-solution', 'wt2-two-part', 'wt2-paragraph-style']
        }
      ]
    },
    {
      id: 'speaking',
      name: 'Speaking',
      color: 'navy',
      tag: 'Part 1-3',
      desc: 'Phản xạ nói tự nhiên, cấu trúc kể chuyện 2 phút và sửa phát âm',
      parts: [
        {
          id: 'part1',
          name: 'Part 1',
          desc: 'Phỏng vấn đời sống theo khung Then -> Change -> Now và phát âm nền',
          lessonIds: ['speak-part1', 'speak-pronunciation']
        },
        {
          id: 'part2',
          name: 'Part 2',
          desc: 'Thẻ chủ đề 1 phút chuẩn bị, kể chuyện 2 phút theo Narrative Arc',
          lessonIds: ['speak-part2']
        },
        {
          id: 'part3',
          name: 'Part 3',
          desc: 'Thảo luận chiều sâu theo công thức A-R-E và câu giờ tự nhiên',
          lessonIds: ['speak-part3']
        }
      ]
    },
    {
      id: 'listening',
      name: 'Listening',
      color: 'crimson',
      tag: 'Part 1-4',
      desc: 'Bắt tín hiệu chuyển ý, đọc bản đồ và né bẫy tự sửa trong audio',
      parts: [
        {
          id: 'part1',
          name: 'Part 1',
          desc: 'Hội thoại đời sống, điền số liệu và bẫy người nói tự sửa',
          lessonIds: ['list-part1']
        },
        {
          id: 'part2',
          name: 'Part 2',
          desc: 'Độc thoại giới thiệu địa điểm và định hướng bản đồ (Maps)',
          lessonIds: ['list-part2']
        },
        {
          id: 'part3',
          name: 'Part 3',
          desc: 'Thảo luận nhóm học thuật và bẫy đồng ý một phần (Partly Agreeing)',
          lessonIds: ['list-part3']
        },
        {
          id: 'part4',
          name: 'Part 4',
          desc: 'Bài giảng học thuật liền 10 câu, 4 nhóm Signposting và chiến thuật MCQ',
          lessonIds: ['list-part4', 'list-mcq-matching']
        }
      ]
    }
  ];

  // =========================================================================
  // 1B. SINGLE SOURCE OF TRUTH: CANONICAL KNOWLEDGE IDs (skill-part-type)
  // =========================================================================
  const KNOWLEDGE_META = {
    'wt1-dynamic':          { knowId: 'writing-t1-dynamic',        label: 'Writing · Task 1 · Dynamic Charts' },
    'wt1-static':           { knowId: 'writing-t1-static',         label: 'Writing · Task 1 · Static Charts' },
    'wt1-process':          { knowId: 'writing-t1-process',        label: 'Writing · Task 1 · Process' },
    'wt1-maps':             { knowId: 'writing-t1-maps',           label: 'Writing · Task 1 · Maps' },
    'wt1-mixed':            { knowId: 'writing-t1-mixed',          label: 'Writing · Task 1 · Mixed Charts' },
    'wt1-future':           { knowId: 'writing-t1-future',         label: 'Writing · Task 1 · Future' },
    'wt1-table-pie':        { knowId: 'writing-t1-table-pie',      label: 'Writing · Task 1 · Tables & Pies' },
    'wt2-opinion':          { knowId: 'writing-t2-opinion',        label: 'Writing · Task 2 · Opinion' },
    'wt2-discussion':       { knowId: 'writing-t2-discussion',     label: 'Writing · Task 2 · Discussion' },
    'wt2-outweigh':         { knowId: 'writing-t2-outweigh',       label: 'Writing · Task 2 · Outweigh' },
    'wt2-problem-solution': { knowId: 'writing-t2-problem-solution', label: 'Writing · Task 2 · Problem-Solution' },
    'wt2-two-part':         { knowId: 'writing-t2-two-part',       label: 'Writing · Task 2 · Two-Part' },
    'wt2-paragraph-style':  { knowId: 'writing-t2-academic-style', label: 'Writing · Task 2 · Văn phong học thuật' },
    'read-tfng-ynng':       { knowId: 'reading-p1-tfng',           label: 'Reading · Passage 1 · TFNG & YNNG' },
    'read-completion':      { knowId: 'reading-p1-completion',     label: 'Reading · Passage 1 · Completion' },
    'read-headings':        { knowId: 'reading-p2-headings',       label: 'Reading · Passage 2 · Matching Headings' },
    'read-features-info':   { knowId: 'reading-p2-features',       label: 'Reading · Passage 2 · Features & Info' },
    'read-mcq':             { knowId: 'reading-p3-mcq',            label: 'Reading · Passage 3 · MCQ 4 bẫy' },
    'read-endings':         { knowId: 'reading-p3-endings',        label: 'Reading · Passage 3 · Sentence Endings' },
    'speak-part1':          { knowId: 'speaking-p1-interview',     label: 'Speaking · Part 1 · Then-Change-Now' },
    'speak-pronunciation':  { knowId: 'speaking-p1-pronunciation', label: 'Speaking · Part 1 · 3 lỗi phát âm' },
    'speak-part2':          { knowId: 'speaking-p2-narrative',     label: 'Speaking · Part 2 · Narrative Arc' },
    'speak-part3':          { knowId: 'speaking-p3-discussion',    label: 'Speaking · Part 3 · Công thức A-R-E' },
    'list-part1':           { knowId: 'listening-p1-distractor',   label: 'Listening · Part 1 · Bẫy tự sửa' },
    'list-part2':           { knowId: 'listening-p2-maps',         label: 'Listening · Part 2 · Maps' },
    'list-part3':           { knowId: 'listening-p3-partly-agree', label: 'Listening · Part 3 · Partly Agreeing' },
    'list-part4':           { knowId: 'listening-p4-signposting',  label: 'Listening · Part 4 · Signposting' },
    'list-mcq-matching':    { knowId: 'listening-p4-mcq-matching', label: 'Listening · Part 4 · MCQ & Matching' },
    'gram-relative':        { knowId: 'grammar-relative',          label: 'Ngữ pháp: Mệnh đề quan hệ' },
    'gram-although-despite':{ knowId: 'grammar-concession',        label: 'Ngữ pháp: Mệnh đề nhượng bộ' },
    'gram-stative':         { knowId: 'grammar-stative',           label: 'Ngữ pháp: Động từ trạng thái' },
    'gram-passive':         { knowId: 'grammar-passive-maps',      label: 'Ngữ pháp: Bị động quá khứ & hiện tại' },
    'gram-hedging':         { knowId: 'grammar-hedging',           label: 'Ngữ pháp: Modals & Hedging' },
    'gram-usedto-would':    { knowId: 'grammar-usedto-would',      label: 'Ngữ pháp: Used to vs Would' },
    'gram-sva':             { knowId: 'grammar-sva',               label: 'Ngữ pháp: Hòa hợp Chủ - Vị' },
    'gram-present-tenses':  { knowId: 'grammar-present-tenses',    label: 'Ngữ pháp: Hiện tại đơn & tiếp diễn' },
    'gram-conditionals':    { knowId: 'grammar-conditionals',      label: 'Ngữ pháp: Câu điều kiện 1-2-3' },
    'gram-participle':      { knowId: 'grammar-participle',        label: 'Ngữ pháp: Mệnh đề phân từ' },
    'gram-articles':        { knowId: 'grammar-articles',          label: 'Ngữ pháp: Mạo từ a/an/the' },
    'gram-comparisons':     { knowId: 'grammar-comparison',        label: 'Ngữ pháp: So sánh nâng cao' },
    'gram-past-perfect':    { knowId: 'grammar-past-perfect',      label: 'Ngữ pháp: Quá khứ đơn vs HTHT' },
    'gram-gerund-inf':      { knowId: 'grammar-gerund-inf',        label: 'Ngữ pháp: Gerund vs To-V' },
    'gram-inversion-cleft': { knowId: 'grammar-inversion-cleft',   label: 'Ngữ pháp: Đảo ngữ & Câu chẻ' }
  };

  const SPEAKING_LINKED_KNOWLEDGE = {
    part1: ['speaking-p1-interview', 'grammar-usedto-would', 'speaking-p1-pronunciation'],
    part2: ['speaking-p2-narrative', 'grammar-past-perfect', 'speaking-p1-pronunciation'],
    part3: ['speaking-p3-discussion', 'grammar-hedging', 'grammar-concession']
  };

  // Enrich LESSONS in-place (Single Source of Truth) + build fast lookup by canonical & legacy IDs
  const KNOWLEDGE_BY_ID = new Map();
  LESSONS.forEach((l) => {
    const meta = KNOWLEDGE_META[l.id] || { knowId: l.id, label: cleanDash(l.title) };
    l.knowId = meta.knowId;
    l.shortLabel = meta.label;
    KNOWLEDGE_BY_ID.set(l.id, l);
    KNOWLEDGE_BY_ID.set(l.knowId, l);
  });

  function resolveKnowledge(idOrLegacy) {
    if (!idOrLegacy) return null;
    return KNOWLEDGE_BY_ID.get(idOrLegacy) || null;
  }

  function renderLinkedKnowledgeStrip(knowIds) {
    const items = (knowIds || []).map(resolveKnowledge).filter(Boolean);
    if (!items.length) return '';
    return `
      <div class="ctx-know-bar compact" aria-label="Kiến thức khớp đề">
        <span class="ctx-label">Khớp đề:</span>
        <div class="ctx-know-scroll">
          ${items.map((k) => {
            const short = k.shortLabel.replace(/^Writing · Task [12] · /, '').replace(/^Reading · Passage \d · /, '').replace(/^Listening · Part \d · /, '').replace(/^Speaking · Part \d · /, '').replace(/^Ngữ pháp:\s*/, 'NP: ');
            return `<button type="button" class="know-link-btn" data-open-know="${escHtml(k.knowId)}">${escHtml(short)}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  const OFFICIAL_PRACTICE_LINKS = [
    { badge: 'British Council', title: 'Academic Listening (Audio + Transcript + Key)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening' },
    { badge: 'British Council', title: 'Academic Reading & Mock Tests', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic' },
    { badge: 'British Council', title: 'IELTS Familiarisation Test (Thi máy thật)', url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test' },
    { badge: 'IDP Official', title: 'IDP 75 Free IELTS Practice Tests', url: 'https://ielts.idp.com/prepare/all-test-types/all-skills/practice-test' },
    { badge: 'DOL Tự học', title: 'Free IELTS Online Test (Linearthinking)', url: 'https://tuhoc.dolenglish.vn/luyen-thi-ielts/free-ielts-online-test' },
    { badge: 'STUDY4', title: 'Luyện từng Passage / Part Online', url: 'https://study4.com/' },
    { badge: 'IELTS Online', title: 'IELTS Online Tests Simulator', url: 'https://ieltsonlinetests.com/' }
  ];

  const IDEA_TOPIC_KEYWORDS = {
    education: 'education', 'tech-ai': 'technology', environment: 'environment',
    'work-remote': 'employment', health: 'health', transport: 'transport',
    culture: 'culture', hobbies: 'leisure', housing: 'housing',
    government: 'government', crime: 'crime', economy: 'economy',
    media: 'media', 'science-health': 'medicine', family: 'family'
  };

  // =========================================================================
  // 2. PERSISTENT STATE (localStorage + Dexie sync)
  // =========================================================================
  const STORAGE_KEY = 'ielts_core_companion_v1';

  function defaultExamDateStr() {
    const d = new Date(Date.now() + 90 * 86400000);
    return d.toISOString().slice(0, 10);
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          learnerName: p.learnerName || 'Học viên IELTS',
          examModule: p.examModule === 'General' ? 'General' : 'Academic',
          targetBand: p.targetBand || '6.5',
          examDate: p.examDate || defaultExamDateStr(),
          pinned: Array.isArray(p.pinned) ? p.pinned : [],
          savedVocab: Array.isArray(p.savedVocab) ? p.savedVocab : [],
          notes: p.notes && typeof p.notes === 'object' ? p.notes : {},
          checks: p.checks && typeof p.checks === 'object' ? p.checks : {},
          drafts: p.drafts && typeof p.drafts === 'object' ? p.drafts : {},
          masteredLessons: Array.isArray(p.masteredLessons) ? p.masteredLessons : [],
          lastWritingBands: p.lastWritingBands && typeof p.lastWritingBands === 'object' ? p.lastWritingBands : { wt1: null, wt2: null },
          fsrsCards: Array.isArray(p.fsrsCards) ? p.fsrsCards : [],
          mistakes: Array.isArray(p.mistakes) ? p.mistakes : [],
          skillChecks: p.skillChecks && typeof p.skillChecks === 'object' ? p.skillChecks : {},
          studyLogs: Array.isArray(p.studyLogs) ? p.studyLogs : [],
          mistakeStatus: p.mistakeStatus && typeof p.mistakeStatus === 'object' ? p.mistakeStatus : {},
          planning: p.planning && typeof p.planning === 'object' ? p.planning : {},
          assessment: p.assessment && typeof p.assessment === 'object' ? p.assessment : {},
          streak: Number(p.streak) || 1,
          lastVisit: p.lastVisit || ''
        };
      }
    } catch (_) {}
    return {
      learnerName: 'Học viên IELTS',
      examModule: 'Academic',
      targetBand: '6.5',
      examDate: defaultExamDateStr(),
      pinned: [],
      savedVocab: [],
      notes: {},
      checks: {},
      drafts: {},
      masteredLessons: [],
      lastWritingBands: { wt1: null, wt2: null },
      fsrsCards: [],
      mistakes: [],
      skillChecks: {},
      studyLogs: [],
      mistakeStatus: {},
      planning: {},
      assessment: {},
      streak: 1,
      lastVisit: ''
    };
  }

  let store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
    updateBadges();
  }

  // Runtime UI state
  const ui = {
    tab: 'home',              // home | practice | knowledge | progress
    homeQuery: '',
    // Tab 3: Knowledge (3 subtabs + strict 3-level drill-down)
    kSubTab: 'skills',        // skills | grammar | vocab
    kSkill: null,             // null | reading | writing | speaking | listening
    kPart: null,              // null | task1 | task2 | p1 | p2 | p3 | part1..part4
    kLessonId: null,          // null | lesson id
    kGrammarId: null,         // null | grammar lesson id
    kCurrGramId: null,        // null | curriculum-42 pillar 0 grammar id (g-tenses, g4, etc.)
    kdTab: 'quick',           // quick | sample | deep (3 bite-sized tabs inside Level 4!)
    progSubTab: 'overview',   // overview | roadmap | tools
    mistakeFilter: 'all',     // all | New | Practising | Retested
    sampleBand: '6.5',        // '5.0' | '6.5' | '8.0'
    // Tab 2: Practice & Grading
    pSubTab: 'writing',       // writing | speaking | microtest | scanner
    pWritingLessonId: 'wt1-dynamic',
    rubricLoading: false,
    rubricResult: null,
    ltLoading: false,
    ltResult: null,
    // Speaking Voice Lab
    speakLabPart: 'part1',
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
    wsRate: 1.0,
    // Scanner & Ideas
    scannerInput: '',
    scannerResultHtml: '',
    scannerFoundCount: 0,
    scannerReadingLoading: false,
    scannerReadingMeta: null,
    linearMode: false,
    activeIdeaTopic: IDEA_TOPICS[0].id,
    ideaCollocLoading: false,
    ideaLiveCollocs: {},
    // Vocab & FSRS
    vocabQuery: '',
    vocabLiveLoading: false,
    vocabLiveResult: null,
    vocabLiveError: '',
    dbCards: [],
    dueCards: [],
    mistakes: [],
    testLogs: [],
    customLessons: [],
    reviewMode: null,         // null | cloze | upgrade | sprint | shadow
    reviewQueue: [],
    reviewIdx: 0,
    reviewRevealed: false,
    reviewInput: '',
    reviewCheckState: '',
    sprintTimerId: null,
    sprintSec: 60,
    sprintPairs: [],
    sprintRightOrder: [],
    sprintLeftPick: null,
    sprintMatched: [],
    sprintMistakes: 0,
    sprintDone: false,
    activeVocab: null,
    voiceGender: 'female'
  };

  // DOM References
  const appMain = document.getElementById('appMain');
  const navButtons = Array.from(document.querySelectorAll('.nav-item'));
  const knowledgeBadge = document.getElementById('knowledgeBadge');

  // Vocab 360 Sheet DOM
  const vocabBackdrop = document.getElementById('vocabBackdrop');
  const sheetCloseBtn = document.getElementById('sheetCloseBtn');
  const sheetVocabWord = document.getElementById('sheetVocabWord');
  const sheetVocabIpa = document.getElementById('sheetVocabIpa');
  const sheetVocabBand = document.getElementById('sheetVocabBand');
  const sheetVocabTags = document.getElementById('sheetVocabTags');
  const sheetVocabVi = document.getElementById('sheetVocabVi');
  const sheetVocabSimple = document.getElementById('sheetVocabSimple');
  const sheetVocabEx = document.getElementById('sheetVocabEx');
  const sheetVocabCollocRow = document.getElementById('sheetVocabCollocRow');
  const sheetVocabCollocs = document.getElementById('sheetVocabCollocs');
  const sheetYouGlishLink = document.getElementById('sheetYouGlishLink');
  const sheetSkellLink = document.getElementById('sheetSkellLink');
  const sheetSpeakBtn = document.getElementById('sheetSpeakBtn');
  const sheetSaveBtn = document.getElementById('sheetSaveBtn');
  const sheetSaveLabel = document.getElementById('sheetSaveLabel');

  // Shared Knowledge Card Quick-View Bottom Sheet DOM
  const knowledgeBackdrop = document.getElementById('knowledgeBackdrop');
  const ksCloseBtn = document.getElementById('ksCloseBtn');
  const ksPath = document.getElementById('ksPath');
  const ksTitle = document.getElementById('ksTitle');
  const ksIdTag = document.getElementById('ksIdTag');
  const ksBody = document.getElementById('ksBody');
  const ksCopyBtn = document.getElementById('ksCopyBtn');
  const ksOpenFullBtn = document.getElementById('ksOpenFullBtn');
  let activeQuickKnow = null;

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
      .replace(/\s*—\s*/g, ': ')
      .replace(/—/g, ', ');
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label || 'Đã sao chép')).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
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
    const utter = new SpeechSynthesisUtterance(String(text || '').replace(/\s*\/\s*/g, ', '));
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

  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (store.lastVisit === today) return;
    if (store.lastVisit) {
      const diff = Math.round((new Date(today) - new Date(store.lastVisit)) / 86400000);
      store.streak = diff === 1 ? (store.streak + 1) : 1;
    } else {
      store.streak = 1;
    }
    store.lastVisit = today;
    saveStore();
  }

  // =========================================================================
  // 4. VOCAB AUTO-HIGHLIGHT & 360 BOTTOM DRAWER
  // =========================================================================
  const vocabLookup = new Map();
  const vocabTerms = [];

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
  vocabTerms.sort((a, b) => b.length - a.length);
  const vocabRegex = new RegExp('\\b(' + vocabTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi');
  const ACADEMIC_SUFFIX_RE = /(tion|sion|ment|ity|ance|ence|ive|ous|able|ible|ize|ise|logy|ship|ward|ated|ising|izing)$/i;

  function highlightKnownVocab(text) {
    const safe = escHtml(text);
    return safe.replace(vocabRegex, (match) => {
      const key = match.toLowerCase();
      return `<button type="button" class="vocab-hit" data-vocab-key="${escHtml(key)}">${match}</button>`;
    });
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
      if (BASIC_WORDS_45.has(lower)) return word;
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

  function openVocabSheet(vocabObj) {
    lastFocusedEl = document.activeElement;
    ui.activeVocab = vocabObj;
    const word = vocabObj.base || vocabObj.w || vocabObj.word || '';
    const isAwl = Boolean(vocabObj.isAWL || (LIVE_API && LIVE_API.isAWLWord(word)));
    const isAcl = Boolean(vocabObj.isACL || (LIVE_API && LIVE_API.isACLCollocation(word)));

    sheetVocabWord.textContent = word;
    sheetVocabIpa.textContent = [vocabObj.ipa, vocabObj.pos ? `(${vocabObj.pos})` : ''].filter(Boolean).join(' ');
    sheetVocabBand.textContent = vocabObj.cefr ? `${vocabObj.cefr} / Band ${vocabObj.band || '6.0+'}` : `Band ${vocabObj.band || '6.0+'}`;
    sheetVocabTags.innerHTML = [
      isAwl ? '<span class="tag-navy">AWL 570</span>' : '',
      isAcl ? '<span class="tag-crimson">ACL Collocation</span>' : ''
    ].join('');

    sheetVocabVi.textContent = cleanDash(vocabObj.vi || '');
    sheetVocabSimple.textContent = cleanDash(vocabObj.simple45 || 'Từ học thuật chuyên dụng');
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

    const saved = isTermSaved(word);
    sheetSaveLabel.textContent = saved ? 'Đã lưu trong FSRS' : 'Lưu vào FSRS';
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
        vi: 'Không có kết nối mạng. Bạn vẫn có thể nghe đọc máy và lưu vào FSRS.',
        simple45: 'Đoán nghĩa theo ngữ cảnh',
        ex: `Highlighted word: "${word}".`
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
        sheetSaveLabel.textContent = 'Lưu vào FSRS';
        if (removed) showToast(`Đã xóa "${removed.base}" khỏi FSRS`, () => saveVocabEntry(removed));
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
        sheetSaveLabel.textContent = 'Đã lưu trong FSRS';
        showToast(`Đã lưu "${word}" vào hàng đợi FSRS`);
      });
    }
  });

  // =========================================================================
  // 4A. MARKDOWN RENDERER FOR 42-MODULE DEEP CURRICULUM & CHECKLISTS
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
      if (!trim) {
        flushLists();
        flushTable();
        continue;
      }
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

  function getDeepCurriculumLessons(knowId) {
    if (!CURR42 || !knowId) return [];
    const ids = CURR42.KNOW_TO_CURR[knowId] || (CURR42.byId[knowId] ? [knowId] : []);
    return ids.map((id) => CURR42.byId[id]).filter(Boolean);
  }

  // Split a long Markdown lesson into clean bite-sized collapsible section cards!
  function splitMarkdownIntoCards(md) {
    if (!md) return [];
    const lines = cleanDash(md).split('\n');
    const sections = [];
    let current = null;

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      // Top-level bullet with bold title (* **Heading:** ...) or ### Heading
      const bulletHead = line.match(/^\*\s+\*\*([^*]{3,75})\*\*:?\s*(.*)$/);
      const mdHead = line.match(/^#{2,4}\s+(.+)$/);
      if (bulletHead) {
        if (current) sections.push(current);
        const title = bulletHead[1].replace(/[:：]\s*$/, '').trim();
        const rest = bulletHead[2] ? [bulletHead[2]] : [];
        current = { title, lines: rest };
      } else if (mdHead) {
        if (current) sections.push(current);
        current = { title: mdHead[1].replace(/\*\*/g, '').trim(), lines: [] };
      } else if (current) {
        current.lines.push(line);
      } else if (line.trim()) {
        current = { title: 'Tổng quan nhanh', lines: [line] };
      }
    }
    if (current) sections.push(current);
    return sections.filter((s) => s.title || s.lines.join('').trim());
  }

  function renderBiteSizedMarkdown(md, openFirst) {
    const cards = splitMarkdownIntoCards(md);
    if (cards.length <= 1) return renderMarkdown(md);
    return `
      <div class="accordion-stack">
        ${cards.map((c, idx) => {
          const isAnswer = /đáp án|giải thích|mini check/i.test(c.title);
          const shouldOpen = Boolean(openFirst && idx === 0 && !isAnswer);
          return `
            <details class="deep-md-details" ${shouldOpen ? 'open' : ''}>
              <summary class="deep-md-summary ${isAnswer ? 'is-answer' : ''}">
                <span>${escHtml(c.title)}</span>
                <span class="helper-text">${isAnswer ? 'Xem đáp án' : 'Mở'}</span>
              </summary>
              <div class="deep-md-inner">
                ${renderMarkdown(c.lines.join('\n'))}
              </div>
            </details>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderDeepCurriculumBlocks(knowId) {
    const items = getDeepCurriculumLessons(knowId);
    if (!items.length) return '<div class="empty-box"><div class="item-title">Đang cập nhật giáo án sâu</div></div>';
    return items.map((item) => `
      <div style="margin-bottom:14px;">
        <p class="helper-text" style="margin-bottom:8px;"><strong>${escHtml(item.title)}</strong> (chạm từng mục nhỏ bên dưới để đọc, không bị ngợp chữ)</p>
        ${renderBiteSizedMarkdown(item.fullMd, true)}
      </div>
    `).join('');
  }

  function renderSkillChecklistBlock(skillKey) {
    if (!CURR42 || !CURR42.skillChecklists || !CURR42.skillChecklists[skillKey]) return '';
    const ck = CURR42.skillChecklists[skillKey];
    const items = ck.items || [];
    const checkedArr = Array.isArray(store.skillChecks[skillKey]) ? store.skillChecks[skillKey] : [];
    return `
      <details class="deep-md-details" style="margin-top:14px;">
        <summary class="deep-md-summary">
          <span>${escHtml(ck.title)} (${checkedArr.length}/${items.length})</span>
          <span class="helper-text">Tự soát</span>
        </summary>
        <div class="deep-md-inner">
          <div class="check-list" style="margin-bottom:12px;">
            ${items.map((txt, idx) => `
              <label class="check-row">
                <input type="checkbox" data-skill-chk="${escHtml(skillKey)}" data-chk-idx="${idx}" ${checkedArr.includes(idx) ? 'checked' : ''}>
                <span>${escHtml(txt)}</span>
              </label>
            `).join('')}
          </div>
          ${ck.extraMd ? `
            <details class="deep-md-details">
              <summary class="deep-md-summary">
                <span>Công cụ &amp; Quy trình chuyên sâu (${escHtml(skillKey.toUpperCase())})</span>
                <span class="helper-text">Xem</span>
              </summary>
              <div class="deep-md-inner">${renderMarkdown(ck.extraMd)}</div>
            </details>
          ` : ''}
        </div>
      </details>
    `;
  }

  // =========================================================================
  // 4B. SHARED KNOWLEDGE CARD BOTTOM SHEET: openKnowledgeCardSheet(knowId)
  //     Non-destructive overlay so learner keeps all draft/test state!
  // =========================================================================
  function openKnowledgeCardSheet(knowId) {
    const lesson = resolveKnowledge(knowId);
    if (!lesson) {
      showToast('Không tìm thấy thẻ kiến thức tương ứng');
      return;
    }
    activeQuickKnow = lesson;
    const steps = extractThreeSteps(lesson);
    const pairs = extractContrastPairs(lesson);
    const mp = BAND_MORPH_SAMPLES[lesson.id];
    const sample65 = (mp && mp['6.5'] && mp['6.5'].text) || (lesson.sample && lesson.sample.text) || '';
    const samplePreview = String(sample65).split(/\n\s*\n/).slice(0, 2).join('\n\n');

    ksPath.textContent = lesson.shortLabel || cleanDash(lesson.badge || 'Kiến thức IELTS');
    ksTitle.textContent = cleanDash(lesson.title);
    ksIdTag.textContent = lesson.knowId;

    ksBody.innerHTML = `
      <div class="ks-block">
        <div class="item-title" style="margin-bottom:8px;">Công thức 3 bước</div>
        <ol class="step3-list">
          ${steps.map((st, idx) => `
            <li class="step3-item">
              <span class="step3-num">${idx + 1}</span>
              <div class="step3-body">
                <div class="item-title">${escHtml(st.title)}</div>
                <p class="step3-text">${escHtml(st.body)}</p>
              </div>
            </li>
          `).join('')}
        </ol>
      </div>

      <div class="ks-block">
        <div class="item-title" style="margin-bottom:8px;">Cặp lỗi Sai sang Đúng</div>
        <div class="contrast-pair">
          ${pairs.map((p) => `
            <div class="contrast-row bad"><span class="contrast-label">Sai:</span> ${escHtml(p.bad)}</div>
            <div class="contrast-row good"><span class="contrast-label">Đúng:</span> ${escHtml(p.good)}</div>
          `).join('')}
        </div>
      </div>

      <div class="ks-block">
        <div class="item-title" style="margin-bottom:6px;">Câu mẫu Band 6.5</div>
        <div class="reading-serif">${highlightKnownVocab(String(sample65).split(/\n\s*\n/)[0] || '').replace(/\n/g, '<br>')}</div>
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
    if (!activeQuickKnow) return;
    const txt = extractThreeSteps(activeQuickKnow).map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join('\n');
    copyText(txt, 'Đã sao chép công thức 3 bước');
  });
  ksOpenFullBtn.addEventListener('click', () => {
    if (!activeQuickKnow) return;
    const id = activeQuickKnow.id;
    closeKnowledgeCardSheet();
    ui.mtActive = null;
    stopMtTimer();
    openLessonDirectly(id);
  });

  // Settings Modal (Target Band & Exam Date)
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
      else if (settingsBackdrop.classList.contains('open')) closeSettingsModal();
    }
  });

  // =========================================================================
  // 5. DEXIE SYNC & FUSE.JS SEARCH INDEX
  // =========================================================================
  function syncLocalFsrsAndMistakes() {
    store.fsrsCards = (ui.dbCards || []).map((c) => ({
      id: c.id, word: c.word || c.base, ipa: c.ipa || '', band: c.band || '6.0+',
      cefr: c.cefr || '', vi: c.vi || '', simple45: c.simple45 || '', ex: c.ex || '',
      audio: c.audio || '', due: c.due || Date.now(), stability: c.stability || 0,
      difficulty: c.difficulty || 5, reps: c.reps || 0, state: c.state || 0
    }));
    store.mistakes = (ui.mistakes || []).slice(0, 60);
    saveStore();
  }

  async function pushManualMistake(entry) {
    if (!entry) return;
    const know = resolveKnowledge(entry.lessonId);
    const normalized = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      skill: entry.skill || 'writing',
      category: entry.category || 'Lỗi ngữ pháp',
      lessonId: know ? know.knowId : (entry.lessonId || 'grammar-sva'),
      original: String(entry.original || '').slice(0, 120),
      fix: String(entry.fix || '').slice(0, 120),
      rule: String(entry.rule || '').slice(0, 220),
      count: 1,
      lastSeen: Date.now()
    };
    if (DB && DB.isAvailable) {
      await DB.logMistake(normalized);
      await refreshDbState(false);
    } else {
      const existing = ui.mistakes.find((m) => m.original === normalized.original && m.category === normalized.category);
      if (existing) { existing.count = (existing.count || 1) + 1; existing.lastSeen = Date.now(); }
      else ui.mistakes.unshift(normalized);
      syncLocalFsrsAndMistakes();
    }
    showToast(`Đã đẩy "${normalized.category}" vào Sổ Lỗi Cá Nhân`);
  }

  async function refreshDbState(shouldRender) {
    if (!DB || !DB.isAvailable) {
      if (store.fsrsCards && store.fsrsCards.length) {
        ui.dbCards = store.fsrsCards;
        ui.dueCards = ui.dbCards.filter((c) => (c.due || 0) <= Date.now());
      }
      if (store.mistakes && store.mistakes.length) ui.mistakes = store.mistakes;
      return;
    }
    const [all, due, mistakes, logs, customs] = await Promise.all([
      DB.getAllVocabCards(),
      DB.getDueCards(Date.now()),
      DB.getMistakes(40),
      DB.getTestLogs(30),
      DB.getAllCustomLessons()
    ]);
    ui.dbCards = all || [];
    ui.dueCards = due || [];
    ui.mistakes = mistakes || [];
    ui.testLogs = logs || [];
    ui.customLessons = customs || [];
    store.savedVocab = ui.dbCards.map((c) => ({
      id: c.id, base: c.word, ipa: c.ipa || '', band: c.band || '6.0+',
      cefr: c.cefr || '', isAWL: Boolean(c.isAWL), isACL: Boolean(c.isACL),
      vi: c.vi || '', simple45: c.simple45 || '', ex: c.ex || '', audio: c.audio || '',
      due: c.due, reps: c.reps || 0
    }));
    syncLocalFsrsAndMistakes();
    if (shouldRender) render();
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
      await refreshDbState(true);
    } else {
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
      await refreshDbState(true);
    } else {
      render();
    }
    return removed;
  }

  function findLessonById(id) {
    return resolveKnowledge(id);
  }

  function findLessonRoute(lessonId) {
    const l = resolveKnowledge(lessonId);
    if (!l) return null;
    if (l.category === 'grammar') return { subTab: 'grammar', grammarId: l.id };
    for (let s = 0; s < SKILL_TREE.length; s += 1) {
      const sk = SKILL_TREE[s];
      for (let p = 0; p < sk.parts.length; p += 1) {
        if (sk.parts[p].lessonIds.includes(l.id)) {
          return { subTab: 'skills', skill: sk.id, part: sk.parts[p].id, lessonId: l.id };
        }
      }
    }
    return null;
  }

  function openLessonDirectly(lessonId) {
    const route = findLessonRoute(lessonId);
    if (!route) return;
    switchTab('knowledge', false);
    if (route.subTab === 'grammar') {
      ui.kSubTab = 'grammar';
      ui.kGrammarId = route.grammarId;
    } else {
      ui.kSubTab = 'skills';
      ui.kSkill = route.skill;
      ui.kPart = route.part;
      ui.kLessonId = route.lessonId;
    }
    ui.sampleBand = '6.5';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const searchDocs = LESSONS.map((l) => ({
    id: l.id,
    title: cleanDash(l.title),
    sub: cleanDash(l.subtitle),
    cat: l.category,
    titleNorm: normalizeText(l.title),
    kwNorm: normalizeText(`${l.subtitle} ${(l.keywords || []).join(' ')} ${l.core.essence}`)
  }));

  const lessonFuse = typeof window.Fuse === 'function'
    ? new window.Fuse(searchDocs, {
        threshold: 0.34,
        ignoreLocation: true,
        keys: [
          { name: 'titleNorm', weight: 0.6 },
          { name: 'kwNorm', weight: 0.4 }
        ]
      })
    : null;

  function searchLessons(query) {
    const q = normalizeText(query);
    if (!q) return [];
    if (lessonFuse) {
      return lessonFuse.search(q).slice(0, 6).map((r) => r.item);
    }
    return searchDocs.filter((d) => d.titleNorm.includes(q) || d.kwNorm.includes(q)).slice(0, 6);
  }

  // =========================================================================
  // 6. LIVE EXAM COUNTDOWN (1-SECOND TICKER, NO FULL RE-RENDER)
  // =========================================================================
  function getCountdownParts() {
    const targetMs = new Date(`${store.examDate || defaultExamDateStr()}T09:00:00`).getTime();
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return {
      d: String(days).padStart(2, '0'),
      h: String(hours).padStart(2, '0'),
      m: String(mins).padStart(2, '0'),
      s: String(secs).padStart(2, '0')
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

  function getSkillProgress(skillObj) {
    const allIds = skillObj.parts.flatMap((p) => p.lessonIds);
    const done = allIds.filter((id) => store.masteredLessons.includes(id)).length;
    const total = allIds.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  // =========================================================================
  // 7. TAB NAVIGATION
  // =========================================================================
  function switchTab(target, shouldRender) {
    stopSpeech();
    stopExamTimer();
    stopSprintTimer();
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
        ui.kLessonId = null;
        ui.kGrammarId = null;
      }
      switchTab(target, true);
    });
  });

  // =========================================================================
  // 8. RENDER ROUTER
  // =========================================================================
  function render() {
    if (ui.tab === 'home') renderHomeTab();
    else if (ui.tab === 'practice') renderPracticeTab();
    else if (ui.tab === 'knowledge') renderKnowledgeTab();
    else if (ui.tab === 'progress') renderProgressTab();
  }

  // =========================================================================
  // TAB 1: TRANG CHU (MOBILE-FIRST EXAM DASHBOARD)
  // =========================================================================
  function renderHomeTab() {
    const initial = (store.learnerName || 'H').trim().charAt(0).toUpperCase();
    const dueCount = ui.dueCards.length;
    const mistakeCount = ui.mistakes.length;
    const cd = getCountdownParts();
    const q = ui.homeQuery.trim();
    const searchHits = q ? searchLessons(q) : [];
    const looksEnglish = /^[a-zA-Z][a-zA-Z\s'-]{1,28}$/.test(q);

    appMain.innerHTML = `
      <header class="home-topbar">
        <button type="button" class="user-profile-btn" id="openSettingsFromProfile" aria-label="Cài đặt hồ sơ và mục tiêu">
          <span class="avatar-circle" aria-hidden="true">${escHtml(initial)}</span>
          <div class="user-meta">
            <div class="user-name">${escHtml(store.learnerName)}</div>
            <div class="helper-text">Mục tiêu Band ${escHtml(store.targetBand)}</div>
          </div>
        </button>
        <div class="topbar-right">
          <button type="button" class="mode-crimson-btn" id="toggleExamModuleBtn" aria-label="Chuyển đổi IELTS Academic và General">
            IELTS ${escHtml(store.examModule)}
          </button>
          <button type="button" class="icon-btn" id="homeBellBtn" aria-label="Mở thẻ FSRS đến hạn ôn hôm nay">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            ${dueCount > 0 ? `<span class="bell-badge">${dueCount > 99 ? '99+' : dueCount}</span>` : ''}
          </button>
        </div>
      </header>

      <section class="hero-block" aria-label="Tìm kiếm nhanh">
        <h1 class="page-title">Luyện thi <span class="text-crimson">IELTS</span> đúng trọng tâm</h1>
        <p class="helper-text">Tra từ 360 độ hoặc tìm nhanh dạng đề trong 2 giây.</p>
        <form id="homeSearchForm" class="search-form" role="search">
          <label for="homeSearchInput" class="sr-only">Tìm từ vựng tiếng Anh hoặc dạng đề IELTS</label>
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input id="homeSearchInput" class="search-input" type="search" autocomplete="off" value="${escHtml(ui.homeQuery)}" placeholder="Tra từ tiếng Anh, Maps, Process...">
          ${q ? `<button type="button" class="search-clear-btn" id="clearHomeSearchBtn" aria-label="Xóa từ khóa">×</button>` : ''}
        </form>
        ${q ? `
          <div class="search-results-box">
            ${looksEnglish ? `
              <button type="button" class="search-result-row live-row" data-lookup-word="${escHtml(q)}">
                <div>
                  <div class="item-title">Tra từ điển 360°: "${escHtml(q)}"</div>
                  <div class="helper-text">Xem IPA, phát âm bản xứ, Collocation, YouGlish và lưu FSRS</div>
                </div>
                <span class="tag-crimson">Mở ngay</span>
              </button>
            ` : ''}
            ${searchHits.map((h) => `
              <button type="button" class="search-result-row" data-jump-lesson="${escHtml(h.id)}">
                <div>
                  <div class="item-title">${escHtml(h.title)}</div>
                  <div class="helper-text">${escHtml(h.sub)}</div>
                </div>
                <span class="helper-text">Xem</span>
              </button>
            `).join('')}
            ${!looksEnglish && !searchHits.length ? `
              <div class="search-result-row">
                <div class="helper-text">Không thấy bài khớp "${escHtml(q)}". Thử gõ Maps, Static, Process hoặc một từ tiếng Anh.</div>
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Bốn kỹ năng IELTS</h2>
          <span class="helper-text">Chuỗi ${store.streak} ngày</span>
        </div>
      </div>

      <section class="skills-2x2" aria-label="Bốn kỹ năng IELTS">
        ${SKILL_TREE.map((sk) => {
          const prog = getSkillProgress(sk);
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
        <h2 class="section-title">Hành động nhanh</h2>
      </div>

      <div class="action-stack">
        <div class="action-row-card tint-navy">
          <div class="action-row-copy">
            <h3 class="item-title">Phòng Chấm Bài Chuẩn Hội Đồng</h3>
            <p class="helper-text">Writing 4 tiêu chí, Speaking Lab, Micro-Test</p>
          </div>
          <button type="button" class="btn-sm navy" id="homeGoGradeBtn">Chấm ngay</button>
        </div>

        <div class="action-row-card tint-crimson">
          <div class="action-row-copy">
            <h3 class="item-title">Ôn Từ FSRS &amp; Sổ Lỗi</h3>
            <p class="helper-text">${dueCount} thẻ đến hạn · ${mistakeCount} lỗi cần vá</p>
          </div>
          <button type="button" class="btn-sm crimson" id="homeGoFsrsBtn">Ôn ngay</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 3: KIEN THUC (3 SUBTABS + STRICT 3-LEVEL SKILL/PART/TYPE DRILL-DOWN)
  // =========================================================================
  function extractThreeSteps(lesson) {
    const stripNum = (s) => cleanDash(s).replace(/^(?:Bước\s*\d+\s*:\s*|\d+\.\s*)/i, '').trim();
    const tpls = Array.isArray(lesson.templates) ? lesson.templates : [];
    if (tpls.length >= 3) {
      return tpls.slice(0, 3).map((t) => ({
        title: stripNum(t.part),
        body: cleanDash(t.text.split('\n')[0] || t.note || '')
      }));
    }
    const steps = [];
    if (lesson.core && lesson.core.essence) {
      steps.push({ title: 'Xác định bản chất', body: cleanDash(lesson.core.essence) });
    }
    tpls.forEach((t) => {
      if (steps.length < 3) {
        steps.push({ title: stripNum(t.part), body: cleanDash(t.text.split('\n')[0] || t.note) });
      }
    });
    if (steps.length < 3 && lesson.grammar && lesson.grammar.tense) {
      steps.push({ title: 'Áp dụng thì và cấu trúc', body: cleanDash(lesson.grammar.tense) });
    }
    return steps.slice(0, 3);
  }

  function extractContrastPairs(lesson) {
    const curated = CONTRAST_PAIRS[lesson.id];
    if (Array.isArray(curated) && curated.length) {
      return curated.slice(0, 2);
    }
    // Cleanly derive Sai -> Dung from lesson traps
    const traps = (lesson.core && lesson.core.traps) || [];
    return traps.slice(0, 2).map((raw) => {
      const cleaned = cleanDash(raw);
      const parts = cleaned.split('→');
      if (parts.length >= 2) {
        return { bad: parts[0].trim(), good: parts.slice(1).join(', ').trim(), why: '' };
      }
      return { bad: cleaned, good: (lesson.core.checklist && cleanDash(lesson.core.checklist[0])) || 'Áp dụng đúng cấu trúc chuẩn ở trên.', why: '' };
    });
  }

  function renderLevel4KnowledgeCard(lesson, breadcrumbHtml) {
    const isDone = store.masteredLessons.includes(lesson.id);
    const steps = extractThreeSteps(lesson);
    const pairs = extractContrastPairs(lesson).slice(0, 1);
    const visual = VISUALS[lesson.id];
    const morphPack = BAND_MORPH_SAMPLES[lesson.id];
    const activeBand = morphPack && morphPack[ui.sampleBand] ? ui.sampleBand : '6.5';
    const sampleText = (morphPack && morphPack[activeBand] && morphPack[activeBand].text) || (lesson.sample && lesson.sample.text) || '';
    const sampleWhy = (morphPack && morphPack[activeBand] && morphPack[activeBand].why) ||
      (ui.sampleBand === '5.0'
        ? 'Band 5.0: câu đơn, lặp từ cơ bản.'
        : ui.sampleBand === '8.0'
          ? 'Band 8.0: Collocation tự nhiên, câu phức sắc nét.'
          : 'Band 6.5: rõ cấu trúc, đủ dẫn chứng, dễ nhớ.');
    const sliderIdx = ui.sampleBand === '5.0' ? 0 : ui.sampleBand === '8.0' ? 2 : 1;
    const paras = String(sampleText).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const tab = ui.kdTab || 'quick';
    const hasDeep = getDeepCurriculumLessons(lesson.knowId).length > 0;

    let tabBody = '';
    if (tab === 'quick') {
      tabBody = `
        <section class="kd-section">
          <div class="kd-sec-head">
            <h3 class="section-title">Công thức 3 bước</h3>
            <button type="button" class="btn-sm soft" id="copyFormula3Btn">Sao chép</button>
          </div>
          <ol class="step3-list">
            ${steps.map((st, idx) => `
              <li class="step3-item">
                <span class="step3-num">${idx + 1}</span>
                <div class="step3-body">
                  <div class="item-title">${escHtml(st.title)}</div>
                  <p class="step3-text clamp-2">${escHtml(st.body)}</p>
                </div>
              </li>
            `).join('')}
          </ol>
          ${visual ? `<div class="visual-svg-wrap">${visual.svg}</div>` : ''}
        </section>

        <section class="kd-section">
          <h3 class="section-title" style="margin-bottom:8px;">Lỗi hay mất điểm nhất</h3>
          <div class="contrast-pair">
            ${pairs.map((p) => `
              <div class="contrast-row bad"><span class="contrast-label">Sai:</span> ${escHtml(p.bad)}</div>
              <div class="contrast-row good"><span class="contrast-label">Đúng:</span> ${escHtml(p.good)}</div>
            `).join('')}
          </div>
        </section>
      `;
    } else if (tab === 'sample') {
      tabBody = `
        <section class="kd-section">
          <div class="band-switcher" role="tablist" aria-label="Chọn mức Band bài mẫu">
            <button type="button" class="band-btn ${ui.sampleBand === '5.0' ? 'active' : ''}" data-band-pick="5.0">Band 5.0</button>
            <button type="button" class="band-btn ${ui.sampleBand === '6.5' ? 'active' : ''}" data-band-pick="6.5">Band 6.5</button>
            <button type="button" class="band-btn ${ui.sampleBand === '8.0' ? 'active' : ''}" data-band-pick="8.0">Band 8.0</button>
          </div>
          <input type="range" id="kdBandSlider" class="band-slider" min="0" max="2" step="1" value="${sliderIdx}" aria-label="Trượt đổi Band">
          <p class="helper-text">${escHtml(sampleWhy)}</p>

          <div class="sample-prose">
            ${paras.map((p) => `<p class="reading-serif">${highlightKnownVocab(p)}</p>`).join('')}
          </div>
          <div class="btn-row">
            <button type="button" class="btn-sm navy" id="kdSpeak10Btn">Nghe 1.0x</button>
            <button type="button" class="btn-sm soft" id="kdSpeak085Btn">Chậm 0.85x</button>
            <button type="button" class="btn-sm outline" id="kdStopSpeakBtn">Dừng</button>
          </div>
        </section>
      `;
    } else {
      tabBody = `
        <section class="kd-section">
          ${renderDeepCurriculumBlocks(lesson.knowId)}
        </section>
      `;
    }

    return `
      ${breadcrumbHtml}
      <div class="knowledge-detail">
        <div>
          <h2 class="page-title">${escHtml(lesson.title)}</h2>
          <p class="helper-text clamp-1" style="margin-top:4px;">${escHtml(lesson.subtitle)}</p>
        </div>

        <div class="top-subtabs" style="margin:0;" role="tablist" aria-label="Chia nhỏ nội dung bài học">
          <button type="button" class="subtab-btn ${tab === 'quick' ? 'active' : ''}" data-kd-tab="quick">1. Tóm tắt</button>
          <button type="button" class="subtab-btn ${tab === 'sample' ? 'active' : ''}" data-kd-tab="sample">2. Bài mẫu</button>
          <button type="button" class="subtab-btn ${tab === 'deep' ? 'active' : ''}" data-kd-tab="deep">${hasDeep ? '3. Sâu & Bài tập' : '3. Ghi chú'}</button>
        </div>

        ${tabBody}

        <div class="kd-bottom-actions">
          <button type="button" class="${isDone ? 'btn-secondary' : 'btn-outline'}" id="kdToggleDoneBtn" data-done-id="${escHtml(lesson.id)}">
            ${isDone ? 'Đã học xong' : 'Đánh dấu đã học'}
          </button>
          <button type="button" class="btn-crimson" id="kdPracticeNowBtn" data-practice-id="${escHtml(lesson.id)}">
            Thực hành ngay
          </button>
        </div>
      </div>
    `;
  }

  function renderKnowledgeSkillsSubtab() {
    // LEVEL 1: ONLY 4 SKILL CARDS
    if (!ui.kSkill) {
      return `
        <div class="skills-2x2">
          ${SKILL_TREE.map((sk) => {
            const prog = getSkillProgress(sk);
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

    const skillObj = SKILL_TREE.find((s) => s.id === ui.kSkill);
    if (!skillObj) { ui.kSkill = null; return renderKnowledgeSkillsSubtab(); }

    // LEVEL 2: ONLY PARTS OF SELECTED SKILL
    if (!ui.kPart) {
      return `
        <nav class="breadcrumb-nav" aria-label="Đường dẫn kiến thức">
          <button type="button" class="bc-link" data-bc-level="root">Kỹ năng</button>
          <span class="bc-sep" aria-hidden="true">/</span>
          <span class="bc-current">${escHtml(skillObj.name)}</span>
        </nav>
        <div class="section-head">
          <h2 class="section-title">Chọn phần thi ${escHtml(skillObj.name)}</h2>
          <p class="helper-text">Mỗi phần chỉ hiển thị đúng các dạng đề thuộc phần đó.</p>
        </div>
        <div class="clean-list">
          ${skillObj.parts.map((pt) => {
            const done = pt.lessonIds.filter((id) => store.masteredLessons.includes(id)).length;
            return `
              <button type="button" class="clean-list-item" data-k-part="${escHtml(pt.id)}">
                <div class="clean-list-main">
                  <div class="item-title">${escHtml(pt.name)}</div>
                  <p class="helper-text">${escHtml(pt.desc)}</p>
                </div>
                <span class="corner-tag ${skillObj.color}">${done}/${pt.lessonIds.length} dạng</span>
              </button>
            `;
          }).join('')}
        </div>
        ${renderSkillChecklistBlock(skillObj.id)}
      `;
    }

    const partObj = skillObj.parts.find((p) => p.id === ui.kPart);
    if (!partObj) { ui.kPart = null; return renderKnowledgeSkillsSubtab(); }

    // LEVEL 3: ONLY QUESTION TYPES OF SELECTED PART
    if (!ui.kLessonId) {
      const partLessons = partObj.lessonIds.map(findLessonById).filter(Boolean);
      return `
        <nav class="breadcrumb-nav" aria-label="Đường dẫn kiến thức">
          <button type="button" class="bc-link" data-bc-level="root">Kỹ năng</button>
          <span class="bc-sep" aria-hidden="true">/</span>
          <button type="button" class="bc-link" data-bc-level="skill">${escHtml(skillObj.name)}</button>
          <span class="bc-sep" aria-hidden="true">/</span>
          <span class="bc-current">${escHtml(partObj.name)}</span>
        </nav>
        <div class="section-head">
          <h2 class="section-title">${escHtml(skillObj.name)}: ${escHtml(partObj.name)}</h2>
          <p class="helper-text">Chọn 1 dạng đề để xem công thức 3 bước, lỗi sai và bài mẫu theo Band.</p>
        </div>
        <div class="clean-list">
          ${partLessons.map((l) => {
            const done = store.masteredLessons.includes(l.id);
            return `
              <button type="button" class="clean-list-item" data-k-lesson="${escHtml(l.id)}">
                <div class="clean-list-main">
                  <div class="item-title">${escHtml(l.title)}</div>
                  <p class="helper-text clamp-1">${escHtml(l.subtitle)}</p>
                </div>
                ${done ? '<span class="done-mark">Đã học</span>' : '<span class="helper-text">Mở</span>'}
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    // LEVEL 4: COMPACT KNOWLEDGE CARD
    const lesson = findLessonById(ui.kLessonId);
    if (!lesson) { ui.kLessonId = null; return renderKnowledgeSkillsSubtab(); }

    const bc = `
      <nav class="breadcrumb-nav" aria-label="Đường dẫn kiến thức">
        <button type="button" class="bc-link" data-bc-level="root">Kỹ năng</button>
        <span class="bc-sep" aria-hidden="true">/</span>
        <button type="button" class="bc-link" data-bc-level="skill">${escHtml(skillObj.name)}</button>
        <span class="bc-sep" aria-hidden="true">/</span>
        <button type="button" class="bc-link" data-bc-level="part">${escHtml(partObj.name)}</button>
        <span class="bc-sep" aria-hidden="true">/</span>
        <span class="bc-current">${escHtml(lesson.title.split('(')[0].trim())}</span>
      </nav>
    `;
    return renderLevel4KnowledgeCard(lesson, bc);
  }

  function renderKnowledgeGrammarSubtab() {
    // 1. If viewing a Pillar 0 deep curriculum grammar lesson (Bài 1..15)
    if (ui.kCurrGramId && CURR42 && CURR42.byId[ui.kCurrGramId]) {
      const g = CURR42.byId[ui.kCurrGramId];
      const isDone = store.masteredLessons.includes(g.id);
      const tab = ui.kdTab === 'deep' ? 'deep' : 'quick';
      return `
        <nav class="breadcrumb-nav" aria-label="Đường dẫn ngữ pháp">
          <button type="button" class="bc-link" id="backGrammarListBtn">Ngữ pháp lõi</button>
          <span class="bc-sep" aria-hidden="true">/</span>
          <span class="bc-current">Bài ${g.num}</span>
        </nav>
        <div class="knowledge-detail">
          <div>
            <h2 class="page-title">${escHtml(g.title)}</h2>
            <p class="helper-text clamp-1" style="margin-top:4px;">${escHtml(g.sub || '')}</p>
          </div>
          <div class="top-subtabs" style="grid-template-columns:1fr 1fr;margin:0;">
            <button type="button" class="subtab-btn ${tab === 'quick' ? 'active' : ''}" data-kd-tab="quick">1. Tóm tắt nhanh</button>
            <button type="button" class="subtab-btn ${tab === 'deep' ? 'active' : ''}" data-kd-tab="deep">2. Bảng &amp; Bài tập</button>
          </div>
          ${tab === 'quick' ? `
            <section class="kd-section">
              <h3 class="section-title" style="margin-bottom:6px;">Công thức cốt lõi</h3>
              <p class="prompt-strip" style="margin:0;">${escHtml(g.formula || '')}</p>
            </section>
            <section class="kd-section">
              <h3 class="section-title" style="margin-bottom:8px;">Lỗi hay sai nhất</h3>
              <div class="contrast-pair">
                <div class="contrast-row bad"><span class="contrast-label">Sai:</span> ${escHtml(g.wrong || '')}</div>
                <div class="contrast-row good"><span class="contrast-label">Đúng:</span> ${escHtml(g.right || '')}</div>
              </div>
              ${g.example ? `<p class="reading-serif" style="margin-top:10px;">${highlightKnownVocab(g.example)}</p>` : ''}
            </section>
          ` : `
            <section class="kd-section">
              ${renderBiteSizedMarkdown(g.fullMd, true)}
            </section>
          `}
          <div class="kd-bottom-actions">
            <button type="button" class="${isDone ? 'btn-secondary' : 'btn-outline'}" id="kdToggleDoneBtn" data-done-id="${escHtml(g.id)}">
              ${isDone ? 'Đã học xong' : 'Đánh dấu đã học'}
            </button>
            <button type="button" class="btn-crimson" id="backGrammarListBtn2">Về danh sách</button>
          </div>
        </div>
      `;
    }

    // 2. If jumped directly to a legacy grammar lesson from a link
    if (ui.kGrammarId) {
      const lesson = findLessonById(ui.kGrammarId);
      if (lesson) {
        const bc = `
          <nav class="breadcrumb-nav" aria-label="Đường dẫn ngữ pháp">
            <button type="button" class="bc-link" id="backGrammarListBtn">Ngữ pháp lõi</button>
            <span class="bc-sep" aria-hidden="true">/</span>
            <span class="bc-current">${escHtml(lesson.title.split('(')[0].trim())}</span>
          </nav>
        `;
        return renderLevel4KnowledgeCard(lesson, bc);
      }
    }

    const pillar0 = (CURR42 && CURR42.grammarTopics) || [];
    const done = pillar0.filter((g) => store.masteredLessons.includes(g.id)).length;
    return `
      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Trụ cột 0: 15 Bài Ngữ pháp &amp; Từ vựng lõi</h2>
          <span class="helper-text">${done}/${pillar0.length} xong</span>
        </div>
        <p class="helper-text">Đầy đủ 15 học phần nền tảng GRA, bảng công thức, bài tập có đáp án và Vocabulary Bank 8 chủ đề.</p>
      </div>
      <div class="clean-list">
        ${pillar0.map((g) => {
          const isDone = store.masteredLessons.includes(g.id);
          return `
            <button type="button" class="clean-list-item" data-k-curr-gram="${escHtml(g.id)}">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(g.title)}</div>
                <p class="helper-text clamp-1">${escHtml(g.formula || g.sub || '')}</p>
              </div>
              ${isDone ? '<span class="done-mark">Đã học</span>' : '<span class="helper-text">Mở</span>'}
            </button>
          `;
        }).join('')}
      </div>
      ${renderSkillChecklistBlock('grammar')}
    `;
  }

  // FSRS 4-Mode Review Helpers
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
    ui.reviewCheckState = '';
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
        if (ui.sprintSec <= 0) {
          stopSprintTimer();
          ui.sprintDone = true;
          render();
        }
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

    // Active FSRS Sprint session
    if (ui.reviewMode === 'sprint') {
      const matchedSet = new Set(ui.sprintMatched);
      return `
        <div class="surface-card">
          <div class="kd-sec-head">
            <div>
              <h2 class="section-title">Paraphrase Sprint (60 giây)</h2>
              <p class="helper-text">Ghép cụm Câu hỏi bên trái với từ đồng nghĩa Bài đọc bên phải.</p>
            </div>
            <span class="mt-timer" id="sprintTimerVal">${Math.max(0, ui.sprintSec)}s</span>
          </div>
          ${ui.sprintDone ? `
            <p class="item-title" style="margin:10px 0;">Hoàn thành: ${ui.sprintMatched.length}/6 cặp (nhầm ${ui.sprintMistakes} lần)</p>
            <div class="btn-row">
              <button type="button" class="btn-sm crimson" id="sprintRestartBtn">Chơi lượt mới</button>
              <button type="button" class="btn-sm outline" id="reviewExitBtn">Quay lại</button>
            </div>
          ` : `
            <div class="sprint-2col">
              <div class="sprint-col">
                ${ui.sprintPairs.map((p) => `
                  <button type="button" class="sprint-btn ${matchedSet.has(p.id) ? 'matched' : ''} ${ui.sprintLeftPick === p.id ? 'selected' : ''}" data-sprint-left="${p.id}" ${matchedSet.has(p.id) ? 'disabled' : ''}>${escHtml(p.q)}</button>
                `).join('')}
              </div>
              <div class="sprint-col">
                ${ui.sprintRightOrder.map((pid) => {
                  const p = ui.sprintPairs.find((x) => x.id === pid);
                  return `<button type="button" class="sprint-btn ${matchedSet.has(pid) ? 'matched' : ''}" data-sprint-right="${pid}" ${matchedSet.has(pid) ? 'disabled' : ''}>${escHtml(p.text)}</button>`;
                }).join('')}
              </div>
            </div>
            <div class="btn-row"><button type="button" class="btn-sm outline" id="reviewExitBtn">Thoát Sprint</button></div>
          `}
        </div>
      `;
    }

    // Active Cloze / Upgrade / Shadowing card
    if (ui.reviewMode && ui.reviewQueue.length) {
      const card = ui.reviewQueue[ui.reviewIdx];
      const word = card.word || card.base || '';
      const prev = DB ? DB.previewIntervals(card) : { 1: '10 phút', 2: '12 giờ', 3: '2 ngày', 4: '4 ngày' };
      return `
        <div class="surface-card">
          <div class="kd-sec-head">
            <span class="item-title">Thẻ ${ui.reviewIdx + 1} / ${ui.reviewQueue.length}</span>
            <button type="button" class="btn-sm outline" id="reviewExitBtn">Thoát</button>
          </div>

          ${ui.reviewMode === 'cloze' ? `
            <p class="reading-serif" style="margin:10px 0;">${formatClozeSentence(card)}</p>
            <p class="helper-text">Nghĩa: ${escHtml(card.vi || '')} (Gợi ý: ${escHtml(word.charAt(0).toUpperCase())}..., ${word.length} ký tự)</p>
          ` : ui.reviewMode === 'upgrade' ? `
            <p class="helper-text" style="margin-top:8px;">Từ mức Band 4.5 cần nâng cấp:</p>
            <p class="page-title text-crimson" style="margin:4px 0;">${escHtml(card.simple45 || 'Diễn đạt cơ bản')}</p>
            <p class="helper-text">Nghĩa: ${escHtml(card.vi || '')}</p>
          ` : `
            <p class="helper-text" style="margin-top:8px;">Nghe và đọc đuổi theo nhịp câu:</p>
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
            ` : `<div class="btn-row"><button type="button" class="btn-primary full-width" id="reviewRevealBtn">Đã đọc xong, đánh giá độ nhớ</button></div>`}
          ` : `
            <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);">
              <p class="page-title text-navy">${escHtml(word)}</p>
              <p class="helper-text">${escHtml(card.vi || '')}</p>
              ${card.ex ? `<p class="reading-serif" style="margin-top:6px;">${escHtml(card.ex)}</p>` : ''}
              <div class="btn-row">
                <button type="button" class="btn-sm soft" data-quick-speak="${escHtml(word)}">Nghe phát âm</button>
                <button type="button" class="btn-sm outline" data-lookup-word="${escHtml(word)}">Mở thẻ 360°</button>
              </div>
              <p class="helper-text" style="margin-top:10px;">Chọn mức nhớ để ts-fsrs tự xếp lịch ôn:</p>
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
      <div class="section-head">
        <div class="section-head-row">
          <h2 class="section-title">Ôn tập FSRS (${dueCount} thẻ đến hạn)</h2>
          <span class="helper-text">${cards.length} từ đã lưu</span>
        </div>
        <p class="helper-text">Chọn 1 chế độ ôn nhanh 5 phút hoặc tra từ điển 360 độ bên dưới.</p>
      </div>

      <div class="fsrs-grid-4">
        <button type="button" class="fsrs-mode-card" data-start-review="cloze">
          <div class="item-title">1. Context Cloze</div>
          <p class="helper-text">Điền từ còn thiếu vào câu</p>
        </button>
        <button type="button" class="fsrs-mode-card" data-start-review="upgrade">
          <div class="item-title">2. Band Upgrade</div>
          <p class="helper-text">Nâng từ 4.5 lên 6.5+</p>
        </button>
        <button type="button" class="fsrs-mode-card" data-start-review="sprint">
          <div class="item-title">3. Paraphrase Sprint</div>
          <p class="helper-text">Ghép 6 cặp trong 60 giây</p>
        </button>
        <button type="button" class="fsrs-mode-card" data-start-review="shadow">
          <div class="item-title">4. Audio Shadowing</div>
          <p class="helper-text">Nghe 0.85x và đọc đuổi</p>
        </button>
      </div>

      <form id="vocabLiveForm" class="search-form" style="margin-bottom:14px;">
        <label for="vocabSearchInput" class="sr-only">Tra từ điển 360 độ</label>
        <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <input id="vocabSearchInput" class="search-input" type="search" value="${escHtml(ui.vocabQuery)}" placeholder="Nhập từ tiếng Anh (VD: ubiquitous) để mở thẻ 360°...">
      </form>

      <div class="section-head">
        <div class="section-head-row">
          <h3 class="section-title">Sổ từ vựng đã lưu</h3>
          <button type="button" class="btn-sm soft" id="exportAnkiCsvBtn">Xuất Anki (.csv)</button>
        </div>
        <p class="helper-text">Lịch ôn FSRS được lưu an toàn trên thiết bị. Chạm vào từ để mở thẻ 360 độ.</p>
      </div>

      ${!cards.length ? `
        <div class="empty-box">
          <div class="item-title">Chưa có từ nào trong sổ FSRS</div>
          <p class="helper-text">Chạm vào các từ gạch chân trong bài mẫu để lưu ngay vào lịch ôn tập.</p>
        </div>
      ` : `
        <div class="clean-list">
          ${cards.map((c) => {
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
    `;
  }

  function renderKnowledgeTab() {
    let body = '';
    if (ui.kSubTab === 'skills') body = renderKnowledgeSkillsSubtab();
    else if (ui.kSubTab === 'grammar') body = renderKnowledgeGrammarSubtab();
    else body = renderKnowledgeVocabSubtab();

    appMain.innerHTML = `
      <h1 class="page-title">Thư viện Kiến thức</h1>
      <p class="helper-text">Tổ chức gọn theo 3 cấp để tra cứu đúng phần cần học trong 2 giây.</p>
      <div class="top-subtabs" role="tablist" aria-label="Phân mục kiến thức">
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'skills'}" class="subtab-btn ${ui.kSubTab === 'skills' ? 'active' : ''}" data-k-subtab="skills">Theo Kỹ năng &amp; Dạng</button>
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'grammar'}" class="subtab-btn ${ui.kSubTab === 'grammar' ? 'active' : ''}" data-k-subtab="grammar">Ngữ pháp lõi</button>
        <button type="button" role="tab" aria-selected="${ui.kSubTab === 'vocab'}" class="subtab-btn ${ui.kSubTab === 'vocab' ? 'active' : ''}" data-k-subtab="vocab">Từ vựng &amp; FSRS</button>
      </div>
      ${body}
    `;
  }

  // =========================================================================
  // TAB 2: LUYEN & CHAM (WRITING RUBRIC, SPEAKING LAB, MICRO-TEST, SCANNER)
  // =========================================================================
  function renderPracticeWriting() {
    const writingLessons = LESSONS.filter((l) => l.category === 'wt1' || l.category === 'wt2');
    const lesson = findLessonById(ui.pWritingLessonId) || writingLessons[0];
    const wp = WRITING_PROMPTS[lesson.id];
    const linkedIds = (wp && Array.isArray(wp.linkedKnowledgeIds) && wp.linkedKnowledgeIds.length)
      ? wp.linkedKnowledgeIds
      : [lesson.knowId, lesson.category === 'wt1' ? 'grammar-comparison' : 'grammar-concession'];
    const draft = store.drafts[lesson.id] || '';
    const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    const targetWc = lesson.category === 'wt1' ? 150 : 250;
    const res = ui.rubricResult && ui.rubricResult.lessonId === lesson.id ? ui.rubricResult : null;
    const comp = (RUBRIC && store.lastWritingBands.wt1 && store.lastWritingBands.wt2)
      ? RUBRIC.computeWritingComposite(store.lastWritingBands.wt1, store.lastWritingBands.wt2)
      : null;

    return `
      ${renderLinkedKnowledgeStrip(linkedIds, 'Mở nhanh công thức 3 bước và ngữ pháp áp dụng cho đúng đề đang viết.')}
      <div class="surface-card">
        <label for="writingLessonSelect" class="field-label">Chọn dạng bài Writing</label>
        <select id="writingLessonSelect" class="text-input">
          ${writingLessons.map((l) => `<option value="${escHtml(l.id)}" ${l.id === lesson.id ? 'selected' : ''}>${escHtml(l.category.toUpperCase())}: ${escHtml(l.title)}</option>`).join('')}
        </select>

        ${wp ? `<div class="prompt-strip"><strong>Đề luyện:</strong> ${escHtml(wp.prompt)}</div>` : ''}

        <label for="practiceDraftInput" class="field-label" style="margin-top:8px;">Bài viết của bạn (tự lưu nháp)</label>
        <textarea id="practiceDraftInput" class="text-area" placeholder="Viết bài tiếng Anh của bạn tại đây để chấm 4 tiêu chí chuẩn Hội đồng thi...">${escHtml(draft)}</textarea>
        <p class="helper-text" id="draftWordCount" style="margin-top:6px;">${wc} / ${targetWc} từ mục tiêu</p>

        <div class="btn-row">
          <button type="button" class="btn-crimson" id="runRubricBtn" ${ui.rubricLoading ? 'disabled' : ''}>${ui.rubricLoading ? 'Đang chấm...' : 'Chấm chuẩn IELTS'}</button>
          <button type="button" class="btn-secondary" id="runLtBtn" ${ui.ltLoading ? 'disabled' : ''}>${ui.ltLoading ? 'Đang quét...' : 'LanguageTool'}</button>
          ${wp ? `<button type="button" class="btn-outline" id="loadBuggyBtn">Mẫu có lỗi</button>` : ''}
        </div>

        ${res ? `
          <div class="rubric-banner">
            <div>
              <div class="item-title" style="color:#FFFFFF;">Kết quả chuẩn Hội đồng thi</div>
              <p class="countdown-sub">${res.wcInfo.effectiveWords} từ thực, ${res.complexCount}/${res.sentencesCount} câu phức, B2/C1: ${res.academicPct}%</p>
              <p class="countdown-sub">Tổng Writing: (Task 1 + 2 x Task 2) / 3${comp ? ` = Band ${comp.toFixed(1)}` : ' (cần chấm đủ cả T1 & T2)'}</p>
            </div>
            <div class="rubric-band-box">${res.overallBand.toFixed(1)}</div>
          </div>

          <div class="kpi-4-bar" aria-label="4 tiêu chí chấm điểm ngang trọng số 25%">
            ${res.criteria.map((cr) => `
              <div class="kpi-cell ${cr.capped ? 'capped' : ''}">
                <span class="kpi-code">${escHtml(cr.code)}</span>
                <span class="kpi-band">${cr.band}</span>
                <span class="kpi-weight">${cr.capped ? 'Khóa trần' : '25%'}</span>
              </div>
            `).join('')}
          </div>

          ${res.hardCaps.length ? `
            <div class="cap-alert" role="alert">
              <div class="cap-alert-title">Cảnh báo Trần điểm (Hard Caps)</div>
              ${res.hardCaps.map((c) => {
                const know = resolveKnowledge(c.knowId);
                return `
                  <div style="margin-top:6px;">
                    <p><strong>${escHtml(c.code)}:</strong> ${escHtml(c.reason)}</p>
                    ${know ? `<button type="button" class="know-link-btn crimson" style="margin-top:6px;" data-open-know="${escHtml(know.knowId)}">Xem lại kiến thức: ${escHtml(know.shortLabel)}</button>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          <div class="criteria-list">
            ${res.criteria.map((cr) => `
              <div class="criteria-item">
                <div class="criteria-top">
                  <span class="item-title">${escHtml(cr.code)}: ${escHtml(cr.name)}</span>
                  <span class="criteria-score ${cr.capped ? 'capped' : ''}">Band ${cr.band}${cr.capped ? ' (Trần)' : ''}</span>
                </div>
                <p class="helper-text">Bằng chứng: "${escHtml(cr.evidence)}"</p>
                <p style="margin-top:4px;"><strong>Lên +0.5:</strong> ${escHtml(cr.nextAction)}</p>
              </div>
            `).join('')}
          </div>

          ${res.detectedMistakes && res.detectedMistakes.length ? `
            <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
              <div class="item-title">Lỗi phát hiện (${res.detectedMistakes.length})</div>
              <p class="helper-text">Mở nhanh thẻ kiến thức tương ứng hoặc đẩy từng lỗi vào Sổ Lỗi Cá Nhân.</p>
              ${res.detectedMistakes.slice(0, 6).map((m, mIdx) => {
                const know = resolveKnowledge(m.lessonId);
                return `
                  <div class="criteria-item">
                    <div class="item-title">${escHtml(m.category)}</div>
                    <p class="helper-text">${escHtml(m.rule)}</p>
                    <div class="btn-row">
                      <button type="button" class="btn-sm crimson" data-push-rubric-err="${mIdx}">Đẩy lỗi này vào Sổ Lỗi Cá Nhân</button>
                      ${know ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(know.knowId)}">Xem lại kiến thức: ${escHtml(know.shortLabel)}</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}

          ${res.diffView && res.diffView.hasChanges ? `
            <div style="margin-top:12px;">
              <div class="kd-sec-head">
                <h3 class="item-title">So sánh Diff (giữ nguyên ý của bạn)</h3>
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
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
            <div class="item-title">LanguageTool (en-GB): ${ui.ltResult.ok ? `${ui.ltResult.matches.length} gợi ý` : 'Chế độ Offline'}</div>
            ${ui.ltResult.ok && ui.ltResult.matches.length ? ui.ltResult.matches.slice(0, 6).map((m, idx) => {
              const mapped = RUBRIC && RUBRIC.mapLtCategoryToLesson ? RUBRIC.mapLtCategoryToLesson(m.category, m.message) : { category: m.category, lessonId: 'grammar-sva' };
              const know = resolveKnowledge(mapped.lessonId);
              return `
                <div class="criteria-item">
                  <div class="item-title">${escHtml(mapped.category)}: "${escHtml(m.bad || m.contextTarget)}"</div>
                  <p class="helper-text">${escHtml(m.message)}</p>
                  <div class="btn-row">
                    ${m.replacements.map((rep) => `<button type="button" class="btn-sm soft" data-lt-idx="${idx}" data-lt-rep="${escHtml(rep)}">Sửa: ${escHtml(rep)}</button>`).join('')}
                    <button type="button" class="btn-sm crimson" data-push-lt-err="${idx}">Đẩy lỗi này vào Sổ Lỗi Cá Nhân</button>
                    ${know ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(know.knowId)}">Xem lại kiến thức: ${escHtml(know.shortLabel)}</button>` : ''}
                  </div>
                </div>
              `;
            }).join('') : `<p class="helper-text" style="margin-top:4px;">${escHtml(ui.ltResult.error || 'Không phát hiện lỗi ngữ pháp hay chính tả.')}</p>`}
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

    const speakLinked = SPEAKING_LINKED_KNOWLEDGE[partKey] || SPEAKING_LINKED_KNOWLEDGE.part1;

    return `
      ${renderLinkedKnowledgeStrip(speakLinked, 'Mở nhanh công thức trả lời Speaking cho phần đang luyện.')}
      <div class="surface-card">
        <h2 class="section-title">Speaking Voice Lab</h2>
        <p class="helper-text">Mô phỏng Part 1, Part 2 và Part 3 theo chuẩn giám khảo IELTS.</p>
        <div class="pron-notice">
          <strong>Quy tắc Pronunciation (P):</strong> Tiêu chí phát âm chỉ chấm khi có âm thanh thực tế, hệ thống không tự suy diễn điểm phát âm từ văn bản.
        </div>

        <div class="top-subtabs" style="margin-top:10px;">
          <button type="button" class="subtab-btn ${partKey === 'part1' ? 'active' : ''}" data-speak-part="part1">Part 1</button>
          <button type="button" class="subtab-btn ${partKey === 'part2' ? 'active' : ''}" data-speak-part="part2">Part 2 (1m+2m)</button>
          <button type="button" class="subtab-btn ${partKey === 'part3' ? 'active' : ''}" data-speak-part="part3">Part 3</button>
        </div>

        ${sp && sp.cueCard ? `<div class="prompt-strip" style="white-space:pre-line;">${escHtml(sp.cueCard)}</div>` : ''}
        ${sp && sp.prompts ? `<div class="prompt-strip">${sp.prompts.map((p) => `<p style="margin-bottom:4px;">• ${escHtml(p)}</p>`).join('')}</div>` : ''}

        <div class="timer-box" id="examTimerVal">${ui.examTimerSec > 0 ? `${escHtml(ui.examTimerLabel)}: ${formatSec(ui.examTimerSec)}` : (partKey === 'part2' ? '01:00 / 02:00' : formatSec(sp ? sp.speakSec : 30))}</div>
        <div class="btn-row">
          ${partKey === 'part2' ? `<button type="button" class="btn-sm soft" data-start-timer="60" data-timer-label="Chuẩn bị">1p chuẩn bị</button>` : ''}
          <button type="button" class="btn-sm navy" data-start-timer="${sp ? sp.speakSec : 30}" data-timer-label="Đang nói">Đếm giờ nói</button>
          ${ui.examTimerId ? `<button type="button" class="btn-sm outline" id="stopTimerBtn">Dừng</button>` : ''}
        </div>
      </div>

      <div class="surface-card">
        <div class="kd-sec-head">
          <h3 class="section-title">Ghi âm &amp; Phân tích FC, LR, GRA, P</h3>
          <span class="helper-text">${ui.speechRecSupported ? 'Live STT sẵn sàng' : 'Nhập tay'}</span>
        </div>
        <p class="helper-text" id="recStatusText" style="margin-bottom:8px;">${ui.isRecording ? `Đang ghi âm: ${formatSec(ui.recSeconds)}` : (ui.recUrl ? `Đã ghi (${formatSec(ui.speakDurationSec)}), bấm Play để tự kiểm phát âm.` : 'Bấm Ghi âm để thu giọng nói và tạo transcript tự động.')}</p>
        <div class="btn-row" style="margin-top:0;">
          ${!ui.isRecording
            ? `<button type="button" class="btn-crimson" id="startRecBtn">Bắt đầu ghi âm</button>`
            : `<button type="button" class="btn-primary" id="stopRecBtn">Dừng &amp; Phân tích</button>`}
          <button type="button" class="btn-outline" id="analyzeSpeakBtn">Phân tích chữ</button>
        </div>
        ${ui.recUrl ? `<div id="speakWaveBox" class="wave-box"></div><audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}

        <label for="speakTranscriptInput" class="field-label" style="margin-top:10px;">Transcript bài nói</label>
        <textarea id="speakTranscriptInput" class="text-area" style="min-height:84px;" placeholder="Lời bạn nói hiện tự động tại đây hoặc nhập thủ công để đo WPM và % từ B2/C1...">${escHtml(ui.speakTranscript + (ui.speakInterim ? ' ' + ui.speakInterim : ''))}</textarea>

        ${sa ? `
          <div class="metrics-4">
            <div class="metric-cell"><span class="metric-val">${sa.wpm}</span><span class="helper-text">WPM</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.fillersCount + sa.repeatsCount}</span><span class="helper-text">Ngập ngừng</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.b2c1Pct}%</span><span class="helper-text">B2/C1</span></div>
            <div class="metric-cell"><span class="metric-val">${sa.complexCount}</span><span class="helper-text">Câu phức</span></div>
          </div>
          <div class="criteria-list">
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">FC: Độ trôi chảy</span><span class="criteria-score">Band ${sa.scores.fc}</span></div><p class="helper-text">${escHtml(sa.notes.fc)}</p></div>
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">LR: Từ vựng</span><span class="criteria-score">Band ${sa.scores.lr}</span></div><p class="helper-text">${escHtml(sa.notes.lr)}</p></div>
            <div class="criteria-item"><div class="criteria-top"><span class="item-title">GRA: Ngữ pháp</span><span class="criteria-score">Band ${sa.scores.gra}</span></div><p class="helper-text">${escHtml(sa.notes.gra)}</p></div>
            <div class="criteria-item">
              <div class="criteria-top"><span class="item-title">P: Phát âm (Audio)</span><span class="criteria-score">Tự chấm ${pronBand}</span></div>
              <p class="helper-text">${escHtml(sa.notes.p)}</p>
              <div class="check-list">
                <label class="check-row"><input type="checkbox" data-pron-chk="endings" ${ui.speakPronChecks.endings ? 'checked' : ''}><span>Bật rõ âm cuối -s, -ed, -t, -k</span></label>
                <label class="check-row"><input type="checkbox" data-pron-chk="stress" ${ui.speakPronChecks.stress ? 'checked' : ''}><span>Nhấn đúng trọng âm từ</span></label>
                <label class="check-row"><input type="checkbox" data-pron-chk="chunking" ${ui.speakPronChecks.chunking ? 'checked' : ''}><span>Ngắt cụm ý tự nhiên (chunking)</span></label>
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
    return `
      <div class="surface-card">
        <h2 class="section-title">Micro-Test 10 phút chuẩn máy tính</h2>
        <p class="helper-text">Bôi vàng Highlight trực tiếp, nộp bài tự cuộn đến câu dẫn chứng và lưu lỗi vào Dexie.</p>
        <div class="btn-row">
          <button type="button" class="btn-crimson" data-start-mt="reading">Thi Reading 10p</button>
          <button type="button" class="btn-primary" data-start-mt="listening">Thi Listening 10p</button>
        </div>
      </div>

      ${currDic ? `
        <div class="surface-card">
          ${renderLinkedKnowledgeStrip(currDic.linkedKnowledgeIds || ['listening-p1-distractor'], 'Kiến thức khớp bẫy nghe của câu Dictation hiện tại.')}
          <div class="kd-sec-head">
            <div>
              <h3 class="section-title">Dictation Studio (${ui.dicIdx + 1}/${sets.length})</h3>
              <p class="helper-text">${escHtml(currDic.part)}: ${escHtml(currDic.hint)}</p>
            </div>
            <button type="button" class="btn-sm soft" id="nextDicBtn">Câu tiếp</button>
          </div>
          <div class="btn-row" style="margin-top:4px;margin-bottom:8px;">
            <button type="button" class="btn-sm navy" id="playDicBtn">Nghe (${ui.dicRate}x)</button>
            ${[0.75, 0.85, 1.0, 1.25].map((r) => `<button type="button" class="btn-sm outline ${ui.dicRate === r ? 'active' : ''}" data-dic-rate="${r}">${r}x</button>`).join('')}
          </div>
          <textarea id="dictationInput" class="text-area" style="min-height:80px;" placeholder="Gõ lại chính xác từng từ bạn nghe được...">${escHtml(ui.dicInput)}</textarea>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="checkDicBtn">Chấm chính tả</button>
            <button type="button" class="btn-outline" id="revealDicBtn">Đáp án gốc</button>
          </div>
          ${ui.dicResult ? `
            <div class="diff-box" style="margin-top:10px;">
              <div class="item-title">Độ chính xác: ${ui.dicResult.pct}% (${ui.dicResult.matchedWords}/${ui.dicResult.totalWords} từ)</div>
              <div class="reading-serif" style="margin-top:6px;">${ui.dicResult.html}</div>
              ${ui.dicResult.endingAlerts.length ? `<p class="helper-text text-crimson" style="margin-top:6px;">Thiếu âm cuối (-s/-ed): ${escHtml(ui.dicResult.endingAlerts.join(', '))}</p>` : ''}
              <div class="btn-row">
                ${(currDic.linkedKnowledgeIds || []).map((kid) => {
                  const k = resolveKnowledge(kid);
                  return k ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(k.knowId)}">Xem lại kiến thức: ${escHtml(k.shortLabel)}</button>` : '';
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div class="surface-card">
        <div class="kd-sec-head">
          <div>
            <h3 class="section-title">Nghe sóng âm MP3 (WaveSurfer)</h3>
            <p class="helper-text">Mở file nghe từ máy để tua -3s/-5s và lặp đoạn A đến B.</p>
          </div>
          <label class="btn-sm soft" for="mp3FileInput" style="cursor:pointer;">Mở MP3</label>
        </div>
        <input id="mp3FileInput" type="file" accept="audio/*" class="sr-only">
        ${ui.mp3Url ? `
          <p class="helper-text" style="margin-bottom:6px;">File: ${escHtml(ui.mp3Name)}</p>
          <div id="mp3WaveBox" class="wave-box"></div>
          <audio id="localAudioEl" class="audio-native" controls src="${ui.mp3Url}"></audio>
          <div class="btn-row">
            <button type="button" class="btn-sm navy" id="wsPlayToggleBtn">Phát / Dừng</button>
            <button type="button" class="btn-sm outline" id="seekBack3">-3s</button>
            <button type="button" class="btn-sm outline" id="seekBack5">-5s</button>
            <button type="button" class="btn-sm outline" id="wsSetABtn">Đặt A</button>
            <button type="button" class="btn-sm outline" id="wsSetBBtn">Đặt B</button>
            ${ui.wsLoopA !== null ? `<button type="button" class="btn-sm crimson" id="wsClearLoopBtn">Tắt A-B</button>` : ''}
          </div>
        ` : ''}
      </div>

      <div class="surface-card">
        <h3 class="section-title">Kho đề thi thật miễn phí</h3>
        <p class="helper-text">Nguồn đề chính thống từ British Council, IDP, DOL và STUDY4.</p>
        <div class="clean-list" style="margin-top:8px;">
          ${OFFICIAL_PRACTICE_LINKS.map((lk) => `
            <a class="clean-list-item" href="${escHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
              <div class="clean-list-main">
                <div class="item-title">${escHtml(lk.title)}</div>
                <div class="helper-text">${escHtml(lk.badge)}</div>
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
    const topics = (LIVE_API && LIVE_API.ACADEMIC_TOPICS) || [];
    const ideaTopic = IDEA_TOPICS.find((t) => t.id === ui.activeIdeaTopic) || IDEA_TOPICS[0];

    return `
      <div class="surface-card">
        <div class="kd-sec-head">
          <div>
            <h2 class="section-title">Quét từ khó B2/C1 &amp; Wikipedia</h2>
            <p class="helper-text">Dán đoạn tiếng Anh bất kỳ hoặc tải bài đọc học thuật ngẫu nhiên.</p>
          </div>
          <button type="button" class="btn-sm soft" id="loadWikiBtn" ${ui.scannerReadingLoading ? 'disabled' : ''}>${ui.scannerReadingLoading ? 'Đang tải...' : 'Đọc ngẫu nhiên'}</button>
        </div>
        <textarea id="scannerInput" class="text-area" placeholder="Dán đoạn Reading hoặc Writing vào đây để khoanh vùng từ khó B2/C1...">${escHtml(ui.scannerInput)}</textarea>
        <div class="btn-row">
          <button type="button" class="btn-primary" id="runScanBtn">Quét từ khó</button>
          <button type="button" class="btn-outline" id="toggleLinearBtn">${ui.linearMode ? 'Tắt tách S-V-O' : 'Tách khung S-V-O'}</button>
        </div>
        ${ui.scannerResultHtml ? `
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
            <p class="helper-text" style="margin-bottom:6px;">Phát hiện ${ui.scannerFoundCount} từ cần chú ý. Chạm từng từ để xem thẻ 360 độ.</p>
            <div class="reading-serif">${ui.linearMode ? applyLinearthinking(ui.scannerInput).replace(/\n/g, '<br>') : ui.scannerResultHtml}</div>
          </div>
        ` : ''}
      </div>

      <div class="surface-card">
        <h3 class="section-title">Ý tưởng &amp; Collocations (15 chủ đề)</h3>
        <p class="helper-text">Chọn chủ đề nóng để lấy 6 lăng kính lập luận và cụm từ ăn điểm.</p>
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
          <span class="item-title">Collocations Band 6.0+</span>
          <button type="button" class="btn-sm soft" id="boostIdeaCollocBtn" data-topic-id="${escHtml(ideaTopic.id)}" ${ui.ideaCollocLoading ? 'disabled' : ''}>${ui.ideaCollocLoading ? 'Đang tải...' : 'Mở rộng Datamuse'}</button>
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
      <h1 class="page-title">Phòng Luyện &amp; Chấm bài</h1>
      <p class="helper-text">Chấm điểm theo IELTS Band Descriptors và luyện tập thực chiến.</p>
      <div class="top-subtabs cols-4" role="tablist" aria-label="Chế độ luyện tập">
        <button type="button" class="subtab-btn ${ui.pSubTab === 'writing' ? 'active' : ''}" data-p-subtab="writing">Writing</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'speaking' ? 'active' : ''}" data-p-subtab="speaking">Speaking</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'microtest' ? 'active' : ''}" data-p-subtab="microtest">Micro-Test</button>
        <button type="button" class="subtab-btn ${ui.pSubTab === 'scanner' ? 'active' : ''}" data-p-subtab="scanner">Quét từ &amp; Ý</button>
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
  // TAB 4: TIEN DO (RADAR CHART, HEATMAP, 25M PLAN, MISTAKES, PDF/ANKI)
  // =========================================================================
  let radarChartInstance = null;

  function computeAnalytics() {
    const mistakesBySkill = { writing: 0, reading: 0, listening: 0, speaking: 0 };
    (ui.mistakes || []).forEach((m) => {
      const sk = (m.skill || 'writing').toLowerCase();
      if (mistakesBySkill[sk] !== undefined) mistakesBySkill[sk] += (m.count || 1);
    });

    const catStats = CATEGORIES.map((c) => {
      const list = LESSONS.filter((l) => l.category === c.id);
      const done = list.filter((l) => store.masteredLessons.includes(l.id)).length;
      const pct = list.length ? Math.round((done / list.length) * 100) : 0;
      const errs = (ui.mistakes || []).filter((m) => (m.lessonId && list.some((l) => l.id === m.lessonId)) || m.skill === c.id).reduce((a, b) => a + (b.count || 1), 0);
      const heat = errs >= 2 || pct < 15 ? 'red' : pct >= 65 && errs === 0 ? 'green' : 'amber';
      return { cat: c, done, total: list.length, pct, errs, heat };
    });

    const est = (ids, key) => {
      const sub = catStats.filter((s) => ids.includes(s.cat.id));
      const avg = sub.length ? sub.reduce((a, b) => a + b.pct, 0) / sub.length : 0;
      const pen = Math.min(1, (mistakesBySkill[key] || 0) * 0.12);
      return Math.max(4.0, Math.min(8.5, Math.round((4.5 + (avg / 100) * 2.5 - pen) * 2) / 2));
    };

    const radarBands = {
      Reading: est(['reading'], 'reading'),
      Writing: est(['wt1', 'wt2'], 'writing'),
      Speaking: est(['speaking'], 'speaking'),
      Listening: est(['listening'], 'listening')
    };
    return { catStats, radarBands, topMistake: ui.mistakes[0] || null };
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
            label: 'Hiện tại',
            data: [radarBands.Reading, radarBands.Writing, radarBands.Speaking, radarBands.Listening],
            fill: true,
            backgroundColor: 'rgba(15, 38, 71, 0.16)',
            borderColor: '#0F2647',
            pointBackgroundColor: '#0F2647',
            borderWidth: 2
          },
          {
            label: `Mục tiêu ${targetNum}`,
            data: [targetNum, targetNum, targetNum, targetNum],
            fill: false,
            borderColor: '#DC4545',
            borderDash: [4, 4],
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#64748B', font: { size: 12, family: 'Be Vietnam Pro' } } } },
        scales: {
          r: {
            min: 3.5, max: 8.5,
            ticks: { stepSize: 1, display: false },
            grid: { color: '#E2E8F0' },
            angleLines: { color: '#E2E8F0' },
            pointLabels: { color: '#0F2647', font: { size: 12, weight: '700', family: 'Be Vietnam Pro' } }
          }
        }
      }
    });
  }

  function getMistakeStatus(m) {
    const key = String(m.id || m.original || '');
    return (store.mistakeStatus && store.mistakeStatus[key]) || m.status || 'New';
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

  function renderProgressTab() {
    const an = computeAnalytics();
    const dueCount = ui.dueCards.length;
    const topErr = an.topMistake;
    const fixLessonId = (topErr && topErr.lessonId && findLessonById(topErr.lessonId)) ? topErr.lessonId : 'wt1-dynamic';
    const stats = LIVE_API ? LIVE_API.getCacheStats() : { count: 0, max: 300 };
    const appData = (CURR42 && CURR42.APPENDIX) || { roadmap90: [], weeklyPlan: [], errorCodes: [], assessmentItems: [] };

    let bodyHtml = '';

    if (ui.progSubTab === 'overview') {
      const allM = ui.mistakes || [];
      const filteredM = ui.mistakeFilter === 'all'
        ? allM
        : allM.filter((m) => getMistakeStatus(m) === ui.mistakeFilter);
      const retestedCnt = allM.filter((m) => getMistakeStatus(m) === 'Retested').length;

      bodyHtml = `
        <div class="surface-card">
          <h2 class="section-title">Band 4 kỹ năng &amp; Bản đồ nhiệt</h2>
          <p class="helper-text">Ô nền đỏ nhạt là mảng cần ưu tiên vá ngay trong tuần này.</p>
          <div class="band-4-strip">
            <div class="band-4-cell"><span class="helper-text">Reading</span><span class="band-4-val">${an.radarBands.Reading.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Writing</span><span class="band-4-val">${an.radarBands.Writing.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Speaking</span><span class="band-4-val">${an.radarBands.Speaking.toFixed(1)}</span></div>
            <div class="band-4-cell"><span class="helper-text">Listening</span><span class="band-4-val">${an.radarBands.Listening.toFixed(1)}</span></div>
          </div>
          <div class="radar-box"><canvas id="skillRadarCanvas" aria-label="Biểu đồ Radar 4 kỹ năng"></canvas></div>
          <div class="heatmap-3">
            ${an.catStats.map((s) => `
              <div class="heat-cell ${s.heat}">
                <div class="item-title">${escHtml(s.cat.short)}</div>
                <div class="helper-text">${s.done}/${s.total}${s.errs ? `, ${s.errs} lỗi` : ''}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="surface-card">
          <h2 class="section-title">Kế hoạch 25 phút hôm nay</h2>
          <p class="helper-text">Ba bước ngắn giúp duy trì nhịp học đều đặn mỗi ngày.</p>
          <div style="margin-top:6px;">
            <button type="button" class="plan-row" id="planFsrsBtn">
              <span class="plan-min">5p</span>
              <div class="clean-list-main">
                <div class="item-title">Ôn FSRS Spaced Repetition</div>
                <p class="helper-text">${dueCount > 0 ? `${dueCount} thẻ đến hạn hôm nay` : 'Chơi nhanh 1 lượt Context Cloze'}</p>
              </div>
            </button>
            <button type="button" class="plan-row" data-jump-lesson="${escHtml(fixLessonId)}">
              <span class="plan-min crimson">10p</span>
              <div class="clean-list-main">
                <div class="item-title">${topErr ? `Vá lỗi: ${escHtml(topErr.category)}` : 'Vá dạng bài ưu tiên'}</div>
                <p class="helper-text">${topErr ? escHtml(topErr.rule.slice(0, 72)) : 'Mở bài học còn yếu để ôn lại công thức 3 bước'}</p>
              </div>
            </button>
            <button type="button" class="plan-row" id="planMicroBtn">
              <span class="plan-min">10p</span>
              <div class="clean-list-main">
                <div class="item-title">Làm Micro-Test hoặc viết chấm Rubric</div>
                <p class="helper-text">Kiểm tra phản xạ dưới áp lực đồng hồ đếm ngược</p>
              </div>
            </button>
          </div>
        </div>

        <div class="surface-card">
          <div class="kd-sec-head">
            <div>
              <h2 class="section-title">Phụ lục C: Sổ Lỗi Cá Nhân (${allM.length})</h2>
              <p class="helper-text">Chạm trạng thái để xoay vòng New -> Practising -> Retested (${retestedCnt} đã hết lỗi).</p>
            </div>
          </div>

          <details class="deep-md-details" style="margin:8px 0 10px;">
            <summary class="deep-md-summary">
              <span>+ Ghi lỗi thủ công theo mã chuẩn (W-TA, R-R, SR, S-P1)</span>
              <span class="helper-text">Mở</span>
            </summary>
            <div class="deep-md-inner">
              <form id="addManualErrorForm" class="plan-form-grid">
                <label for="errCodeSel" class="field-label">Mã lỗi chuẩn 4 kỹ năng</label>
                <select id="errCodeSel" class="text-input">
                  ${appData.errorCodes.map((ec) => `<option value="${escHtml(ec.code)}">${escHtml(ec.code)} (${escHtml(ec.skill.toUpperCase())}): ${escHtml(ec.label)}</option>`).join('')}
                </select>
                <input id="errOrigInput" type="text" class="text-input" placeholder="Câu / Lỗi sai gốc..." required>
                <input id="errFixInput" type="text" class="text-input" placeholder="Cách sửa đúng..." required>
                <button type="submit" class="btn-crimson full-width">Lưu vào Error Log</button>
              </form>
            </div>
          </details>

          <div class="btn-row" style="margin-top:0;margin-bottom:8px;">
            ${['all', 'New', 'Practising', 'Retested'].map((st) => `
              <button type="button" class="btn-sm outline ${ui.mistakeFilter === st ? 'active' : ''}" data-mistake-filter="${st}">${st === 'all' ? 'Tất cả' : st}</button>
            `).join('')}
          </div>

          ${!filteredM.length ? `
            <div class="empty-box">
              <div class="item-title">Không có lỗi nào ở mục này</div>
              <p class="helper-text">Chấm 1 bài Writing, nộp Micro-Test hoặc ghi lỗi thủ công ở trên để bắt đầu theo dõi.</p>
            </div>
          ` : `
            <div class="clean-list">
              ${filteredM.slice(0, 20).map((m) => {
                const know = resolveKnowledge(m.lessonId);
                const code = inferErrorCode(m);
                const st = getMistakeStatus(m);
                const stCls = st === 'Retested' ? 'st-retested' : st === 'Practising' ? 'st-practising' : 'st-new';
                const key = String(m.id || m.original || '');
                return `
                  <div class="clean-list-item">
                    <div class="clean-list-main">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                        <span class="tag-navy">${escHtml(code)}</span>
                        <span class="item-title">${escHtml(m.category)} (x${m.count || 1})</span>
                      </div>
                      <p class="helper-text">Sai: ${escHtml(m.original || '')} -> Sửa: ${escHtml(m.fix || '')}</p>
                      <div class="btn-row" style="margin-top:6px;">
                        <button type="button" class="status-cycle-btn ${stCls}" data-cycle-status="${escHtml(key)}">${escHtml(st)}</button>
                        ${know ? `<button type="button" class="btn-sm crimson" data-open-know="${escHtml(know.knowId)}">Vá lỗi</button>` : ''}
                      </div>
                    </div>
                    <button type="button" class="icon-btn" data-del-mistake="${m.id}" aria-label="Xóa lỗi này">×</button>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    } else if (ui.progSubTab === 'roadmap') {
      const logs = store.studyLogs || [];
      bodyHtml = `
        <div class="surface-card">
          <h2 class="section-title">Phụ lục A: Lộ trình 90 ngày</h2>
          <p class="helper-text">Chạm từng giai đoạn để mở mục tiêu (30-45p/ngày).</p>
          <div class="accordion-stack" style="margin-top:10px;">
            ${appData.roadmap90.map((r, idx) => `
              <details class="deep-md-details" ${idx === 0 ? 'open' : ''}>
                <summary class="deep-md-summary">
                  <span>${escHtml(r.phase)}</span>
                  <span class="tag-crimson">${escHtml(r.weeks)}</span>
                </summary>
                <div class="deep-md-inner">
                  <p style="margin-bottom:4px;"><strong>Học gì:</strong> ${escHtml(r.focus)}</p>
                  <p class="helper-text"><strong>Mục tiêu:</strong> ${escHtml(r.outcome)}</p>
                </div>
              </details>
            `).join('')}
            <details class="deep-md-details">
              <summary class="deep-md-summary">
                <span>Lịch học mẫu Thứ 2 đến Chủ nhật</span>
                <span class="helper-text">7 ngày</span>
              </summary>
              <div class="deep-md-inner">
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
          </div>
        </div>

        <div class="surface-card">
          <h2 class="section-title">Phụ lục B: Study Log (${logs.length} buổi)</h2>
          <p class="helper-text">Ghi lại mỗi phiên học 30-45 phút để theo dõi mức độ tự làm (1 đến 5).</p>
          <form id="studyLogForm" class="plan-form-grid">
            <select id="slSkill" class="text-input">
              <option value="Writing">Writing Academic</option>
              <option value="Reading">Reading Academic</option>
              <option value="Listening">Listening</option>
              <option value="Speaking">Speaking &amp; Phát âm</option>
              <option value="Grammar & Vocab">Ngữ pháp lõi &amp; Từ vựng</option>
            </select>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input id="slMins" type="number" min="5" max="240" value="35" class="text-input" placeholder="Số phút">
              <select id="slLevel" class="text-input">
                <option value="1">Mức 1: Chưa hiểu</option>
                <option value="2">Mức 2: Cần gợi ý</option>
                <option value="3" selected>Mức 3: Tự làm còn lỗi</option>
                <option value="4">Mức 4: Độc lập ổn định</option>
                <option value="5">Mức 5: Trơn tru đề mới</option>
              </select>
            </div>
            <input id="slActivity" type="text" class="text-input" placeholder="Hoạt động chính (VD: Bài 16 Dynamic Charts + chữa 6 lượt)" required>
            <input id="slNext" type="text" class="text-input" placeholder="Việc cần làm buổi sau...">
            <button type="submit" class="btn-primary full-width">Lưu buổi học vào Study Log</button>
          </form>

          ${logs.length ? `
            <div class="clean-list" style="margin-top:12px;">
              ${logs.slice(0, 15).map((lg, idx) => `
                <div class="clean-list-item">
                  <div class="clean-list-main">
                    <div class="item-title">${escHtml(lg.date)} · ${escHtml(lg.skill)} (${lg.mins}p · Mức ${lg.level}/5)</div>
                    <p>${escHtml(lg.activity)}</p>
                    ${lg.next ? `<p class="helper-text">Buổi sau: ${escHtml(lg.next)}</p>` : ''}
                  </div>
                  <button type="button" class="icon-btn" data-del-studylog="${idx}" aria-label="Xóa dòng nhật ký">×</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    } else {
      const pl = store.planning || {};
      const sa = store.assessment || {};
      bodyHtml = `
        <div class="accordion-stack" style="margin-bottom:14px;">
          <details class="deep-md-details" open>
            <summary class="deep-md-summary">
              <span>Phụ lục D: Writing Planning Sheets</span>
              <span class="helper-text">Tự lưu</span>
            </summary>
            <div class="deep-md-inner">
              <div class="plan-form-grid" style="margin-top:0;">
                <label class="field-label" for="plT1Meta">Task 1: Dạng bài, đơn vị &amp; thì</label>
                <input id="plT1Meta" type="text" class="text-input" data-plan-field="t1Meta" value="${escHtml(pl.t1Meta || '')}" placeholder="VD: Dynamic Charts, %, 2000-2020">
                <label class="field-label" for="plT1Ov">Task 1: Overview 2 ý (không số liệu)</label>
                <textarea id="plT1Ov" class="text-area" style="min-height:60px;" data-plan-field="t1Ov" placeholder="Ý 1 (xu hướng)... Ý 2 (cao nhất)...">${escHtml(pl.t1Ov || '')}</textarea>
                <label class="field-label" for="plT2Stance">Task 2: Lập trường &amp; 2 Body</label>
                <textarea id="plT2Stance" class="text-area" style="min-height:76px;" data-plan-field="t2Stance" placeholder="Lập trường... Body 1... Body 2...">${escHtml(pl.t2Stance || '')}</textarea>
              </div>
            </div>
          </details>

          <details class="deep-md-details">
            <summary class="deep-md-summary">
              <span>Phụ lục E: Speaking Practice Sheets</span>
              <span class="helper-text">Part 2 &amp; 3</span>
            </summary>
            <div class="deep-md-inner">
              <div class="plan-form-grid" style="margin-top:0;">
                <label class="field-label" for="plSp2">Part 2: Từ khóa 60s (4 chặng)</label>
                <textarea id="plSp2" class="text-area" style="min-height:70px;" data-plan-field="sp2" placeholder="Setting / Build-up / Climax / Reflection...">${escHtml(pl.sp2 || '')}</textarea>
                <label class="field-label" for="plSp3">Part 3: Khung A-R-E</label>
                <textarea id="plSp3" class="text-area" style="min-height:64px;" data-plan-field="sp3" placeholder="Answer + Reason (6-lens) + Example...">${escHtml(pl.sp3 || '')}</textarea>
              </div>
            </div>
          </details>

          <details class="deep-md-details">
            <summary class="deep-md-summary">
              <span>Phụ lục G: Tự đánh giá năng lực (1-5)</span>
              <span class="helper-text">9 tiêu chí</span>
            </summary>
            <div class="deep-md-inner">
              ${appData.assessmentItems.map((it) => {
                const v = sa[it.id] || { start: '', mid: '', end: '' };
                const opts = (cur) => [''].concat(['1', '2', '3', '4', '5']).map((n) => `<option value="${n}" ${String(cur) === n ? 'selected' : ''}>${n ? `Mức ${n}` : '-'}</option>`).join('');
                return `
                  <div class="sa-row">
                    <div class="item-title">${escHtml(it.name)}</div>
                    <p class="helper-text clamp-1">${escHtml(it.desc)}</p>
                    <div class="sa-grid-3">
                      <div><span class="field-label">Đầu</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="start">${opts(v.start)}</select></div>
                      <div><span class="field-label">Giữa</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="mid">${opts(v.mid)}</select></div>
                      <div><span class="field-label">Cuối</span><select class="sa-select" data-sa-id="${it.id}" data-sa-col="end">${opts(v.end)}</select></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </details>
        </div>

        <div class="surface-card">
          <h2 class="section-title">Xuất tài liệu &amp; Sao lưu</h2>
          <p class="helper-text">In Sổ Lỗi ra PDF, xuất ielts_fsrs_anki.csv sang Anki hoặc sao lưu toàn bộ máy.</p>
          <div class="btn-row">
            <button type="button" class="btn-crimson" id="exportPdfBtn">Xuất PDF</button>
            <button type="button" class="btn-primary" id="exportAnkiCsvBtn">Xuất ielts_fsrs_anki.csv</button>
            <button type="button" class="btn-outline" id="exportBackupBtn">Sao lưu (.json)</button>
            <label class="btn-outline" for="importBackupInput" style="cursor:pointer;">Khôi phục</label>
            <input id="importBackupInput" type="file" accept=".json,application/json" class="sr-only">
          </div>
          <div class="kd-sec-head" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
            <span class="helper-text">Cache API offline: ${stats.count}/${stats.max} mục</span>
            <button type="button" class="btn-sm outline" id="clearApiCacheBtn">Xóa cache</button>
          </div>
        </div>
      `;
    }

    appMain.innerHTML = `
      <h1 class="page-title">Tiến độ &amp; Study Tools</h1>
      <p class="helper-text">Band 4 kỹ năng, Sổ Lỗi Phụ lục C, Lộ trình 90 ngày và Planning Sheets A-G.</p>
      <div class="top-subtabs" role="tablist" aria-label="Phân mục tiến độ">
        <button type="button" class="subtab-btn ${ui.progSubTab === 'overview' ? 'active' : ''}" data-prog-subtab="overview">Tổng quan &amp; Lỗi</button>
        <button type="button" class="subtab-btn ${ui.progSubTab === 'roadmap' ? 'active' : ''}" data-prog-subtab="roadmap">Lộ trình 90 ngày</button>
        <button type="button" class="subtab-btn ${ui.progSubTab === 'tools' ? 'active' : ''}" data-prog-subtab="tools">Planning &amp; Đánh giá</button>
      </div>
      ${bodyHtml}
    `;

    if (ui.progSubTab === 'overview') {
      requestAnimationFrame(() => mountRadarChart(an.radarBands));
    }
  }

  // =========================================================================
  // 9. MICRO-TEST MODAL, WAVESURFER, DICTATION, RECORDER & EXPORTERS
  // =========================================================================
  let wsInstance = null;

  function mountWaveSurfer(containerId, audioUrl) {
    const el = document.getElementById(containerId);
    if (!el || !audioUrl || typeof window.WaveSurfer === 'undefined') return;
    if (wsInstance) { try { wsInstance.destroy(); } catch (_) {} wsInstance = null; }
    try {
      wsInstance = window.WaveSurfer.create({
        container: el, waveColor: '#CBD5E1', progressColor: '#0F2647',
        cursorColor: '#DC4545', barWidth: 2, barGap: 2, barRadius: 2, height: 52, url: audioUrl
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

  function startMicroTest(skill) {
    const pool = MICRO_TESTS[skill] || MICRO_TESTS.reading || [];
    if (!pool.length) return;
    stopSpeech();
    stopMtTimer();
    ui.mtActive = pool[0];
    ui.mtPane = 'passage';
    ui.mtSec = pool[0].durationSec || 600;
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
        const primaryKnow = (q.linkedKnowledgeIds && q.linkedKnowledgeIds[0]) || (ui.mtActive.skill === 'reading' ? 'reading-p1-tfng' : 'listening-p3-partly-agree');
        if (DB && DB.isAvailable) {
          await DB.logMistake({
            skill: ui.mtActive.skill, category: q.trapType, lessonId: primaryKnow,
            original: `${q.prompt.slice(0, 60)} (${ui.mtAnswers[q.id] || 'Trống'})`, fix: q.correct, rule: q.why
          });
        }
      }
    }
    await refreshDbState(false);
    render();
    showToast(`Kết quả Micro-Test: ${score}/${qs.length} câu đúng`);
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
              <div class="helper-text">Micro-Test 10 phút</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="mt-timer" id="mtTimerVal">${formatSec(Math.max(0, ui.mtSec))}</span>
              <button type="button" class="icon-btn" id="closeMtBtn" aria-label="Đóng Micro-Test">×</button>
            </div>
          </div>

          <div style="padding:0 14px;">
            <div class="top-subtabs" style="grid-template-columns:1fr 1fr;margin:10px 0;">
              <button type="button" class="subtab-btn ${ui.mtPane === 'passage' ? 'active' : ''}" data-mt-pane="passage">${isList ? 'Audio & Script' : 'Bài đọc'}</button>
              <button type="button" class="subtab-btn ${ui.mtPane === 'questions' ? 'active' : ''}" data-mt-pane="questions">Câu hỏi (${Object.keys(ui.mtAnswers).length}/${qs.length})</button>
            </div>
          </div>

          <div class="mt-body">
            ${renderLinkedKnowledgeStrip(mt.linkedKnowledgeIds || [], 'Xem nhanh chiến thuật dạng đề mà không mất tiến độ bài thi.')}
            ${ui.mtPane === 'passage' ? `
              <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
                ${isList ? `
                  <button type="button" class="btn-sm navy" id="mtPlay10">Nghe 1.0x</button>
                  <button type="button" class="btn-sm soft" id="mtPlay085">Chậm 0.85x</button>
                  <button type="button" class="btn-sm outline" id="mtStopAudio">Dừng</button>
                  <button type="button" class="btn-sm outline" id="mtToggleScript">${ui.mtShowTranscript ? 'Ẩn Script' : 'Hiện Script'}</button>
                ` : `
                  <button type="button" class="btn-sm ${ui.mtHighlightMode ? 'crimson' : 'soft'}" id="mtToggleHlBtn">${ui.mtHighlightMode ? 'Đang bật Bôi vàng' : 'Bôi vàng câu'}</button>
                `}
              </div>
              ${(!isList || ui.mtShowTranscript) ? `
                <div class="reading-serif">
                  ${mt.sentences.map((s, idx) => `<span id="mtSent_${idx}" class="mt-sent ${ui.mtHighlightedSents[idx] ? 'user-hl' : ''} ${ui.mtSubmitted && ui.mtFocusEvIdx === idx ? 'ev-glow' : ''}" data-mt-sent="${idx}">${escHtml(s)}</span> `).join('')}
                </div>
              ` : `<div class="empty-box"><div class="item-title">Đang ẩn Script như thi thật</div><p class="helper-text">Bấm Nghe 1.0x rồi chuyển sang tab Câu hỏi.</p></div>`}
            ` : `
              ${ui.mtSubmitted ? `<div class="prompt-strip"><strong>Hậu kiểm:</strong> Đúng ${score}/${qs.length} câu. Chạm Soi dẫn chứng để nhảy tới đúng câu trong bài.</div>` : ''}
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
                              const k = resolveKnowledge(kid);
                              return k ? `<button type="button" class="know-link-btn" data-open-know="${escHtml(k.knowId)}">Xem lại kiến thức: ${escHtml(k.shortLabel)}</button>` : '';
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
                  ? `<button type="button" class="btn-crimson full-width" id="submitMtBtn">Nộp bài &amp; Giải phẫu đáp án</button>`
                  : `<button type="button" class="btn-primary full-width" id="restartMtBtn">Làm lại Micro-Test</button>`}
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
        if (st) st.textContent = `Đang ghi âm: ${formatSec(ui.recSeconds)}`;
      }, 1000);
    } catch (_) {
      showToast('Vui lòng cấp quyền Micro để ghi âm Speaking');
    }
  }

  function stopRecording() {
    stopSpeechRecognition();
    if (ui.recorder && ui.recorder.state !== 'inactive') ui.recorder.stop();
  }

  // PDF & Anki Exporters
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

      doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(15, 38, 71);
      doc.text(`IELTS CORE: MISTAKE BANK & VOCAB SHEET (TARGET ${store.targetBand})`, margin, y); y += 8;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(100, 116, 139);
      doc.text(`Date: ${new Date().toISOString().slice(0, 10)} | Module: IELTS ${store.examModule} | Exam: ${store.examDate}`, margin, y); y += 9;

      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(220, 69, 69);
      doc.text('1. PERSONAL MISTAKE BANK', margin, y); y += 6;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(15, 38, 71);
      (ui.mistakes.length ? ui.mistakes.slice(0, 25) : [{ category: 'No mistakes logged yet', original: '-', fix: 'Grade a Writing draft or Micro-Test' }]).forEach((m, i) => {
        checkPage(14);
        const lines = doc.splitTextToSize(`${i + 1}. [${toAsciiSafe(m.category)}] ${toAsciiSafe(m.original)} -> ${toAsciiSafe(m.fix)}`, maxW);
        doc.text(lines, margin, y); y += lines.length * 4.6 + 2;
      });

      y += 4; checkPage(16);
      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(15, 38, 71);
      doc.text('2. SAVED VOCABULARY (FSRS)', margin, y); y += 6;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
      const src = (ui.dbCards.length ? ui.dbCards : VOCAB_BANK).slice(0, 35);
      src.forEach((c, i) => {
        checkPage(10);
        const lines = doc.splitTextToSize(`${i + 1}. ${toAsciiSafe(c.word || c.base)} - ${toAsciiSafe(c.vi || '')}`, maxW);
        doc.text(lines, margin, y); y += lines.length * 4.5 + 1.5;
      });
      doc.save(`ielts-core-sheet-${new Date().toISOString().slice(0, 10)}.pdf`);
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
  // 10. DELEGATED EVENT LISTENERS
  // =========================================================================
  appMain.addEventListener('submit', (e) => {
    if (e.target.id === 'homeSearchForm') {
      e.preventDefault();
      const q = ui.homeQuery.trim();
      if (/^[a-zA-Z][a-zA-Z\s'-]{1,28}$/.test(q)) {
        openLiveVocabWord(q, '');
      } else {
        const hits = searchLessons(q);
        if (hits[0]) openLessonDirectly(hits[0].id);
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
      const meta = ((CURR42 && CURR42.APPENDIX && CURR42.APPENDIX.errorCodes) || []).find((x) => x.code === code) || { code, skill: 'writing', label: code, knowId: 'writing-t1-dynamic' };
      pushManualMistake({
        code: meta.code,
        skill: meta.skill,
        category: `${meta.code}: ${meta.label}`,
        lessonId: meta.knowId,
        original: orig,
        fix,
        rule: meta.label
      }).then(() => render());
    } else if (e.target.id === 'studyLogForm') {
      e.preventDefault();
      const skill = (document.getElementById('slSkill') || {}).value || 'Writing';
      const mins = Number((document.getElementById('slMins') || {}).value) || 30;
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
    } else if (e.target.id === 'kdBandSlider') {
      ui.sampleBand = ['5.0', '6.5', '8.0'][Number(e.target.value)] || '6.5';
      render();
    } else if (e.target.id === 'practiceDraftInput') {
      const val = e.target.value;
      store.drafts[ui.pWritingLessonId] = val;
      saveStore();
      const wcEl = document.getElementById('draftWordCount');
      const lesson = findLessonById(ui.pWritingLessonId);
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
      ui.rubricResult = null;
      ui.ltResult = null;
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

    // Home actions
    if (t.closest('#openSettingsBtn') || t.closest('#openSettingsFromProfile')) { openSettingsModal(); return; }
    if (t.closest('#toggleExamModuleBtn')) {
      store.examModule = store.examModule === 'Academic' ? 'General' : 'Academic';
      saveStore();
      render();
      showToast(`Đã chuyển sang IELTS ${store.examModule}`);
      return;
    }
    if (t.closest('#homeBellBtn') || t.closest('#homeGoFsrsBtn') || t.closest('#planFsrsBtn')) {
      ui.kSubTab = 'vocab';
      switchTab('knowledge', true);
      return;
    }
    if (t.closest('#homeGoGradeBtn')) {
      ui.pSubTab = 'writing';
      switchTab('practice', true);
      return;
    }
    if (t.closest('#planMicroBtn')) {
      ui.pSubTab = 'microtest';
      switchTab('practice', true);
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
      ui.kLessonId = null;
      switchTab('knowledge', true);
      return;
    }

    // Shared Knowledge Card Quick-View Bottom Sheet trigger (non-destructive)
    const openKnowBtn = t.closest('[data-open-know]');
    if (openKnowBtn) {
      openKnowledgeCardSheet(openKnowBtn.getAttribute('data-open-know'));
      return;
    }

    // 1-tap Push detected Rubric or LanguageTool mistake to Personal Mistake Bank
    const pushRubricBtn = t.closest('[data-push-rubric-err]');
    if (pushRubricBtn && ui.rubricResult && Array.isArray(ui.rubricResult.detectedMistakes)) {
      const m = ui.rubricResult.detectedMistakes[Number(pushRubricBtn.getAttribute('data-push-rubric-err'))];
      if (m) pushManualMistake(m).then(() => render());
      return;
    }
    const pushLtBtn = t.closest('[data-push-lt-err]');
    if (pushLtBtn && ui.ltResult && Array.isArray(ui.ltResult.matches)) {
      const m = ui.ltResult.matches[Number(pushLtBtn.getAttribute('data-push-lt-err'))];
      if (m) {
        const mapped = RUBRIC && RUBRIC.mapLtCategoryToLesson ? RUBRIC.mapLtCategoryToLesson(m.category, m.message) : { category: m.category, lessonId: 'grammar-sva' };
        pushManualMistake({
          skill: 'writing',
          category: mapped.category,
          lessonId: mapped.lessonId,
          original: m.bad || m.contextTarget || '',
          fix: (m.replacements && m.replacements[0]) || 'Kiểm tra lại ngữ pháp câu này',
          rule: m.message
        }).then(() => render());
      }
      return;
    }

    // Direct lesson jump
    const jumpBtn = t.closest('[data-jump-lesson]');
    if (jumpBtn) {
      openLessonDirectly(jumpBtn.getAttribute('data-jump-lesson'));
      return;
    }

    // Vocab 360 hits & lookup triggers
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

    // Knowledge subtabs & 3-level drill-down + breadcrumb
    const kSubBtn = t.closest('[data-k-subtab]');
    if (kSubBtn) {
      stopSprintTimer();
      ui.reviewMode = null;
      ui.kSubTab = kSubBtn.getAttribute('data-k-subtab');
      render();
      return;
    }
    const kSkillBtn = t.closest('[data-k-skill]');
    if (kSkillBtn) { ui.kSkill = kSkillBtn.getAttribute('data-k-skill'); ui.kPart = null; ui.kLessonId = null; render(); return; }
    const kPartBtn = t.closest('[data-k-part]');
    if (kPartBtn) { ui.kPart = kPartBtn.getAttribute('data-k-part'); ui.kLessonId = null; render(); return; }
    const kLessonBtn = t.closest('[data-k-lesson]');
    if (kLessonBtn) { ui.kLessonId = kLessonBtn.getAttribute('data-k-lesson'); ui.kdTab = 'quick'; ui.sampleBand = '6.5'; render(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    const kdTabBtn = t.closest('[data-kd-tab]');
    if (kdTabBtn) { ui.kdTab = kdTabBtn.getAttribute('data-kd-tab'); render(); return; }
    const bcBtn = t.closest('[data-bc-level]');
    if (bcBtn) {
      const lvl = bcBtn.getAttribute('data-bc-level');
      if (lvl === 'root') { ui.kSkill = null; ui.kPart = null; ui.kLessonId = null; }
      else if (lvl === 'skill') { ui.kPart = null; ui.kLessonId = null; }
      else if (lvl === 'part') { ui.kLessonId = null; }
      render();
      return;
    }
    const kGramBtn = t.closest('[data-k-grammar]');
    if (kGramBtn) { ui.kGrammarId = kGramBtn.getAttribute('data-k-grammar'); ui.kCurrGramId = null; ui.sampleBand = '6.5'; render(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    const kCurrGramBtn = t.closest('[data-k-curr-gram]');
    if (kCurrGramBtn) { ui.kCurrGramId = kCurrGramBtn.getAttribute('data-k-curr-gram'); ui.kGrammarId = null; ui.kdTab = 'quick'; render(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (t.closest('#backGrammarListBtn') || t.closest('#backGrammarListBtn2')) { ui.kGrammarId = null; ui.kCurrGramId = null; render(); return; }

    // Progress subtabs & Appendix A-G interactive actions
    const progSub = t.closest('[data-prog-subtab]');
    if (progSub) { ui.progSubTab = progSub.getAttribute('data-prog-subtab'); render(); return; }
    const mfBtn = t.closest('[data-mistake-filter]');
    if (mfBtn) { ui.mistakeFilter = mfBtn.getAttribute('data-mistake-filter'); render(); return; }
    const cycBtn = t.closest('[data-cycle-status]');
    if (cycBtn) {
      const key = cycBtn.getAttribute('data-cycle-status');
      const curr = store.mistakeStatus[key] || 'New';
      const next = curr === 'New' ? 'Practising' : curr === 'Practising' ? 'Retested' : 'New';
      store.mistakeStatus[key] = next;
      saveStore();
      render();
      showToast(`Trạng thái lỗi: ${next}`);
      return;
    }
    const delSl = t.closest('[data-del-studylog]');
    if (delSl) {
      const idx = Number(delSl.getAttribute('data-del-studylog'));
      if (idx >= 0 && idx < store.studyLogs.length) {
        store.studyLogs.splice(idx, 1);
        saveStore();
        render();
        showToast('Đã xóa dòng nhật ký học');
      }
      return;
    }

    // Level 4 Knowledge Card controls
    const bandPick = t.closest('[data-band-pick]');
    if (bandPick) { ui.sampleBand = bandPick.getAttribute('data-band-pick'); render(); return; }
    if (t.closest('#copyFormula3Btn')) {
      const lid = ui.kSubTab === 'grammar' ? ui.kGrammarId : ui.kLessonId;
      const lesson = findLessonById(lid);
      if (lesson) {
        const txt = extractThreeSteps(lesson).map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join('\n');
        copyText(txt, 'Đã sao chép công thức 3 bước');
      }
      return;
    }
    if (t.closest('#kdSpeak10Btn') || t.closest('#kdSpeak085Btn')) {
      const rate = t.closest('#kdSpeak085Btn') ? 0.85 : 1.0;
      const lid = ui.kSubTab === 'grammar' ? ui.kGrammarId : ui.kLessonId;
      const lesson = findLessonById(lid);
      if (lesson) {
        const mp = BAND_MORPH_SAMPLES[lesson.id];
        const spoken = (mp && mp[ui.sampleBand] && mp[ui.sampleBand].text) || (lesson.sample && lesson.sample.text) || '';
        speakText(spoken, rate);
      }
      return;
    }
    if (t.closest('#kdStopSpeakBtn')) { stopSpeech(); return; }

    const toggleDoneBtn = t.closest('#kdToggleDoneBtn');
    if (toggleDoneBtn) {
      const id = toggleDoneBtn.getAttribute('data-done-id');
      const idx = store.masteredLessons.indexOf(id);
      if (idx >= 0) { store.masteredLessons.splice(idx, 1); showToast('Đã bỏ đánh dấu hoàn thành'); }
      else { store.masteredLessons.push(id); showToast('Đã đánh dấu hoàn thành bài học'); }
      saveStore();
      render();
      return;
    }

    const practiceNowBtn = t.closest('#kdPracticeNowBtn');
    if (practiceNowBtn) {
      const id = practiceNowBtn.getAttribute('data-practice-id');
      const lesson = findLessonById(id);
      if (lesson) {
        if (lesson.category === 'wt1' || lesson.category === 'wt2') {
          ui.pSubTab = 'writing';
          ui.pWritingLessonId = lesson.id;
        } else if (lesson.category === 'speaking') {
          ui.pSubTab = 'speaking';
          ui.speakLabPart = lesson.id === 'speak-part2' ? 'part2' : lesson.id === 'speak-part3' ? 'part3' : 'part1';
        } else if (lesson.category === 'reading' || lesson.category === 'listening') {
          ui.pSubTab = 'microtest';
        } else {
          ui.pSubTab = 'writing';
        }
        switchTab('practice', true);
      }
      return;
    }

    // Practice subtabs & Writing Rubric
    const pSubBtn = t.closest('[data-p-subtab]');
    if (pSubBtn) { stopSpeech(); stopExamTimer(); ui.pSubTab = pSubBtn.getAttribute('data-p-subtab'); render(); return; }

    if (t.closest('#loadBuggyBtn')) {
      const wp = WRITING_PROMPTS[ui.pWritingLessonId];
      if (wp && wp.buggySample) {
        store.drafts[ui.pWritingLessonId] = wp.buggySample;
        saveStore();
        render();
        showToast('Đã chèn bài mẫu có lỗi để test chấm điểm');
      }
      return;
    }

    if (t.closest('#runRubricBtn') && RUBRIC) {
      const lesson = findLessonById(ui.pWritingLessonId);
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
        showToast(`Đã chấm chuẩn IELTS: Band ${res.overallBand.toFixed(1)}`);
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
      if (!text) { showToast('Hãy nhập văn bản trước khi kiểm tra LanguageTool'); return; }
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

    // Micro-Test, Dictation & WaveSurfer
    const mtBtn = t.closest('[data-start-mt]');
    if (mtBtn) { startMicroTest(mtBtn.getAttribute('data-start-mt')); return; }
    if (t.closest('#closeMtBtn')) { stopSpeech(); stopMtTimer(); ui.mtActive = null; render(); return; }
    const mtPaneBtn = t.closest('[data-mt-pane]');
    if (mtPaneBtn) { ui.mtPane = mtPaneBtn.getAttribute('data-mt-pane'); render(); return; }
    if (t.closest('#mtToggleHlBtn')) { ui.mtHighlightMode = !ui.mtHighlightMode; render(); return; }
    const mtSent = t.closest('[data-mt-sent]');
    if (mtSent && ui.mtHighlightMode) { const i = Number(mtSent.getAttribute('data-mt-sent')); ui.mtHighlightedSents[i] = !ui.mtHighlightedSents[i]; render(); return; }
    const mtAns = t.closest('[data-mt-ans]');
    if (mtAns && !ui.mtSubmitted) { ui.mtAnswers[mtAns.getAttribute('data-mt-ans')] = mtAns.getAttribute('data-mt-val'); render(); return; }
    if (t.closest('#submitMtBtn')) { submitMicroTest(); return; }
    if (t.closest('#restartMtBtn') && ui.mtActive) { startMicroTest(ui.mtActive.skill); return; }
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
      if (!typed) { showToast('Hãy gõ câu bạn nghe được trước khi chấm'); return; }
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
    if (t.closest('#wsSetABtn') && wsInstance) { ui.wsLoopA = wsInstance.getCurrentTime(); showToast(`Đã đặt điểm A (${ui.wsLoopA.toFixed(1)}s)`); render(); return; }
    if (t.closest('#wsSetBBtn') && wsInstance) { ui.wsLoopB = wsInstance.getCurrentTime(); showToast(`Đang lặp A đến B (${ui.wsLoopB.toFixed(1)}s)`); render(); return; }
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
          ui.scannerReadingMeta = art; ui.scannerInput = art.extract;
          const r = scanExternalText(art.extract);
          ui.scannerResultHtml = r.html; ui.scannerFoundCount = r.count;
          showToast(`Đã tải bài đọc: ${art.title}`);
        } else { showToast('Không tải được Wikipedia (kiểm tra mạng)'); }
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

    // FSRS Review Studio actions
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
          showToast('Đã hoàn thành lượt ôn tập FSRS');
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
        if (ui.sprintMatched.length >= ui.sprintPairs.length) { stopSprintTimer(); ui.sprintDone = true; showToast('Hoàn thành 6/6 cặp Paraphrase'); }
      } else { ui.sprintMistakes += 1; ui.sprintLeftPick = null; showToast('Chưa khớp, thử lại'); }
      render();
      return;
    }
    const delVocab = t.closest('[data-del-vocab]');
    if (delVocab) {
      const w = delVocab.getAttribute('data-del-vocab');
      removeVocabEntry(w).then((rem) => { if (rem) showToast(`Đã xóa "${rem.base}"`, () => saveVocabEntry(rem)); });
      return;
    }

    // Progress & Exporters
    const delMis = t.closest('[data-del-mistake]');
    if (delMis && DB) { DB.deleteMistake(Number(delMis.getAttribute('data-del-mistake'))).then(() => refreshDbState(true)); return; }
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
    if (t.closest('#clearApiCacheBtn') && LIVE_API) { LIVE_API.clearCache(); showToast('Đã xóa cache API offline'); render(); return; }
  });

  // =========================================================================
  // 11. BOOTSTRAP, DEXIE INIT & SERVICE WORKER
  // =========================================================================
  updateStreak();
  updateBadges();
  render();

  if (DB && DB.isAvailable) {
    DB.initAndMigrate(store).then(() => refreshDbState(true));
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
