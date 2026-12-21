/* ==========================================================================
   IELTS CORE COMPANION — Application Logic
   ========================================================================== */

(function () {
  'use strict';

  const { CATEGORIES, VOCAB_BANK, LESSONS, IDEA_TOPICS, LENS_META, BASIC_WORDS_45 } = window.IELTS_DATA;
  const LESSON_VOCAB = (window.IELTS_VOCAB_PACK && window.IELTS_VOCAB_PACK.LESSON_VOCAB) || {};
  const VISUALS = (window.IELTS_VISUALS && window.IELTS_VISUALS.VISUALS) || {};
  const {
    ANNOTATED_SAMPLES = {},
    CONTRAST_PAIRS = {},
    SPOT_TRAPS = {},
    WRITING_PROMPTS = {},
    SPEAKING_PROMPTS = {},
    PARAPHRASE_MATRIX = [],
    ROADMAP_PHASES = [],
    LEARNING_OBJECTIVES = {},
    BAND_MORPH_SAMPLES = {},
    MICRO_TESTS = { reading: [], listening: [] },
    DICTATION_SETS = []
  } = window.IELTS_PEDAGOGY || {};
  const LIVE_API = window.IELTS_LIVE_API || null;
  const DB = window.IELTS_DB || null;
  const RUBRIC = window.IELTS_RUBRIC || null;

  const OFFICIAL_PRACTICE_LINKS = [
    {
      badge: 'British Council • Listening',
      title: 'Academic Listening (Audio + Transcript + Answer Key)',
      desc: 'Đề nghe chính thống có sẵn file audio, script và đáp án để đối chiếu bẫy distractor.',
      url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening',
      skills: ['listening']
    },
    {
      badge: 'British Council • Reading & Mock',
      title: 'Academic Reading & Free Mock Tests',
      desc: 'Bộ đề đọc học thuật chuẩn format thi thật kèm đáp án chi tiết.',
      url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic',
      skills: ['reading']
    },
    {
      badge: 'British Council • Thi máy thật',
      title: 'IELTS Familiarisation Test (Giao diện thi máy tính)',
      desc: 'Trải nghiệm đúng giao diện phòng thi IELTS trên máy tính chính thức.',
      url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test',
      skills: ['reading', 'listening', 'computer']
    },
    {
      badge: 'IDP Official • 75 Free Tests',
      title: 'IDP 75 Free IELTS Practice Tests (All Skills)',
      desc: 'Kho 75 đề luyện tập miễn phí chính thức từ IDP cho đủ 4 kỹ năng.',
      url: 'https://ielts.idp.com/prepare/all-test-types/all-skills/practice-test',
      skills: ['reading', 'listening', 'computer']
    },
    {
      badge: 'DOL Tự học • Linearthinking',
      title: 'DOL Tự học — Free IELTS Online Test',
      desc: 'Kho đề Cambridge miễn phí kèm giải thích chi tiết từng câu & Linearthinking.',
      url: 'https://tuhoc.dolenglish.vn/luyen-thi-ielts/free-ielts-online-test',
      skills: ['reading', 'listening', 'computer']
    },
    {
      badge: 'STUDY4 • Luyện đề & Micro-Test',
      title: 'STUDY4 — Luyện thi IELTS Online',
      desc: 'Luyện từng Part/Passage riêng lẻ, chấm điểm tự động & có cộng đồng giải thích.',
      url: 'https://study4.com/',
      skills: ['reading', 'listening', 'computer']
    },
    {
      badge: 'IELTS Online Tests • Kho đề lớn',
      title: 'IELTS Online Tests (Computer Simulator)',
      desc: 'Hàng trăm đề thi thử Reading & Listening mô phỏng giao diện thi máy quốc tế.',
      url: 'https://ieltsonlinetests.com/',
      skills: ['reading', 'listening', 'computer']
    }
  ];

  const LESSON_COLLOC_KEYWORDS = {
    'wt1-dynamic': 'trend',
    'wt1-static': 'spending',
    'wt1-process': 'production',
    'wt1-maps': 'development',
    'wt1-mixed': 'pollution',
    'wt1-future': 'energy',
    'wt1-table-pie': 'consumption',
    'wt2-opinion': 'transport',
    'wt2-discussion': 'education',
    'wt2-outweigh': 'technology',
    'wt2-problem-solution': 'health',
    'wt2-two-part': 'shopping',
    'wt2-paragraph-style': 'argument',
    'read-tfng-ynng': 'evidence',
    'read-mcq': 'research',
    'read-completion': 'discovery',
    'read-headings': 'history',
    'read-features-info': 'theory',
    'read-endings': 'impact',
    'list-part1': 'booking',
    'list-part2': 'facility',
    'list-part3': 'project',
    'list-part4': 'environment',
    'list-mcq-matching': 'event',
    'speak-part1': 'hobby',
    'speak-part2': 'memory',
    'speak-part3': 'society',
    'speak-pronunciation': 'speech'
  };

  const IDEA_TOPIC_KEYWORDS = {
    'education': 'education',
    'tech-ai': 'technology',
    'environment': 'environment',
    'work-remote': 'employment',
    'health': 'health',
    'transport': 'transport',
    'culture': 'culture',
    'hobbies': 'leisure',
    'accommodation': 'housing',
    'housing': 'housing',
    'government': 'government',
    'crime': 'crime',
    'economy': 'economy',
    'media': 'media',
    'science-health': 'medicine',
    'family': 'family'
  };

  // =========================================================================
  // 1. PERSISTENT STATE (localStorage)
  // =========================================================================
  const STORAGE_KEY = 'ielts_core_companion_v1';

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed.theme || 'light',
          pinned: Array.isArray(parsed.pinned) ? parsed.pinned : [],
          savedVocab: Array.isArray(parsed.savedVocab) ? parsed.savedVocab : [],
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
          checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
          drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
          masteredLessons: Array.isArray(parsed.masteredLessons) ? parsed.masteredLessons : [],
          lastWritingBands: parsed.lastWritingBands && typeof parsed.lastWritingBands === 'object' ? parsed.lastWritingBands : { wt1: null, wt2: null },
          streak: Number(parsed.streak) || 1,
          lastVisit: parsed.lastVisit || ''
        };
      }
    } catch (_) {}
    return { theme: 'light', pinned: [], savedVocab: [], notes: {}, checks: {}, drafts: {}, mastered: [], progress: {}, masteredLessons: [], lastWritingBands: { wt1: null, wt2: null }, streak: 1, lastVisit: '' };
  }

  let store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
    updateNotebookBadge();
  }

  // Runtime UI state
  const ui = {
    tab: 'library',          // library | vocab | scanner | ideas | notebook
    homeView: 'roadmap',     // roadmap | lookup
    roadmapFilter: 'all',    // all | todo | doing | done
    collapsedPhases: { 'phase-2': true, 'phase-3': true, 'phase-4': true },
    trapPicks: {},           // { "lessonId_idx": "pickedOption" }
    selectedCat: null,       // null or category id
    searchQuery: '',
    activeLessonId: null,
    activeSegment: 'core',   // core | templates | vocab | grammar | sample | practice
    xrayMode: false,
    xrayFilters: { ta: false, cc: false, lr: false, gra: false },
    xrayTooltip: null,       // { crit, phrase, reason }
    sampleBand: '6.5',       // '5.0' | '6.5' | '8.0'
    linearMode: false,
    customLessons: [],
    customModalOpen: false,
    mtActive: null,          // active Micro-Test object
    mtPane: 'passage',       // 'passage' | 'questions' (mobile switch)
    mtTimerId: null,
    mtSec: 600,
    mtAnswers: {},
    mtSubmitted: false,
    mtFocusEvIdx: null,
    mtHighlightMode: false,
    mtHighlightedSents: {},
    mtShowTranscript: false,
    dicIdx: 0,
    dicInput: '',
    dicRate: 1.0,
    dicResult: null,
    linksFilter: 'all',      // 'all' | 'reading' | 'listening' | 'computer'
    wsLoopA: null,
    wsLoopB: null,
    wsRate: 1.0,
    drillMode: 'off',        // off | hide-vi | hide-en
    vocabHubCat: 'all',      // all | paraphrase | wt1 | wt2 | reading | listening | speaking | grammar
    vocabHubQuery: '',
    vocabLiveLoading: false,
    vocabLiveResult: null,
    vocabLiveError: '',
    vocabLiveWord: '',
    linterResults: null,
    ltLoading: false,
    ltResult: null,
    rubricLoading: false,
    rubricResult: null,
    mistakes: [],
    testLogs: [],
    speakLabPart: 'part1',
    speakTranscript: '',
    speakInterim: '',
    speakDurationSec: 30,
    speakAnalysis: null,
    speakPronChecks: { endings: false, stress: false, chunking: false },
    speechRec: null,
    speechRecSupported: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    lessonCollocLoading: false,
    lessonCollocs: {},
    scannerReadingLoading: false,
    scannerReadingMeta: null,
    ideaCollocLoading: false,
    ideaLiveCollocs: {},
    examTimerId: null,
    examTimerSec: 0,
    examTimerLabel: '',
    flashcardActive: false,
    fcQueue: [],
    fcIndex: 0,
    fcFlipped: false,
    dbReady: false,
    dbCards: [],
    dueCards: [],
    reviewMode: null,        // null | 'cloze' | 'upgrade' | 'sprint' | 'shadow'
    reviewQueue: [],
    reviewIdx: 0,
    reviewRevealed: false,
    reviewInput: '',
    reviewCheckState: '',    // '' | 'ok' | 'wrong'
    sprintTimerId: null,
    sprintSec: 60,
    sprintPairs: [],
    sprintRightOrder: [],
    sprintLeftPick: null,
    sprintMatched: [],
    sprintMistakes: 0,
    sprintDone: false,
    activeIdeaTopic: IDEA_TOPICS[0].id,
    activeNotebookTab: 'vocab', // default to FSRS Review / Vocab tab in Notebook!
    scannerInput: '',
    scannerResultHtml: '',
    scannerFoundCount: 0,
    voiceGender: 'female',   // female | male
    speechRate: 1.0,
    isSpeaking: false,
    activeVocab: null,
    mp3Url: null,
    mp3Name: '',
    recorder: null,
    recChunks: [],
    recUrl: null,
    recTimer: null,
    recSeconds: 0,
    isRecording: false
  };

  // DOM References
  const appMain = document.getElementById('appMain');
  const globalSearchWrap = document.getElementById('globalSearchWrap');
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const quickChips = document.getElementById('quickChips');
  const themeToggle = document.getElementById('themeToggle');
  const vibeLabel = document.getElementById('vibeLabel');
  const notebookBadge = document.getElementById('notebookBadge');
  const navButtons = Array.from(document.querySelectorAll('.nav-item'));

  // Bottom Sheet DOM
  const vocabBackdrop = document.getElementById('vocabBackdrop');
  const sheetCloseBtn = document.getElementById('sheetCloseBtn');
  const sheetVocabWord = document.getElementById('sheetVocabWord');
  const sheetVocabIpa = document.getElementById('sheetVocabIpa');
  const sheetVocabBand = document.getElementById('sheetVocabBand');
  const sheetVocabVi = document.getElementById('sheetVocabVi');
  const sheetVocabSimple = document.getElementById('sheetVocabSimple');
  const sheetVocabEx = document.getElementById('sheetVocabEx');
  const sheetSpeakBtn = document.getElementById('sheetSpeakBtn');
  const sheetSaveBtn = document.getElementById('sheetSaveBtn');
  const sheetSaveLabel = document.getElementById('sheetSaveLabel');
  const sheetVocabCollocRow = document.getElementById('sheetVocabCollocRow');
  const sheetVocabCollocs = document.getElementById('sheetVocabCollocs');
  const sheetVocabTags = document.getElementById('sheetVocabTags');
  const sheetYouGlishLink = document.getElementById('sheetYouGlishLink');
  const sheetSkellLink = document.getElementById('sheetSkellLink');

  // Toast DOM
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const toastUndo = document.getElementById('toastUndo');
  let toastTimeout = null;
  let undoCallback = null;

  // =========================================================================
  // 2. HELPERS (Sanitization, Diacritic Search, Toast, Copy)
  // =========================================================================
  function escHtml(str) {
    return String(str)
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
    toastText.textContent = msg;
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
      navigator.clipboard.writeText(text)
        .then(() => showToast(label || 'Đã sao chép vào bộ nhớ tạm'))
        .catch(() => fallbackCopy(text, label));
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
    try {
      document.execCommand('copy');
      showToast(label || 'Đã sao chép');
    } catch (_) {
      showToast('Không thể sao chép tự động trên trình duyệt này');
    }
    document.body.removeChild(ta);
  }

  // =========================================================================
  // 3. VOCABULARY AUTO-HIGHLIGHT ENGINE (Band 4.5-5.0 -> 5.5-6.5+)
  // =========================================================================
  // Build lookup map including base + inflected forms
  const vocabLookup = new Map();
  const vocabTerms = [];

  VOCAB_BANK.forEach((item) => {
    const forms = new Set([item.w.toLowerCase(), item.base.toLowerCase()]);
    const b = item.base.toLowerCase();
    if (!b.includes(' ')) {
      forms.add(b + 's');
      forms.add(b + 'es');
      forms.add(b + 'ed');
      forms.add(b + 'd');
      forms.add(b + 'ing');
      if (b.endsWith('e')) forms.add(b.slice(0, -1) + 'ing');
      if (b.endsWith('y')) {
        forms.add(b.slice(0, -1) + 'ies');
        forms.add(b.slice(0, -1) + 'ied');
      }
    }
    forms.forEach((f) => {
      if (!vocabLookup.has(f)) {
        vocabLookup.set(f, item);
        vocabTerms.push(f);
      }
    });
  });

  // Sort longest first so multi-word phrases like "remained unchanged" match before single words
  vocabTerms.sort((a, b) => b.length - a.length);
  const vocabRegex = new RegExp('\\b(' + vocabTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi');

  function highlightKnownVocab(text) {
    const safe = escHtml(text);
    return safe.replace(vocabRegex, (match) => {
      const key = match.toLowerCase();
      return `<button type="button" class="vocab-hit" data-vocab-key="${escHtml(key)}" aria-label="Xem nghĩa từ ${escHtml(match)}">${match}</button>`;
    });
  }

  // Scanner engine: highlights curated Band 5.5-6.5+ words + heuristic advanced words
  const ACADEMIC_SUFFIX_RE = /(tion|sion|ment|ity|ance|ence|ive|ous|able|ible|ize|ise|logy|ship|ward|ated|ising|izing)$/i;

  function scanExternalText(rawText) {
    const safe = escHtml(rawText);
    const foundSet = new Set();

    // Step 1: mark curated dictionary matches with placeholders so regex doesn't double-wrap
    const tokens = [];
    let processed = safe.replace(vocabRegex, (match) => {
      const key = match.toLowerCase();
      const item = vocabLookup.get(key);
      foundSet.add(item ? item.base : key);
      const idx = tokens.length;
      tokens.push(`<button type="button" class="vocab-hit" data-vocab-key="${escHtml(key)}">${match}</button>`);
      return `__VTOK_${idx}__`;
    });

    // Step 2: Oxford 5000 CEFR B2/C1 + AWL 570 detection + heuristic fallback
    processed = processed.replace(/\b([A-Za-z]{5,})\b/g, (word) => {
      if (word.startsWith('__VTOK_')) return word;
      const lower = word.toLowerCase();
      if (BASIC_WORDS_45.has(lower)) return word;
      if (LIVE_API && LIVE_API.isBasicCEFR(lower)) return word;

      const cefr = LIVE_API ? LIVE_API.getWordCEFR(lower) : '';
      const isAwl = LIVE_API ? LIVE_API.isAWLWord(lower) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2' || isAwl) {
        foundSet.add(lower);
        return `<button type="button" class="vocab-hit${isAwl ? ' is-awl' : ''}" data-vocab-custom="${escHtml(word)}" data-cefr="${cefr}" data-awl="${isAwl ? '1' : ''}">${word}</button>`;
      }
      if (!cefr && lower.length >= 7 && (lower.length >= 9 || ACADEMIC_SUFFIX_RE.test(lower))) {
        foundSet.add(lower);
        return `<button type="button" class="vocab-hit" data-vocab-custom="${escHtml(word)}">${word}</button>`;
      }
      return word;
    });

    // Restore placeholders
    processed = processed.replace(/__VTOK_(\d+)__/g, (_, i) => tokens[Number(i)]);
    return { html: processed.replace(/\n/g, '<br>'), count: foundSet.size };
  }

  // =========================================================================
  // 4. WEB SPEECH API (1.0x / 0.85x + Male/Female Voice + Dialogue)
  // =========================================================================
  let cachedVoices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(gender) {
    const enVoices = cachedVoices.filter((v) => /^en(-|_)/i.test(v.lang));
    if (!enVoices.length) return null;
    const femaleHints = /(female|samantha|victoria|karen|zira|hazel|susan|libby|sonia|google uk english female|google us english)/i;
    const maleHints = /(male|daniel|alex|david|george|ryan|mark|arthur|google uk english male)/i;

    const target = enVoices.find((v) => (gender === 'male' ? maleHints.test(v.name) : femaleHints.test(v.name)));
    if (target) return target;
    return gender === 'male' ? (enVoices[1] || enVoices[0]) : enVoices[0];
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    ui.isSpeaking = false;
  }

  function speakText(text, rate, gender) {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ đọc giọng nói (Web Speech API)');
      return;
    }
    stopSpeech();
    const clean = text.replace(/\s*\/\s*/g, ', ');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-GB';
    utter.rate = rate || ui.speechRate || 1.0;
    const voice = pickVoice(gender || ui.voiceGender);
    if (voice) utter.voice = voice;
    utter.pitch = (gender || ui.voiceGender) === 'male' ? 0.92 : 1.06;
    ui.isSpeaking = true;
    utter.onend = () => { ui.isSpeaking = false; };
    utter.onerror = () => { ui.isSpeaking = false; };
    window.speechSynthesis.speak(utter);
  }

  function speakDialogue(dialogueArr, rate) {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ đọc giọng nói');
      return;
    }
    stopSpeech();
    ui.isSpeaking = true;
    dialogueArr.forEach((turn, idx) => {
      const utter = new SpeechSynthesisUtterance(turn.line);
      utter.lang = 'en-GB';
      utter.rate = rate || ui.speechRate || 1.0;
      const v = pickVoice(turn.role);
      if (v) utter.voice = v;
      utter.pitch = turn.role === 'male' ? 0.88 : 1.1;
      if (idx === dialogueArr.length - 1) {
        utter.onend = () => { ui.isSpeaking = false; };
      }
      window.speechSynthesis.speak(utter);
    });
  }

  // =========================================================================
  // 5. VOCAB INSPECTOR BOTTOM SHEET
  // =========================================================================
  let lastFocusedEl = null;

  function openVocabSheet(vocabObj) {
    lastFocusedEl = document.activeElement;
    ui.activeVocab = vocabObj;
    const displayWord = vocabObj.base || vocabObj.w;
    const isAwl = Boolean(vocabObj.isAWL || (LIVE_API && LIVE_API.isAWLWord(displayWord)));
    const isAcl = Boolean(vocabObj.isACL || (LIVE_API && LIVE_API.isACLCollocation(displayWord)));

    sheetVocabWord.textContent = displayWord;
    sheetVocabIpa.textContent = [vocabObj.ipa, vocabObj.pos ? `(${vocabObj.pos})` : ''].filter(Boolean).join('  ');
    sheetVocabBand.textContent = vocabObj.cefr ? `${vocabObj.cefr} • Band ${vocabObj.band || '6.0+'}` : `Band ${vocabObj.band || '6.0+'}`;
    if (sheetVocabTags) {
      let tagsHtml = '';
      if (isAwl) tagsHtml += '<span class="awl-pill">AWL</span>';
      if (isAcl) tagsHtml += '<span class="acl-pill">ACL</span>';
      sheetVocabTags.innerHTML = tagsHtml;
    }
    if (sheetYouGlishLink && LIVE_API) {
      sheetYouGlishLink.href = LIVE_API.getYouGlishUrl(displayWord);
    }
    if (sheetSkellLink && LIVE_API) {
      sheetSkellLink.href = LIVE_API.getSkellUrl(displayWord);
    }

    sheetVocabVi.textContent = vocabObj.vi;
    sheetVocabSimple.textContent = vocabObj.simple45 || '—';
    sheetVocabEx.textContent = vocabObj.ex || '';

    if (sheetVocabCollocRow && sheetVocabCollocs) {
      const chips = [
        ...(Array.isArray(vocabObj.collocations) ? vocabObj.collocations : []),
        ...(Array.isArray(vocabObj.synonyms) ? vocabObj.synonyms : [])
      ].slice(0, 8);
      if (chips.length) {
        sheetVocabCollocs.innerHTML = chips.map((c) => `<span class="connector-tag">${escHtml(c)}</span>`).join('');
        sheetVocabCollocRow.classList.remove('hidden');
      } else {
        sheetVocabCollocRow.classList.add('hidden');
        sheetVocabCollocs.innerHTML = '';
      }
    }

    const isSaved = isTermSaved(displayWord);
    sheetSaveLabel.textContent = isSaved ? 'Đã lưu trong sổ tay' : 'Lưu vào sổ tay (FSRS)';
    sheetSaveBtn.classList.toggle('primary', !isSaved);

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

    const loadingObj = {
      base: word,
      w: word,
      band: cefrHint === 'C1' || cefrHint === 'C2' ? '7.0+' : '6.0+',
      cefr: cefrHint || (LIVE_API ? LIVE_API.getWordCEFR(word) : ''),
      ipa: 'Đang tra IPA & phát âm...',
      vi: 'Đang tải nghĩa tiếng Việt & Collocation...',
      simple45: 'Đang tìm từ đồng nghĩa dễ nhớ...',
      ex: `Đang tải ví dụ thực tế cho "${word}"...`,
      audio: ''
    };
    openVocabSheet(loadingObj);

    if (!LIVE_API) return;
    const live = await LIVE_API.lookupWordFull(word);
    // Ensure user didn't close or open a different word while fetching
    if (!vocabBackdrop.classList.contains('open') || !ui.activeVocab || (ui.activeVocab.base || '').toLowerCase() !== lower) {
      return;
    }
    if (!live) {
      openVocabSheet({
        base: word,
        w: word,
        band: loadingObj.band,
        cefr: loadingObj.cefr,
        ipa: 'Chế độ offline',
        vi: 'Chưa có mạng để tra tự động — bạn vẫn có thể nghe phát âm máy và lưu vào Sổ tay.',
        simple45: 'Đoán nghĩa theo ngữ cảnh trong câu',
        ex: `Highlighted term: "${word}".`
      });
      return;
    }

    openVocabSheet({
      base: live.word || word,
      w: live.word || word,
      pos: live.partOfSpeech || '',
      band: live.cefr === 'C1' || live.cefr === 'C2' ? '7.0+' : '6.0+',
      cefr: live.cefr || loadingObj.cefr || '',
      ipa: live.phonetic || '',
      audio: live.audio || '',
      vi: live.vi || live.definition || 'Từ học thuật nâng cao (bấm nghe phát âm & lưu sổ tay).',
      simple45: live.synonyms && live.synonyms.length ? live.synonyms.slice(0, 3).join(' / ') : (live.definition ? live.definition.slice(0, 90) : '—'),
      ex: live.example || live.definition || `Example term: "${word}".`,
      collocations: live.collocations || [],
      synonyms: live.synonyms || []
    });
  }

  function closeVocabSheet() {
    if (document.activeElement && vocabBackdrop.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function' && document.contains(lastFocusedEl)) {
      lastFocusedEl.focus();
    }
    vocabBackdrop.classList.remove('open');
    vocabBackdrop.setAttribute('aria-hidden', 'true');
  }

  sheetCloseBtn.addEventListener('click', closeVocabSheet);
  vocabBackdrop.addEventListener('click', (e) => {
    if (e.target === vocabBackdrop) closeVocabSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && vocabBackdrop.classList.contains('open')) {
      closeVocabSheet();
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.hasAttribute('data-reveal')) {
      e.preventDefault();
      e.target.classList.toggle('revealed');
    } else if (e.key === 'Enter' && e.target && e.target.id === 'vocabHubSearch') {
      const btn = document.getElementById('runLiveDictBtn');
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    }
  });

  sheetSpeakBtn.addEventListener('click', () => {
    if (ui.activeVocab) {
      const phrase = ui.activeVocab.base || ui.activeVocab.w;
      if (LIVE_API && ui.activeVocab.audio) {
        LIVE_API.playAudioUrl(ui.activeVocab.audio, () => speakText(phrase, 0.92, ui.voiceGender));
      } else {
        speakText(phrase, 0.92, ui.voiceGender);
      }
    }
  });

  async function refreshDbCards(shouldRender) {
    if (!DB || !DB.isAvailable) return;
    const [all, due, mistakes, logs] = await Promise.all([
      DB.getAllVocabCards(),
      DB.getDueCards(Date.now()),
      DB.getMistakes(40),
      DB.getTestLogs(30)
    ]);
    ui.dbCards = all;
    ui.dueCards = due;
    ui.mistakes = mistakes || [];
    ui.testLogs = logs || [];
    ui.dbReady = true;
    store.savedVocab = all.map((c) => ({
      id: c.id,
      base: c.word,
      ipa: c.ipa || '',
      band: c.band || '6.0+',
      cefr: c.cefr || '',
      isAWL: Boolean(c.isAWL),
      isACL: Boolean(c.isACL),
      vi: c.vi || '',
      simple45: c.simple45 || '',
      ex: c.ex || '',
      audio: c.audio || '',
      due: c.due,
      reps: c.reps || 0,
      state: c.state || 0
    }));
    saveStore();
    if (shouldRender) render();
  }

  async function saveVocabEntry(entry) {
    const word = String(entry.base || entry.word || '').trim();
    if (!word) return;
    const lower = word.toLowerCase();
    const isAwl = Boolean(entry.isAWL || (LIVE_API && LIVE_API.isAWLWord(word)));
    const isAcl = Boolean(entry.isACL || (LIVE_API && LIVE_API.isACLCollocation(word)));
    const payload = {
      base: word,
      word,
      ipa: entry.ipa || '',
      band: entry.band || '6.0+',
      cefr: entry.cefr || (LIVE_API ? LIVE_API.getWordCEFR(word) : '') || '',
      isAWL: isAwl,
      isACL: isAcl,
      vi: entry.vi || '',
      simple45: entry.simple45 || '',
      ex: entry.ex || '',
      audio: entry.audio || '',
      sourceLesson: entry.sourceLesson || ui.activeLessonId || (ui.tab === 'scanner' ? 'scanner' : ui.tab)
    };
    const existIdx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === lower);
    if (existIdx >= 0) store.savedVocab[existIdx] = Object.assign({}, store.savedVocab[existIdx], payload);
    else store.savedVocab.unshift(payload);
    saveStore();

    if (DB && DB.isAvailable) {
      await DB.upsertVocabCard(payload);
      await refreshDbCards(ui.tab === 'notebook');
    } else if (ui.tab === 'notebook') {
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
      await refreshDbCards(ui.tab === 'notebook');
    } else if (ui.tab === 'notebook') {
      render();
    }
    return removed;
  }

  sheetSaveBtn.addEventListener('click', () => {
    if (!ui.activeVocab) return;
    const word = ui.activeVocab.base || ui.activeVocab.w;
    if (isTermSaved(word)) {
      removeVocabEntry(word).then((removed) => {
        sheetSaveLabel.textContent = 'Lưu vào sổ tay (FSRS)';
        sheetSaveBtn.classList.add('primary');
        if (removed) {
          showToast(`Đã bỏ lưu "${removed.base}"`, () => {
            saveVocabEntry(removed);
          });
        }
      });
    } else {
      saveVocabEntry({
        base: word,
        ipa: ui.activeVocab.ipa || '',
        band: ui.activeVocab.band || '6.0+',
        cefr: ui.activeVocab.cefr || '',
        isAWL: ui.activeVocab.isAWL,
        isACL: ui.activeVocab.isACL,
        vi: ui.activeVocab.vi || '',
        simple45: ui.activeVocab.simple45 || '',
        ex: ui.activeVocab.ex || '',
        audio: ui.activeVocab.audio || ''
      }).then(() => {
        sheetSaveLabel.textContent = 'Đã lưu trong sổ tay';
        sheetSaveBtn.classList.remove('primary');
        showToast(`Đã lưu "${word}" vào hàng đợi ôn FSRS!`);
      });
    }
  });

  // =========================================================================
  // 6. THEME (3 VIBES: COBALT / MATCHA / DARK), STREAK & BADGE
  // =========================================================================
  const VIBES = [
    { id: 'light', label: 'Cobalt' },
    { id: 'matcha', label: 'Matcha' },
    { id: 'dark', label: 'Dark' }
  ];

  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (store.lastVisit === today) return;
    if (store.lastVisit) {
      const prev = new Date(store.lastVisit);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      store.streak = diffDays === 1 ? (store.streak + 1) : 1;
    } else {
      store.streak = 1;
    }
    store.lastVisit = today;
    saveStore();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
    const curr = VIBES.find((v) => v.id === store.theme) || VIBES[0];
    if (vibeLabel) vibeLabel.textContent = curr.label;
  }

  themeToggle.addEventListener('click', () => {
    const idx = VIBES.findIndex((v) => v.id === store.theme);
    const next = VIBES[(idx + 1) % VIBES.length];
    store.theme = next.id;
    applyTheme();
    saveStore();
    if (ui.tab === 'library' && !ui.activeLessonId && ui.homeView === 'roadmap') {
      requestAnimationFrame(() => mountSkillRadarChart(computeSkillHeatmapData().radarBands));
    }
    showToast(`Giao diện: ${next.label}`);
  });

  function updateNotebookBadge() {
    const dueCount = ui.dueCards ? ui.dueCards.length : 0;
    const total = dueCount > 0 ? dueCount : (store.pinned.length + store.savedVocab.length);
    if (total > 0) {
      notebookBadge.textContent = total > 99 ? '99+' : String(total);
      notebookBadge.classList.remove('hidden');
    } else {
      notebookBadge.classList.add('hidden');
    }
  }

  // =========================================================================
  // 7. FUSE.JS <50MS FUZZY FULL-TEXT SEARCH & NAVIGATION
  // =========================================================================
  function getCategory(id) {
    return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  }

  function customRecordToLesson(rec) {
    const trapsArr = Array.isArray(rec.traps) && rec.traps.length
      ? rec.traps
      : ['Chưa ghi bẫy riêng — hãy bổ sung lỗi bạn hay gặp nhất ở dạng này.'];
    return {
      id: `custom-${rec.id}`,
      customDbId: rec.id,
      isCustom: true,
      category: rec.category || 'wt2',
      badge: 'Bài của tôi',
      title: rec.title,
      subtitle: rec.subtitle || 'Kiến thức cá nhân tự nạp (Dexie IndexedDB)',
      keywords: [rec.title, rec.category, 'bai cua toi', 'custom', rec.essence || ''],
      core: {
        essence: rec.essence || 'Bài học cá nhân tự tạo.',
        traps: trapsArr,
        checklist: ['Đã đọc kỹ cốt lõi & ghi nhớ công thức.', 'Đã tự luyện áp dụng ít nhất 1 ví dụ thực tế.']
      },
      templates: [
        {
          part: 'Công thức & Khung câu cá nhân',
          text: rec.template || 'Ghi công thức của bạn với [ô cần điền] để lắp ghép nhanh.',
          note: 'Bạn có thể chạm trực tiếp vào ô nét đứt để điền thử và đưa sang chấm bài.'
        }
      ],
      grammar: {
        tense: 'Áp dụng đúng thì theo ngữ cảnh bài học cá nhân của bạn.',
        structures: rec.template ? rec.template.split('\n').filter(Boolean).slice(0, 4) : ['Ghi cấu trúc mẫu vào phần Công thức khi tạo bài.'],
        connectors: ['Overall,', 'However,', 'Consequently,', 'Moreover,']
      },
      sample: {
        title: `Ví dụ / Bài mẫu — ${rec.title}`,
        text: rec.sample || rec.essence || 'Chưa có bài mẫu cho bài học này.'
      }
    };
  }

  function getAllLessons() {
    const customObjs = (ui.customLessons || []).map(customRecordToLesson);
    return [...customObjs, ...LESSONS];
  }

  let lessonSearchDocs = [];
  let lessonFuse = null;

  function rebuildLessonSearchIndex() {
    const all = getAllLessons();
    lessonSearchDocs = all.map((l) => {
      const pack = LESSON_VOCAB[l.id];
      const vocabBlob = pack
        ? [
            ...(pack.upgrades || []).map((u) => `${u.basic} ${u.upgraded} ${u.vi}`),
            ...(pack.collocations || []).flatMap((g) => g.items.map((it) => `${it.en} ${it.vi}`))
          ].join(' ')
        : '';
      return {
        id: l.id,
        lesson: l,
        category: l.category,
        titleNorm: normalizeText(l.title),
        subNorm: normalizeText(`${l.subtitle} ${l.badge}`),
        kwNorm: normalizeText((l.keywords || []).join(' ')),
        trapsNorm: normalizeText(`${l.core.essence} ${(l.core.traps || []).join(' ')}`),
        grammarNorm: normalizeText(`${l.grammar.tense} ${(l.grammar.structures || []).join(' ')} ${(l.grammar.connectors || []).join(' ')}`),
        vocabNorm: normalizeText(vocabBlob)
      };
    });

    lessonFuse = typeof window.Fuse === 'function'
      ? new window.Fuse(lessonSearchDocs, {
          includeScore: true,
          ignoreLocation: true,
          threshold: 0.34,
          minMatchCharLength: 2,
          keys: [
            { name: 'titleNorm', weight: 0.34 },
            { name: 'kwNorm', weight: 0.28 },
            { name: 'subNorm', weight: 0.14 },
            { name: 'trapsNorm', weight: 0.11 },
            { name: 'grammarNorm', weight: 0.08 },
            { name: 'vocabNorm', weight: 0.05 }
          ]
        })
      : null;
  }

  rebuildLessonSearchIndex();

  const vocabSearchDocs = [];
  const seenVocabDoc = new Set();
  VOCAB_BANK.forEach((v) => {
    const k = v.base.toLowerCase();
    if (seenVocabDoc.has(k)) return;
    seenVocabDoc.add(k);
    vocabSearchDocs.push({
      term: v.base,
      vi: v.vi,
      simple45: v.simple45 || '',
      ex: v.ex || '',
      band: v.band || '6.0+',
      ipa: v.ipa || '',
      termNorm: normalizeText(v.base),
      viNorm: normalizeText(`${v.vi} ${v.simple45 || ''}`)
    });
  });
  Object.values(LESSON_VOCAB).forEach((pack) => {
    (pack.upgrades || []).forEach((u) => {
      const k = u.upgraded.toLowerCase();
      if (seenVocabDoc.has(k)) return;
      seenVocabDoc.add(k);
      vocabSearchDocs.push({
        term: u.upgraded,
        vi: u.vi,
        simple45: u.basic,
        ex: u.ex,
        band: '6.0+',
        ipa: '',
        termNorm: normalizeText(`${u.upgraded} ${u.basic}`),
        viNorm: normalizeText(u.vi)
      });
    });
    (pack.collocations || []).forEach((g) => {
      (g.items || []).forEach((it) => {
        const k = it.en.toLowerCase();
        if (seenVocabDoc.has(k)) return;
        seenVocabDoc.add(k);
        vocabSearchDocs.push({
          term: it.en,
          vi: it.vi,
          simple45: 'Collocation 6.0+',
          ex: it.ex,
          band: '6.0+',
          ipa: '',
          termNorm: normalizeText(it.en),
          viNorm: normalizeText(it.vi)
        });
      });
    });
  });

  const vocabFuse = typeof window.Fuse === 'function'
    ? new window.Fuse(vocabSearchDocs, {
        includeScore: true,
        ignoreLocation: true,
        threshold: 0.32,
        minMatchCharLength: 2,
        keys: [
          { name: 'termNorm', weight: 0.65 },
          { name: 'viNorm', weight: 0.35 }
        ]
      })
    : null;

  function searchAllWithFuse(rawQuery) {
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const q = normalizeText(rawQuery);
    const allLessons = getAllLessons();
    if (!q) {
      const list = allLessons.filter((l) => !ui.selectedCat || l.category === ui.selectedCat);
      return { lessons: list, vocabs: [], ms: 0 };
    }

    let lessons = [];
    if (lessonFuse) {
      const exactMatches = lessonSearchDocs.filter((d) => {
        if (ui.selectedCat && d.category !== ui.selectedCat) return false;
        const full = `${d.titleNorm} ${d.kwNorm} ${d.subNorm} ${d.trapsNorm} ${d.grammarNorm}`;
        return full.includes(q);
      }).map((d) => d.lesson);

      const exactIds = new Set(exactMatches.map((l) => l.id));
      const fuseMatches = lessonFuse.search(q)
        .map((r) => r.item.lesson)
        .filter((l) => (!ui.selectedCat || l.category === ui.selectedCat) && !exactIds.has(l.id));
      lessons = [...exactMatches, ...fuseMatches];
    } else {
      lessons = allLessons.filter((lesson) => {
        if (ui.selectedCat && lesson.category !== ui.selectedCat) return false;
        const hay = normalizeText([lesson.title, lesson.subtitle, lesson.badge, lesson.keywords.join(' '), lesson.core.essence, (lesson.core.traps || []).join(' ')].join(' '));
        return q.split(/\s+/).every((part) => hay.includes(part));
      });
    }

    const vocabs = vocabFuse
      ? vocabFuse.search(q).slice(0, 6).map((r) => r.item)
      : vocabSearchDocs.filter((v) => v.termNorm.includes(q) || v.viNorm.includes(q)).slice(0, 6);

    const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return { lessons, vocabs, ms: Math.max(1, Math.round(t1 - t0)) };
  }

  function filterLessons() {
    return searchAllWithFuse(ui.searchQuery).lessons;
  }

  searchInput.addEventListener('input', () => {
    ui.searchQuery = searchInput.value;
    ui.activeLessonId = null;
    if (ui.searchQuery.trim()) {
      ui.selectedCat = null;
      searchClear.classList.remove('hidden');
    } else {
      searchClear.classList.add('hidden');
    }
    render();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    ui.searchQuery = '';
    searchClear.classList.add('hidden');
    render();
    searchInput.focus();
  });

  quickChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip[data-q]');
    if (!chip) return;
    const val = chip.getAttribute('data-q');
    searchInput.value = val;
    ui.searchQuery = val;
    ui.selectedCat = null;
    ui.activeLessonId = null;
    searchClear.classList.remove('hidden');
    render();
  });

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopSpeech();
      stopExamTimer();
      ui.linterResults = null;
      const target = btn.getAttribute('data-tab');
      ui.tab = target;
      if (target === 'library') {
        ui.activeLessonId = null;
      }
      if (target !== 'notebook') {
        ui.flashcardActive = false;
      }
      navButtons.forEach((b) => {
        const isActive = b.getAttribute('data-tab') === target;
        b.classList.toggle('active', isActive);
        if (isActive) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  // =========================================================================
  // 8. RENDER VIEWS
  // =========================================================================
  function render() {
    const showSearch = ui.tab === 'library' && !ui.activeLessonId;
    globalSearchWrap.classList.toggle('hidden', !showSearch);

    if (ui.tab === 'library') {
      if (ui.activeLessonId) {
        renderLessonDetail(ui.activeLessonId);
      } else {
        renderLibraryHome();
      }
    } else if (ui.tab === 'vocab') {
      renderVocabHubView();
    } else if (ui.tab === 'scanner') {
      renderScannerView();
    } else if (ui.tab === 'ideas') {
      renderIdeasView();
    } else if (ui.tab === 'notebook') {
      renderNotebookView();
    }
  }

  // Category SVG Icons for Gen Z Bento Grid
  const CAT_ICONS = {
    wt1: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    wt2: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    reading: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    listening: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    speaking: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    grammar: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>'
  };

  const DAILY_SPARKS = [
    { id: 'wt1-static', title: 'Static Charts: Cấm dùng "rose / fell"!', sub: 'Xem nhanh biểu đồ 2020 + 6 cụm so sánh tĩnh chuẩn Band 6.5.' },
    { id: 'speak-part2', title: 'Tả Người Part 2: Show, Don’t Tell', sub: 'Bỏ liệt kê 5 tính từ — kể 1 khoảnh khắc + bấm đồng hồ 2 phút.' },
    { id: 'list-part3', title: 'Né bẫy "That’s true, but..." Part 3', sub: 'Nghe hội thoại Nam/Nữ + bật X-Ray soi Distractor & Answer.' },
    { id: 'wt2-opinion', title: 'Task 2 Opinion: Giữ vững 1 lập trường', sub: 'Mở bài 3 bước + viết thử ngay với bộ bắt lỗi Academic Linter.' },
    { id: 'wt1-maps', title: 'Maps: "remained unchanged" KHÔNG bị động!', sub: 'Đối chiếu bản đồ 1995 → 2015 + 12 động từ biến đổi vàng.' },
    { id: 'read-tfng-ynng', title: 'YNNG: Phân biệt Fact vs View vs Claim', sub: 'Luyện 2 câu Bắt Bẫy 30 giây né nhầm NO với NOT GIVEN.' }
  ];
  let sparkOffset = new Date().getDate() % DAILY_SPARKS.length;

  // =========================================================================
  // 8A. PEDAGOGICAL MASTERY ENGINE & ANTI-WALL-OF-TEXT FORMATTERS
  // =========================================================================
  function getLessonObjective(lesson) {
    if (LEARNING_OBJECTIVES[lesson.id]) return LEARNING_OBJECTIVES[lesson.id];
    const fallbacks = {
      wt1: { time: '5 phút', tag: 'Cốt lõi', goal: `Viết được đủ 4 đoạn ${lesson.title} đúng thì, đúng khung Overview và né trọn các bẫy hay mất điểm.` },
      wt2: { time: '5 phút', tag: 'Cốt lõi', goal: `Triển khai được bài ${lesson.title} đúng lập trường, đủ khung P-E-E + Result và chuẩn Văn phong học thuật.` },
      reading: { time: '4 phút', tag: 'Hay dính bẫy', goal: `Áp dụng đúng chiến thuật làm dạng ${lesson.title} và loại bỏ các bẫy nhiễu Paraphrase.` },
      listening: { time: '4 phút', tag: 'Hay dính bẫy', goal: `Nhận diện nhanh tín hiệu đáp án và né bẫy distractor trong ${lesson.title}.` },
      speaking: { time: '5 phút', tag: 'Thực chiến', goal: `Mở rộng câu trả lời tự nhiên cho ${lesson.title} với cụm từ Band 6.0+ và phát âm rõ ràng.` },
      grammar: { time: '4 phút', tag: 'Nền tảng', goal: `Dùng chính xác cấu trúc ${lesson.title} trong Writing & Speaking mà không mắc lỗi sai cơ bản.` }
    };
    return fallbacks[lesson.category] || { time: '5 phút', tag: 'Cốt lõi', goal: `Nắm vững cốt lõi và áp dụng chuẩn ${lesson.title} đạt Band 6.0+.` };
  }

  function getTab2Label(category) {
    if (category === 'reading' || category === 'listening') return 'Chiến thuật';
    if (category === 'grammar') return 'Công thức';
    return 'Form câu';
  }

  // Format Tab 2 templates: turn [Step]: into colored badges, [slots] into dashed chips, and | lists into pills
  function formatTemplateText(raw) {
    const lines = String(raw || '').split('\n').filter((l) => l.trim().length > 0);
    return lines.map((line) => {
      let trimmed = line.trim();
      let leadBadge = '';

      // Case 1: Leading [Bước 1 - Paraphrase]: or [Point]:
      const bracketLead = trimmed.match(/^\[([^\]]{2,42})\]:\s*(.*)$/);
      if (bracketLead) {
        leadBadge = `<span class="tpl-step-badge">${escHtml(bracketLead[1])}</span>`;
        trimmed = bracketLead[2];
      } else {
        // Case 2: Leading "• Body 1 (Năm đầu):" or "• Mốc đầu-cuối:" or "1. Đầu câu:"
        const bulletLead = trimmed.match(/^(?:•\s*|\d+\.\s*)([^:|]{2,46}):\s*(.*)$/);
        if (bulletLead) {
          leadBadge = `<span class="tpl-step-badge subtle">${escHtml(bulletLead[1])}</span>`;
          trimmed = bulletLead[2];
        }
      }

      // Case 3: Pipe-separated expressions (e.g. "from 2010 to 2020 | between 2011 and 2015 | until 2020")
      if (trimmed.includes(' | ')) {
        const chips = trimmed.split(' | ').map((p) => p.trim()).filter(Boolean);
        const chipsHtml = chips.map((c) => {
          let ch = escHtml(c).replace(/\[([^\]]+)\]/g, '<span class="tpl-slot">$1</span>');
          return `<span class="tpl-pipe-chip">${ch}</span>`;
        }).join('');
        return `<div class="tpl-line">${leadBadge}<div class="tpl-pipe-wrap">${chipsHtml}</div></div>`;
      }

      // Default line: highlight [placeholders] as editable interactive dashed pills
      let bodyHtml = escHtml(trimmed).replace(/\[([^\]]+)\]/g, '<span class="tpl-slot editable" contenteditable="true" spellcheck="false" data-placeholder="$1">$1</span>');
      return `<div class="tpl-line">${leadBadge}<span class="tpl-line-body">${bodyHtml}</span></div>`;
    }).join('');
  }

  // Linearthinking (Simplified Reading): dim subordinate clauses & prepositional modifiers to reveal S-V-O core
  function applyLinearthinkingToPlain(rawText) {
    let s = escHtml(rawText || '');
    // 1. Parenthetical remarks (...)
    s = s.replace(/\(([^()]{3,140})\)/g, '<span class="lt-dim">($1)</span>');
    // 2. Leading adverbial/subordinate clauses ending at comma (Although..., While..., Despite..., Because..., When..., If...)
    s = s.replace(/(^|[.!?]\s+)((?:Although|Though|Even though|While|Whereas|Despite|In spite of|Because|Since|When|Once|After|Before|Faced with|Compared with|Looking ahead to|Turning to|Regarding|Without|By|In contrast|However|Nevertheless|Admittedly|Notably|Overall|Consequently|Furthermore|Moreover|In addition|In conclusion)[^.,!?]{2,110},)/g, '$1<span class="lt-dim">$2</span>');
    // 3. Non-defining relative / participial clauses after comma (, which..., , who..., , where..., , leading to..., , making...)
    s = s.replace(/(,\s+(?:which|who|where|whose|after which|whereas|while|although|though|including|such as|leading to|resulting in|making|improving|boosting|saving|overtaking|followed by|compared with|especially)\b[^.!?]{3,120})(?=[.,!?]|$)/gi, '<span class="lt-dim">$1</span>');
    return s;
  }

  // 4-Criteria IELTS X-Ray Engine (TA/TR Blue | CC Purple | LR Amber | GRA Teal)
  const CC_REGEX = /\b(Overall|However|In contrast|By contrast|Conversely|Similarly|Furthermore|Moreover|Consequently|As a result|Admittedly|Nevertheless|On the one hand|On the other hand|Turning to|Regarding|Firstly|Secondly|Initially|Subsequently|Finally|Notably|In addition|In conclusion|Looking ahead to|For example|For instance|In other words|This figure|This trend|These pellets|This shift|This decline|From my perspective)\b/g;
  const GRA_REGEX = /\b(Although [^.,!?]{5,90},|Even though [^.,!?]{5,90},|While [^.,!?]{5,90},|Whereas [^.,!?]{5,80}|, which [^.,!?]{4,90}|, after which [^.,!?]{4,90}|Once [^.,!?]{5,80},|Not only (?:does|do|did|can|is|are) [^.,!?]{5,90}|(?:is|are|was|were|has been|have been)\s+(?:projected|expected|predicted|forecast|anticipated|estimated|demolished|converted|relocated|expanded|constructed|removed|placed|sorted|compressed|crushed|washed|heated|turned|used|implemented|replaced|transformed)\b|tend(?:s)? to [a-z]+|(?:may|might|can|could|should)\s+(?:lead to|result in|reduce|improve|create|be\s+[a-z]+ed)\b|before (?:rising|falling|declining|being [a-z]+ed)\b|compared with\b|twice as [a-z]+ as|three times as [a-z]+ as|The more [^.,!?]{3,60}, the (?:more|fewer|less) [^.,!?]{3,60})/gi;

  function renderSampleWithXray(rawText, filters, linearMode) {
    const anyFilter = Boolean(filters && (filters.ta || filters.cc || filters.lr || filters.gra));
    const paras = String(rawText || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    if (!paras.length) return '';

    return paras.map((para, pIdx) => {
      if (linearMode && !anyFilter) {
        return `<p class="sample-para linear-on">${applyLinearthinkingToPlain(para)}</p>`;
      }
      if (!anyFilter) {
        return `<p class="sample-para">${highlightKnownVocab(para)}</p>`;
      }

      // Tokenize highlights safely without overlapping HTML tags
      const tokens = [];
      const putToken = (crit, label, reason, innerText) => {
        const idx = tokens.length;
        tokens.push(`<button type="button" class="xray-span x-${crit}" data-xr-crit="${escHtml(label)}" data-xr-phrase="${escHtml(innerText)}" data-xr-reason="${escHtml(reason)}">${escHtml(innerText)}</button>`);
        return `__XTOK_${idx}__`;
      };

      let work = para;

      // 1. CC (Purple — Linkers & Cohesive Referencing)
      if (filters.cc) {
        work = work.replace(CC_REGEX, (m) => {
          if (m.includes('__XTOK_')) return m;
          const isRef = /^(this|these)/i.test(m);
          const reason = isRef
            ? 'Phép quy chiếu (Referencing) nối mượt với ý câu trước, tránh lặp danh từ.'
            : 'Từ nối mạch ý (Cohesive Device) dẫn dắt chuyển đoạn/đối lập/kết quả rõ ràng cho giám khảo.';
          return putToken('cc', 'CC', reason, m);
        });
      }

      // 2. GRA (Teal — Complex clauses, Passives, Hedging, Projections, Inversion)
      if (filters.gra) {
        work = work.replace(GRA_REGEX, (m) => {
          if (m.includes('__XTOK_')) return m;
          let reason = 'Cấu trúc câu phức / mệnh đề phụ giúp tăng điểm Grammatical Range (GRA).';
          if (/projected|expected|predicted|forecast|anticipated|estimated/i.test(m)) reason = 'Cấu trúc bị động dự báo tương lai học thuật (tránh lặp "will").';
          else if (/Not only/i.test(m)) reason = 'Câu Đảo ngữ (Inversion) nhấn mạnh tự nhiên đạt điểm GRA Band 7.0–8.0.';
          else if (/which/i.test(m)) reason = 'Mệnh đề quan hệ không xác định (, which) mở rộng ý gọn gàng.';
          else if (/tend|may|might|can|could/i.test(m)) reason = 'Ngôn ngữ Hedging làm mềm lập luận, tránh vơ đũa cả nắm.';
          else if (/was|were|is|are|has been|have been/i.test(m)) reason = 'Câu Bị động chuẩn học thuật cho Process / Maps / Solutions.';
          return putToken('gra', 'GRA', reason, m);
        });
      }

      // 3. LR (Amber — Curated Band 6.0+ vocab & AWL words)
      if (filters.lr) {
        work = work.replace(vocabRegex, (m) => {
          if (m.includes('__XTOK_')) return m;
          const item = vocabLookup.get(m.toLowerCase());
          const reason = item
            ? `Từ vựng Band ${item.band || '6.0+'} (${item.vi}) — thay cho mức 4.5 "${item.simple45}".`
            : 'Từ vựng học thuật / Collocation tự nhiên giúp nâng điểm Lexical Resource (LR).';
          return putToken('lr', 'LR', reason, m);
        });
        if (LIVE_API) {
          work = work.replace(/\b([A-Za-z]{6,})\b/g, (w) => {
            if (w.startsWith('__XTOK_') || BASIC_WORDS_45.has(w.toLowerCase())) return w;
            if (LIVE_API.isAWLWord(w)) {
              return putToken('lr', 'LR • AWL', `Thuộc danh sách 570 từ học thuật AWL (Academic Word List) — rất ăn điểm LR.`, w);
            }
            return w;
          });
        }
      }

      // 4. TA/TR (Blue — Overview, Thesis, Topic Sentences, Conclusion stance)
      let paraClass = 'sample-para';
      let taPrefix = '';
      let taBadge = '';
      if (filters.ta) {
        const firstSentMatch = work.match(/^([^.!?]+[.!?])/);
        if (firstSentMatch) {
          const isOverview = /^(__XTOK_\d+__)?\s*,?\s*(Overall|In general)/i.test(para);
          const isConcl = /^(__XTOK_\d+__)?\s*,?\s*(In conclusion|Ultimately|To sum up)/i.test(para);
          let taReason = 'Câu chủ đề (Topic Sentence) mở đoạn rõ ràng, báo ngay luận điểm chính cho giám khảo.';
          if (pIdx === 0) taReason = 'Câu Mở bài (Intro / Thesis): Paraphrase đề bài và định vị thẳng yêu cầu đề (TA/TR).';
          else if (isOverview) taReason = 'Câu Overview tổng quan không số liệu — yếu tố sống còn để vượt Band 6.0 Task Achievement!';
          else if (isConcl) taReason = 'Câu Kết bài giữ vững 1 lập trường xuyên suốt, tóm gọn ý mà không thêm ý mới.';
          const cleanFirst = para.match(/^([^.!?]+[.!?])/);
          const phrasePreview = cleanFirst ? cleanFirst[1].slice(0, 80) : para.slice(0, 80);
          taBadge = `<button type="button" class="xray-ta-pill" data-xr-crit="TA/TR" data-xr-phrase="${escHtml(phrasePreview)}" data-xr-reason="${escHtml(taReason)}">TA/TR</button> `;
          paraClass += ' has-ta-focus';
        }
      }

      // Escape remaining plain text, then restore tokens
      const escaped = escHtml(work).replace(/__XTOK_(\d+)__/g, (_, i) => tokens[Number(i)]);
      return `<p class="${paraClass}">${taBadge}${escaped}</p>`;
    }).join('');
  }

  // Format Tab 5 Sample essays into crisp separate paragraphs
  function formatSampleParagraphs(raw) {
    const paras = String(raw || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    if (paras.length <= 1) {
      return `<p class="sample-para">${highlightKnownVocab(raw)}</p>`;
    }
    return paras.map((p) => `<p class="sample-para">${highlightKnownVocab(p)}</p>`).join('');
  }

  function recordMilestone(lessonId, key) {
    if (!lessonId || !key) return;
    if (!store.progress[lessonId]) store.progress[lessonId] = {};
    if (!store.progress[lessonId][key]) {
      store.progress[lessonId][key] = true;
      const p = store.progress[lessonId];
      if (p.core && p.vocab && p.sample && p.practice && !store.masteredLessons.includes(lessonId)) {
        store.masteredLessons.push(lessonId);
        showToast('Chúc mừng! Bạn đã học trọn 4 mốc và nắm vững bài này!');
      }
      saveStore();
    }
  }

  function getLessonMastery(lesson) {
    const id = lesson.id;
    const p = (store.progress && store.progress[id]) || {};
    const checkedCount = Array.isArray(store.checks[id]) ? store.checks[id].length : 0;
    const steps = {
      core: Boolean(p.core || checkedCount > 0),
      vocab: Boolean(p.vocab),
      sample: Boolean(p.sample),
      practice: Boolean(p.practice)
    };
    const isExplicitMastered = (store.masteredLessons || []).includes(id);
    const doneCount = isExplicitMastered
      ? 4
      : (steps.core ? 1 : 0) + (steps.vocab ? 1 : 0) + (steps.sample ? 1 : 0) + (steps.practice ? 1 : 0);
    const pct = Math.round((doneCount / 4) * 100);
    const status = doneCount === 4 ? 'done' : doneCount > 0 ? 'doing' : 'todo';
    const missing = [];
    if (!isExplicitMastered) {
      if (!steps.core) missing.push('Bản chất');
      if (!steps.vocab) missing.push('Từ vựng');
      if (!steps.sample) missing.push('Bài mẫu');
      if (!steps.practice) missing.push('Luyện tập');
    }
    return { doneCount, total: 4, pct, status, missing, steps, isMastered: doneCount === 4 };
  }

  function getRoadmapData() {
    const phases = ROADMAP_PHASES.map((ph) => {
      const list = LESSONS.filter((l) => {
        if (ph.excludeIds && ph.excludeIds.includes(l.id)) return false;
        if (ph.includeIds && ph.includeIds.includes(l.id)) return true;
        return ph.categories.includes(l.category);
      });
      // Put included foundational lessons first
      list.sort((a, b) => {
        const aInc = ph.includeIds && ph.includeIds.includes(a.id) ? 0 : 1;
        const bInc = ph.includeIds && ph.includeIds.includes(b.id) ? 0 : 1;
        return aInc - bInc;
      });
      const enriched = list.map((l) => ({ lesson: l, mastery: getLessonMastery(l) }));
      const done = enriched.filter((x) => x.mastery.status === 'done').length;
      const doing = enriched.filter((x) => x.mastery.status === 'doing').length;
      const pct = list.length ? Math.round((done / list.length) * 100) : 0;
      return { ...ph, items: enriched, done, doing, total: list.length, pct };
    });

    const allItems = phases.flatMap((p) => p.items);
    const totalLessons = allItems.length || LESSONS.length;
    const totalDone = allItems.filter((x) => x.mastery.status === 'done').length;
    const totalDoing = allItems.filter((x) => x.mastery.status === 'doing').length;
    const overallPct = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;

    // Next recommended lesson: prioritize first in-progress, else first not-started in pedagogical order
    const nextItem = allItems.find((x) => x.mastery.status === 'doing') || allItems.find((x) => x.mastery.status === 'todo') || allItems[0];
    let estBand = '4.5 – 5.0';
    if (overallPct >= 95) estBand = '6.5 Ready';
    else if (overallPct >= 75) estBand = '6.0+';
    else if (overallPct >= 45) estBand = '5.5';
    else if (overallPct >= 20) estBand = '5.0 – 5.5';

    return { phases, totalLessons, totalDone, totalDoing, overallPct, nextItem, estBand };
  }

  // Format inline English quotes & key markers so learners scan in 1 second (no wall of text!)
  function formatInlineTerms(raw) {
    let s = escHtml(raw || '');
    // Style double-quoted English snippets as crisp inline pills
    s = s.replace(/&quot;([^&]{2,70})&quot;/g, '<code class="en-chip">"$1"</code>');
    // Style critical Vietnamese/IELTS warning keywords
    s = s.replace(/\b(KHÔNG|CẤM|TUYỆT ĐỐI|BẮT BUỘC|One-side rule|P-E-E \+ Result|TS–SS–CS|Academic Style|Whole Aim|NOT GIVEN|FALSE|TRUE|YES|NO)\b/g, '<strong class="kw-strong">$1</strong>');
    return s;
  }

  function renderEssenceCard(lesson) {
    const raw = lesson.core.essence || '';
    // Detect an explicit arrow flow inside parentheses or clauses (e.g. Point → Explain → Example → Result)
    let flowSteps = [];
    let cleanText = raw;
    const parenFlow = raw.match(/\(([^()]*→[^()]*)\)/);
    if (parenFlow) {
      flowSteps = parenFlow[1].split('→').map((x) => x.trim()).filter(Boolean);
      cleanText = raw.replace(parenFlow[0], '').replace(/\s+\./g, '.').trim();
    } else if ((raw.match(/→/g) || []).length >= 2 && raw.length < 180) {
      const parts = raw.split('→').map((x) => x.trim()).filter(Boolean);
      if (parts.length >= 3 && parts.length <= 5 && parts.every((p) => p.length <= 42)) {
        flowSteps = parts;
      }
    }

    // Split numbered points like (1) ...; (2) ...; (3) ... into clean mini-bullets
    const numbered = cleanText.match(/\(\d\)\s*[^;]+/g);
    let bodyHtml = '';
    if (numbered && numbered.length >= 2) {
      const lead = cleanText.split('(1)')[0].trim();
      bodyHtml = `
        ${lead ? `<p class="essence-lead">${formatInlineTerms(lead)}</p>` : ''}
        <div class="essence-points">
          ${numbered.map((pt, i) => {
            const cleaned = pt.replace(/^\(\d\)\s*/, '').replace(/;\s*$/, '').trim();
            return `
              <div class="essence-pt">
                <span class="essence-num">${i + 1}</span>
                <span>${formatInlineTerms(cleaned)}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      bodyHtml = `<p class="essence-lead">${formatInlineTerms(cleanText)}</p>`;
    }

    return `
      <div class="card essence-card">
        <div class="card-kicker">CỐT LÕI CẦN NHỚ TRONG 10 GIÂY</div>
        <h3 class="card-title">Bản chất dạng bài</h3>
        ${bodyHtml}
        ${flowSteps.length >= 2 ? `
          <div class="flow-chain" aria-label="Sơ đồ cấu trúc">
            ${flowSteps.map((st, idx) => `
              <span class="flow-pill">${escHtml(st)}</span>
              ${idx < flowSteps.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ''}
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderTrapCards(traps) {
    return `
      <div class="section-block-head trap-head">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <span>Bẫy hay mất điểm nhất (${traps.length} bẫy)</span>
      </div>
      <div class="trap-stack">
        ${traps.map((raw, idx) => {
          let title = '';
          let body = raw;
          let takeaway = '';

          // Split heading before first colon if concise
          const colonIdx = raw.indexOf(':');
          if (colonIdx > 3 && colonIdx <= 68) {
            title = raw.slice(0, colonIdx).trim();
            body = raw.slice(colonIdx + 1).trim();
          }
          // Extract trailing consequence/fix after last '→' ONLY if outside unclosed parentheses
          const arrowIdx = body.lastIndexOf('→');
          if (arrowIdx > 12 && arrowIdx < body.length - 4) {
            const before = body.slice(0, arrowIdx);
            const openParens = (before.match(/\(/g) || []).length;
            const closeParens = (before.match(/\)/g) || []).length;
            if (openParens === closeParens) {
              takeaway = body.slice(arrowIdx + 1).trim();
              body = before.trim().replace(/[;,\s]+$/, '');
            }
          }
          if (body && /^[a-zà-ỹ]/.test(body)) {
            body = body.charAt(0).toUpperCase() + body.slice(1);
          }

          return `
            <article class="trap-micro-card">
              <div class="trap-micro-top">
                <span class="trap-num-badge">BẪY 0${idx + 1}</span>
                ${title ? `<h4 class="trap-micro-title">${escHtml(title)}</h4>` : ''}
              </div>
              <p class="trap-micro-body">${formatInlineTerms(body).replace(/\n/g, '<br>')}</p>
              ${takeaway ? (() => {
                const isPenalty = /(mất điểm|mất trọn|0 điểm|bị kẹt|bị trừ|\bSAI\b|\bNOT GIVEN\b|\bFALSE\b|\bNO\b)/i.test(takeaway);
                return isPenalty
                  ? `<div class="trap-takeaway"><strong>⚠ Lưu ý:</strong> ${formatInlineTerms(takeaway)}</div>`
                  : `<div class="trap-avoid-bar"><strong>✓ Cách né:</strong> ${formatInlineTerms(takeaway)}</div>`;
              })() : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderSmartChecklist(lesson, checkedArr) {
    const total = lesson.core.checklist.length;
    const done = checkedArr.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    return `
      <div class="card card-tip smart-check-card">
        <div class="smart-check-head">
          <h3 class="card-title" style="margin:0;">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            Checklist Band 6.0+
          </h3>
          <span class="check-count-pill">${done}/${total} xong</span>
        </div>
        <div class="mini-bar-track" style="margin:10px 0 12px;">
          <div class="mini-bar-fill" style="width:${pct}%;background:var(--tip-accent);"></div>
        </div>
        <div class="smart-check-list">
          ${lesson.core.checklist.map((raw, idx) => {
            const isChecked = checkedArr.includes(idx);
            let head = '';
            let desc = raw;
            const cIdx = raw.indexOf(':');
            if (cIdx > 4 && cIdx <= 54) {
              head = raw.slice(0, cIdx).trim();
              desc = raw.slice(cIdx + 1).trim();
            }
            return `
              <label class="smart-check-item ${isChecked ? 'checked' : ''}">
                <input type="checkbox" id="chk_${escHtml(lesson.id)}_${idx}" name="chk_${escHtml(lesson.id)}_${idx}" data-check-idx="${idx}" ${isChecked ? 'checked' : ''}>
                <span class="smart-check-copy">
                  ${head ? `<strong class="chk-title">${escHtml(head)}</strong>` : ''}
                  <span class="chk-desc">${formatInlineTerms(desc)}</span>
                </span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderCustomLessonModal() {
    if (!ui.customModalOpen) return '';
    return `
      <div class="custom-modal-backdrop" id="customModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="customModalTitle">
        <div class="custom-modal-card">
          <div class="template-head" style="margin-bottom:10px;">
            <h3 id="customModalTitle" class="card-title" style="margin:0;">+ Thêm bài học cá nhân</h3>
            <button type="button" class="icon-btn" id="closeCustomModalBtn" aria-label="Đóng khung thêm bài">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div class="custom-form">
            <label class="custom-label" for="clCatInput">Nhóm kỹ năng</label>
            <select id="clCatInput" class="stage-pad-input">
              ${CATEGORIES.map((c) => `<option value="${c.id}">${escHtml(c.name)}</option>`).join('')}
            </select>

            <label class="custom-label" for="clTitleInput">Tiêu đề bài học *</label>
            <input id="clTitleInput" type="text" class="stage-pad-input" placeholder="VD: Bẫy Paraphrase chủ đề Môi trường (Lớp cô Lan)">

            <label class="custom-label" for="clEssenceInput">Bản chất / Ghi chú từ lớp học *</label>
            <textarea id="clEssenceInput" class="note-area" style="min-height:76px;" placeholder="Dán nhanh ghi chú thô từ lớp học hoặc tóm tắt cốt lõi..."></textarea>

            <label class="custom-label" for="clTemplateInput">Công thức / Khung câu (dùng [ô điền] để tạo slot)</label>
            <textarea id="clTemplateInput" class="note-area" style="min-height:64px;" placeholder="VD: Overall, [xu hướng chính] rose sharply while [xu hướng phụ] declined."></textarea>

            <label class="custom-label" for="clTrapsInput">Bẫy hay sai (mỗi dòng 1 bẫy)</label>
            <textarea id="clTrapsInput" class="note-area" style="min-height:60px;" placeholder="VD: Nhầm in the north với to the north → phải kiểm tra ranh giới!"></textarea>

            <label class="custom-label" for="clSampleInput">Ví dụ / Bài mẫu</label>
            <textarea id="clSampleInput" class="note-area" style="min-height:64px;" placeholder="Dán câu ví dụ hoặc đoạn văn mẫu chuẩn của bạn..."></textarea>

            <div class="scanner-actions" style="margin-top:4px;">
              <button type="button" class="pill-btn primary" id="saveCustomLessonBtn" style="flex:1;justify-content:center;">Lưu vào Thư viện (Dexie)</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  let radarChartInstance = null;

  function computeSkillHeatmapData() {
    const mistakesBySkill = { writing: 0, reading: 0, listening: 0, speaking: 0 };
    (ui.mistakes || []).forEach((m) => {
      const sk = (m.skill || 'writing').toLowerCase();
      if (mistakesBySkill[sk] !== undefined) mistakesBySkill[sk] += (m.count || 1);
    });

    const catStats = CATEGORIES.map((c) => {
      const catLessons = LESSONS.filter((l) => l.category === c.id);
      const done = catLessons.filter((l) => getLessonMastery(l).isMastered).length;
      const doing = catLessons.filter((l) => getLessonMastery(l).status === 'doing').length;
      const masteryPct = catLessons.length ? Math.round(((done + doing * 0.4) / catLessons.length) * 100) : 0;
      const errCount = (ui.mistakes || []).filter((m) => {
        if (m.lessonId && catLessons.some((l) => l.id === m.lessonId)) return true;
        if ((c.id === 'wt1' || c.id === 'wt2') && m.skill === 'writing') return true;
        return m.skill === c.id;
      }).reduce((acc, m) => acc + (m.count || 1), 0);

      let heat = 'amber';
      if (errCount >= 3 || (masteryPct < 20 && errCount >= 1)) heat = 'red';
      else if (masteryPct >= 65 && errCount === 0) heat = 'green';
      else if (masteryPct < 15) heat = 'red';
      return { cat: c, done, total: catLessons.length, masteryPct, errCount, heat };
    });

    const calcBand = (catIds, skillKey) => {
      const subset = catStats.filter((s) => catIds.includes(s.cat.id));
      const avgPct = subset.length ? subset.reduce((a, b) => a + b.masteryPct, 0) / subset.length : 0;
      const penalty = Math.min(1.0, (mistakesBySkill[skillKey] || 0) * 0.12);
      const recentLog = (ui.testLogs || []).find((t) => t.skill === skillKey && Number(t.band) >= 3);
      let base = 4.5 + (avgPct / 100) * 2.5 - penalty;
      if (recentLog) base = (base + Number(recentLog.band)) / 2;
      return Math.max(4.0, Math.min(8.5, Math.round(base * 2) / 2));
    };

    const radarBands = {
      Writing: calcBand(['wt1', 'wt2'], 'writing'),
      Reading: calcBand(['reading'], 'reading'),
      Listening: calcBand(['listening'], 'listening'),
      Speaking: calcBand(['speaking'], 'speaking')
    };

    const topMistake = (ui.mistakes && ui.mistakes[0]) || null;
    const redCat = catStats.find((s) => s.heat === 'red') || catStats[0];
    return { catStats, radarBands, topMistake, redCat };
  }

  function mountSkillRadarChart(radarBands) {
    const canvas = document.getElementById('skillRadarCanvas');
    if (!canvas || typeof window.Chart === 'undefined') return;
    if (radarChartInstance) {
      try { radarChartInstance.destroy(); } catch (_) {}
      radarChartInstance = null;
    }
    const style = getComputedStyle(document.documentElement);
    const primary = style.getPropertyValue('--primary').trim() || '#2554C7';
    const textCol = style.getPropertyValue('--text-secondary').trim() || '#475569';
    const gridCol = style.getPropertyValue('--border-strong').trim() || '#CBD5E1';

    radarChartInstance = new window.Chart(canvas.getContext('2d'), {
      type: 'radar',
      data: {
        labels: ['Writing', 'Reading', 'Listening', 'Speaking'],
        datasets: [
          {
            label: 'Hiện tại',
            data: [radarBands.Writing, radarBands.Reading, radarBands.Listening, radarBands.Speaking],
            fill: true,
            backgroundColor: 'rgba(37, 84, 199, 0.22)',
            borderColor: primary,
            pointBackgroundColor: primary,
            borderWidth: 2.2,
            pointRadius: 3.5
          },
          {
            label: 'Mục tiêu 6.5',
            data: [6.5, 6.5, 6.5, 6.5],
            fill: false,
            borderColor: 'rgba(16, 185, 129, 0.72)',
            borderDash: [4, 4],
            borderWidth: 1.6,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: textCol, boxWidth: 12, font: { size: 11, weight: '600' } }
          }
        },
        scales: {
          r: {
            min: 3.5,
            max: 8.5,
            ticks: { stepSize: 1, display: false },
            grid: { color: gridCol },
            angleLines: { color: gridCol },
            pointLabels: { color: textCol, font: { size: 11.5, weight: '700' } }
          }
        }
      }
    });
  }

  function renderSkillRadarAndPlan() {
    const analytics = computeSkillHeatmapData();
    const dueCount = ui.dueCards ? ui.dueCards.length : 0;
    const topErr = analytics.topMistake;
    const redFirst = LESSONS.find((l) => l.category === analytics.redCat.cat.id);
    const fixLessonId = (topErr && topErr.lessonId && getAllLessons().some((l) => l.id === topErr.lessonId))
      ? topErr.lessonId
      : (redFirst ? redFirst.id : 'wt1-dynamic');
    const fixLabel = topErr
      ? `Vá lỗi "${topErr.category}" (${topErr.count} lần)`
      : `Vá vùng Đỏ: ${analytics.redCat.cat.short} (${analytics.redCat.done}/${analytics.redCat.total})`;

    return `
      <section class="card plan25-card" aria-label="Kế hoạch 25 phút hôm nay">
        <div class="template-head" style="margin-bottom:8px;">
          <div>
            <span class="goal-kicker">KẾ HOẠCH 25 PHÚT HÔM NAY</span>
            <h3 class="card-title" style="margin:2px 0 0;">Menu 3 việc học đúng trọng tâm</h3>
          </div>
          <span class="check-count-pill">25 phút</span>
        </div>
        <div class="plan25-list">
          <button type="button" class="plan25-item" id="planStartFsrsBtn">
            <span class="plan25-time">5p</span>
            <div class="plan25-body">
              <strong>Ôn FSRS Spaced Repetition</strong>
              <span>${dueCount > 0 ? `${dueCount} thẻ đến hạn hôm nay — ôn ngay kẻo quên!` : 'Chơi nhanh 1 lượt Context Cloze / Paraphrase Sprint'}</span>
            </div>
            <span class="plan25-go">→</span>
          </button>
          <button type="button" class="plan25-item is-red" data-open-lesson="${escHtml(fixLessonId)}">
            <span class="plan25-time red">10p</span>
            <div class="plan25-body">
              <strong>${escHtml(fixLabel)}</strong>
              <span>${topErr ? escHtml(topErr.rule.slice(0, 74)) : 'Ưu tiên dứt điểm dạng yếu nhất trên bản đồ nhiệt'}</span>
            </div>
            <span class="plan25-go">→</span>
          </button>
          <button type="button" class="plan25-item" id="planStartTestBtn">
            <span class="plan25-time teal">10p</span>
            <div class="plan25-body">
              <strong>Thực chiến Micro-Test / Chấm Rubric</strong>
              <span>Làm nhanh 1 đề Reading 10 phút hoặc viết 1 đoạn chấm 4 tiêu chí</span>
            </div>
            <span class="plan25-go">→</span>
          </button>
        </div>
      </section>

      <section class="card heatmap-radar-card" aria-label="Bản đồ nhiệt kỹ năng và Radar Chart">
        <div class="template-head" style="margin-bottom:8px;">
          <div>
            <span class="goal-kicker">SKILL HEATMAP &amp; RADAR (CHART.JS)</span>
            <h3 class="card-title" style="margin:2px 0 0;">Bản đồ nhiệt 6 mảng &amp; Biểu đồ 4 kỹ năng</h3>
          </div>
          <span class="section-meta">${(ui.mistakes || []).length} lỗi đã ghi</span>
        </div>
        <div class="radar-canvas-wrap">
          <canvas id="skillRadarCanvas" aria-label="Biểu đồ Radar 4 kỹ năng IELTS"></canvas>
        </div>
        <div class="heatmap-grid">
          ${analytics.catStats.map((s) => `
            <button type="button" class="heat-tile heat-${s.heat}" data-skill-jump="${s.cat.id}">
              <div class="heat-top">
                <span class="heat-name">${escHtml(s.cat.short)}</span>
                <span class="heat-dot" aria-hidden="true"></span>
              </div>
              <div class="heat-meta">${s.done}/${s.total} vững${s.errCount ? ` • ${s.errCount} lỗi` : ''}</div>
            </button>
          `).join('')}
        </div>
      </section>
    `;
  }

  // --- VIEW A: LIBRARY HOME (VISUAL ROADMAP + 2-SECOND FUSE LOOKUP) ---
  function renderLibraryHome() {
    const q = ui.searchQuery.trim();
    const searchRes = searchAllWithFuse(q);
    const matches = searchRes.lessons;
    const vocabHits = searchRes.vocabs;
    const rm = getRoadmapData();

    let html = '';

    if (!q) {
      // Top Home Mode Switcher + "+ Thêm bài học của tôi"
      html += `
        <div class="home-mode-switch" role="tablist" aria-label="Chế độ xem trang chủ">
          <button type="button" role="tab" aria-selected="${ui.homeView === 'roadmap'}" class="home-mode-btn ${ui.homeView === 'roadmap' ? 'active' : ''}" data-home-view="roadmap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>
            Lộ trình 4.5 → 6.0+
          </button>
          <button type="button" role="tab" aria-selected="${ui.homeView === 'lookup'}" class="home-mode-btn ${ui.homeView === 'lookup' ? 'active' : ''}" data-home-view="lookup">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            Tra cứu 2 giây
          </button>
        </div>
        <div class="custom-cta-row">
          <button type="button" class="add-custom-btn" id="openCustomLessonBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span>Thêm bài học của tôi${ui.customLessons.length ? ` (${ui.customLessons.length} bài)` : ''}</span>
          </button>
        </div>
      `;

      if (ui.customLessons.length) {
        const myLessons = ui.customLessons.map(customRecordToLesson);
        html += `
          <div class="section-header" style="margin-top:2px;">
            <h2 class="section-title">Bài học cá nhân của bạn</h2>
            <span class="section-meta">${myLessons.length} bài</span>
          </div>
          <div class="lesson-list" style="margin-bottom:16px;">
            ${myLessons.map((lesson) => {
              const cat = getCategory(lesson.category);
              return `
                <button type="button" class="lesson-card" data-open-lesson="${lesson.id}">
                  <div class="lesson-card-body">
                    <div class="lesson-pill-row">
                      <span class="lesson-pill" style="color:${cat.color};background:${cat.bg};">${escHtml(cat.short)} • Bài của tôi</span>
                    </div>
                    <h3 class="lesson-card-title">${escHtml(lesson.title)}</h3>
                    <p class="lesson-card-sub">${escHtml(lesson.core.essence.slice(0, 88))}</p>
                  </div>
                  <svg class="lesson-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      if (ui.homeView === 'roadmap') {
        const ringRadius = 30;
        const ringCirc = Math.round(2 * Math.PI * ringRadius);
        const ringOffset = Math.round(ringCirc * (1 - rm.overallPct / 100));
        const nextL = rm.nextItem ? rm.nextItem.lesson : LESSONS[0];
        const nextM = rm.nextItem ? rm.nextItem.mastery : null;

        // 1. Visual Mastery Hero Card with SVG Ring + Band Target + Next Lesson CTA
        html += `
          <section class="hero-momentum roadmap-hero" aria-label="Mục tiêu và tiến độ IELTS">
            <div class="hero-top">
              <span class="streak-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.4 1 2.5 2.5 2.5 1.8 0 3-1.6 3-3.5 2 1.8 3.5 4.2 3.5 7A7 7 0 0 1 5 16.5C5 11.5 9.5 7 12 2z"/></svg>
                Chuỗi ${store.streak || 1} ngày
              </span>
              <span class="hero-band-tag">Mức hiện tại: ${escHtml(rm.estBand)} → 6.0+</span>
            </div>

            <div class="rm-hero-grid">
              <div class="rm-ring-wrap" aria-label="Hoàn thành ${rm.overallPct}%">
                <svg width="74" height="74" viewBox="0 0 74 74">
                  <circle cx="37" cy="37" r="${ringRadius}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="6.5"/>
                  <circle cx="37" cy="37" r="${ringRadius}" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"
                    stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOffset}" transform="rotate(-90 37 37)"/>
                </svg>
                <div class="rm-ring-center">
                  <strong>${rm.overallPct}%</strong>
                  <span>${rm.totalDone}/${rm.totalLessons}</span>
                </div>
              </div>
              <div class="rm-hero-copy">
                <p class="hero-spark-label" style="margin-bottom:3px;">${nextM && nextM.status === 'doing' ? 'ĐANG HỌC DỞ — HOÀN THÀNH NỐT' : 'BƯỚC TIẾP THEO TRÊN LỘ TRÌNH'}</p>
                <h2 class="hero-spark-title" style="font-size:1.02rem;margin-bottom:4px;">${escHtml(nextL.title)}</h2>
                <p class="hero-spark-sub" style="margin-bottom:10px;">${nextM && nextM.missing.length && nextM.status === 'doing' ? `Còn thiếu: ${escHtml(nextM.missing.join(' • '))}` : escHtml(getLessonObjective(nextL).goal)}</p>
                <button type="button" class="hero-cta" data-open-lesson="${nextL.id}">
                  ${nextM && nextM.status === 'doing' ? 'Học tiếp bài này' : 'Bắt đầu học ngay'}
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>

            <div class="rm-summary-strip">
              <div class="rm-stat-chip"><strong>${rm.totalDone}</strong> Đã vững</div>
              <div class="rm-stat-chip"><strong>${rm.totalDoing}</strong> Đang học</div>
              <div class="rm-stat-chip"><strong>${rm.totalLessons - rm.totalDone - rm.totalDoing}</strong> Còn lại</div>
            </div>
          </section>

          ${renderSkillRadarAndPlan()}

          <div class="section-header">
            <h2 class="section-title">Tiến độ 6 Kỹ năng</h2>
            <span class="section-meta">Chạm để lọc bài</span>
          </div>
          <div class="skill-bars-grid">
            ${CATEGORIES.map((c) => {
              const catLessons = LESSONS.filter((l) => l.category === c.id);
              const catDone = catLessons.filter((l) => getLessonMastery(l).isMastered).length;
              const catPct = catLessons.length ? Math.round((catDone / catLessons.length) * 100) : 0;
              return `
                <button type="button" class="skill-bar-card" data-skill-jump="${c.id}">
                  <div class="skill-bar-top">
                    <span class="skill-bar-name">${escHtml(c.short)}</span>
                    <span class="skill-bar-num" style="color:${c.color};">${catDone}/${catLessons.length}</span>
                  </div>
                  <div class="mini-bar-track">
                    <div class="mini-bar-fill" style="width:${catPct}%;background:${c.color};"></div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="section-header" style="margin-top:6px;">
            <h2 class="section-title">Lộ trình 4 Chặng</h2>
            <span class="section-meta">${rm.totalLessons - rm.totalDone} bài nữa chạm 6.0+</span>
          </div>
          <div class="chip-row" style="padding:0 0 12px;">
            <button type="button" class="chip ${ui.roadmapFilter === 'all' ? 'active' : ''}" data-rm-filter="all">Tất cả (${rm.totalLessons})</button>
            <button type="button" class="chip ${ui.roadmapFilter === 'todo' ? 'active' : ''}" data-rm-filter="todo">Cần học (${rm.totalLessons - rm.totalDone - rm.totalDoing})</button>
            <button type="button" class="chip ${ui.roadmapFilter === 'doing' ? 'active' : ''}" data-rm-filter="doing">Đang học (${rm.totalDoing})</button>
            <button type="button" class="chip ${ui.roadmapFilter === 'done' ? 'active' : ''}" data-rm-filter="done">Đã vững (${rm.totalDone})</button>
          </div>

          <div class="roadmap-phases">
            ${rm.phases.map((ph) => {
              const visibleItems = ui.roadmapFilter === 'all'
                ? ph.items
                : ph.items.filter((x) => x.mastery.status === ui.roadmapFilter);
              const isCollapsed = ui.roadmapFilter === 'all' ? Boolean(ui.collapsedPhases[ph.id]) : false;
              return `
                <section class="phase-card">
                  <button type="button" class="phase-head" data-toggle-phase="${ph.id}" aria-expanded="${!isCollapsed}">
                    <div class="phase-head-main">
                      <div class="phase-badges">
                        <span class="phase-step-pill" style="background:${ph.color};">${escHtml(ph.step)}</span>
                        <span class="phase-band-pill">${escHtml(ph.band)}</span>
                        <span class="phase-count-pill">${ph.done}/${ph.total} vững</span>
                      </div>
                      <h3 class="phase-title">${escHtml(ph.title)}</h3>
                      <p class="phase-goal">${escHtml(ph.goal)}</p>
                      <div class="mini-bar-track" style="margin-top:8px;">
                        <div class="mini-bar-fill" style="width:${ph.pct}%;background:${ph.color};"></div>
                      </div>
                    </div>
                    <svg class="phase-chevron ${isCollapsed ? 'collapsed' : ''}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  ${!isCollapsed ? `
                    <div class="phase-nodes">
                      ${visibleItems.length ? visibleItems.map((item, idx) => {
                        const l = item.lesson;
                        const m = item.mastery;
                        const obj = getLessonObjective(l);
                        return `
                          <button type="button" class="rm-node status-${m.status}" data-open-lesson="${l.id}">
                            <span class="rm-node-dot" aria-hidden="true">
                              ${m.status === 'done'
                                ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
                                : m.status === 'doing'
                                  ? `${m.pct}%`
                                  : `${idx + 1}`
                              }
                            </span>
                            <div class="rm-node-body">
                              <div class="rm-node-title">${escHtml(l.title)}</div>
                              <div class="rm-node-meta">
                                ${m.status === 'done'
                                  ? '<span class="status-tag done">Đã vững ✓</span>'
                                  : m.status === 'doing'
                                    ? `<span class="status-tag doing">Đang học ${m.pct}%</span><span class="rm-missing">Còn: ${escHtml(m.missing.slice(0, 2).join(', '))}</span>`
                                    : `<span class="status-tag todo">${escHtml(obj.time)} • ${escHtml(obj.tag || obj.bloom || 'Cốt lõi')}</span>`
                                }
                              </div>
                            </div>
                            <svg class="lesson-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                          </button>
                        `;
                      }).join('') : `<p class="rm-empty-filter">Không có bài nào ở trạng thái này trong ${escHtml(ph.step)}.</p>`}
                    </div>
                  ` : ''}
                </section>
              `;
            }).join('')}
          </div>
        `;

        appMain.innerHTML = html + renderCustomLessonModal();
        requestAnimationFrame(() => {
          mountSkillRadarChart(computeSkillHeatmapData().radarBands);
        });
        return;
      }

      // LOOKUP MODE: Daily Spark + 6 Bento Category Cards with Mini Progress Bars
      const spark = DAILY_SPARKS[sparkOffset % DAILY_SPARKS.length];
      html += `
        <section class="hero-momentum" aria-label="Gợi ý học nhanh hôm nay">
          <div class="hero-top">
            <span class="streak-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.4 1 2.5 2.5 2.5 1.8 0 3-1.6 3-3.5 2 1.8 3.5 4.2 3.5 7A7 7 0 0 1 5 16.5C5 11.5 9.5 7 12 2z"/></svg>
              Chuỗi ${store.streak || 1} ngày
            </span>
            <span class="hero-band-tag">${rm.totalDone}/${rm.totalLessons} bài đã vững</span>
          </div>
          <p class="hero-spark-label">Gợi ý học 3 phút hôm nay</p>
          <h2 class="hero-spark-title">${escHtml(spark.title)}</h2>
          <p class="hero-spark-sub">${escHtml(spark.sub)}</p>
          <div class="hero-footer">
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="hero-cta" data-open-lesson="${spark.id}">
                Học ngay
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
              <button type="button" class="streak-pill" id="nextSparkBtn" aria-label="Đổi gợi ý học khác" style="border:1px solid rgba(255,255,255,0.28);cursor:pointer;">Đổi gợi ý</button>
            </div>
            <div class="hero-progress-wrap">
              <span>${rm.overallPct}%</span>
              <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${Math.max(8, rm.overallPct)}%;"></div></div>
            </div>
          </div>
        </section>

        <div class="section-header">
          <h2 class="section-title">Kho kiến thức cốt lõi</h2>
          <span class="section-meta">${LESSONS.length} chuyên đề chuẩn</span>
        </div>
        <div class="cat-grid">
          ${CATEGORIES.map((c) => {
            const isSel = ui.selectedCat === c.id;
            const catLessons = LESSONS.filter((l) => l.category === c.id);
            const catDone = catLessons.filter((l) => getLessonMastery(l).isMastered).length;
            const catPct = catLessons.length ? Math.round((catDone / catLessons.length) * 100) : 0;
            return `
              <button type="button" class="cat-card ${isSel ? 'selected' : ''}" data-cat="${c.id}">
                <div class="cat-top">
                  <span class="cat-icon-box" style="color:${c.color};background:${c.bg};" aria-hidden="true">${CAT_ICONS[c.id] || ''}</span>
                  <span class="cat-badge" style="color:${c.color};background:${c.bg};">${escHtml(c.countLabel)}</span>
                </div>
                <div class="cat-name">${escHtml(c.name)}</div>
                <p class="cat-desc">${escHtml(c.desc)}</p>
                <div class="cat-prog-row">
                  <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${catPct}%;background:${c.color};"></div></div>
                  <span class="cat-prog-txt">${catDone}/${catLessons.length}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    const activeCatObj = ui.selectedCat ? getCategory(ui.selectedCat) : null;
    const listTitle = q
      ? `Kết quả cho "${escHtml(q)}"`
      : activeCatObj
        ? activeCatObj.name
        : 'Tất cả dạng đề & chuyên đề';

    html += `
      <div class="section-header">
        <h2 class="section-title">${listTitle}</h2>
        ${activeCatObj
          ? `<button type="button" class="chip" id="clearCatBtn">Xem tất cả</button>`
          : `<span class="section-meta">${matches.length} bài${q ? ` • ${searchRes.ms}ms` : ''}</span>`
        }
      </div>
    `;

    if (q && vocabHits.length) {
      html += `
        <div class="card fuse-vocab-strip">
          <div class="card-kicker" style="margin-bottom:6px;">TỪ VỰNG &amp; COLLOCATION KHỚP NHANH</div>
          <div class="connector-wrap">
            ${vocabHits.map((v) => `
              <button type="button" class="live-chip-btn" data-lookup-chip="${escHtml(v.term)}">
                ${escHtml(v.term)} <span style="opacity:0.75;font-weight:500;">• ${escHtml(v.vi.slice(0, 26))}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (!matches.length) {
      html += `
        <div class="empty-state">
          <h3>Không tìm thấy "${escHtml(q)}"</h3>
          <p>Thử gõ từ khóa ngắn như <strong>Map</strong>, <strong>Static</strong>, <strong>Process</strong>, <strong>Outweigh</strong>, <strong>YNNG</strong>, <strong>Part 3</strong> hoặc <strong>Although</strong>.</p>
          <button type="button" class="pill-btn primary" id="emptyClearSearch">Xóa tìm kiếm</button>
        </div>
      `;
    } else {
      html += `<div class="lesson-list">`;
      matches.forEach((lesson) => {
        const cat = getCategory(lesson.category);
        const isPinned = store.pinned.includes(lesson.id);
        const m = getLessonMastery(lesson);
        const statusHtml = m.status === 'done'
          ? '<span class="status-tag done">Đã vững ✓</span>'
          : m.status === 'doing'
            ? `<span class="status-tag doing">${m.pct}%</span>`
            : '';
        html += `
          <button type="button" class="lesson-card" data-open-lesson="${lesson.id}">
            <div class="lesson-card-body">
              <div class="lesson-pill-row">
                <span class="lesson-pill" style="color:${cat.color};background:${cat.bg};">${escHtml(lesson.badge)}${isPinned ? ' • Đã ghim' : ''}</span>
                ${statusHtml}
              </div>
              <h3 class="lesson-card-title">${escHtml(lesson.title)}</h3>
              <p class="lesson-card-sub">${escHtml(lesson.subtitle)}</p>
            </div>
            <svg class="lesson-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        `;
      });
      html += `</div>`;
    }

    appMain.innerHTML = html + renderCustomLessonModal();
  }

  // =========================================================================
  // 8C. PHASE 3: MICRO-TEST 10M SIMULATOR, WAVESURFER & DIFF DICTATION ENGINE
  // =========================================================================
  let wsInstance = null;

  function destroyWaveSurfer() {
    if (wsInstance) {
      try { wsInstance.destroy(); } catch (_) {}
      wsInstance = null;
    }
  }

  function mountWaveSurfer(containerId, audioUrl) {
    const el = document.getElementById(containerId);
    if (!el || !audioUrl || typeof window.WaveSurfer === 'undefined') return;
    destroyWaveSurfer();
    try {
      const style = getComputedStyle(document.documentElement);
      const primary = style.getPropertyValue('--primary').trim() || '#2554C7';
      const muted = style.getPropertyValue('--border-strong').trim() || '#CBD5E1';
      wsInstance = window.WaveSurfer.create({
        container: el,
        waveColor: muted,
        progressColor: primary,
        cursorColor: primary,
        barWidth: 2,
        barGap: 2,
        barRadius: 2,
        height: 56,
        url: audioUrl
      });
      wsInstance.on('audioprocess', (sec) => {
        if (ui.wsLoopA !== null && ui.wsLoopB !== null && ui.wsLoopB > ui.wsLoopA && sec >= ui.wsLoopB) {
          wsInstance.setTime(ui.wsLoopA);
        }
      });
      wsInstance.on('ready', () => {
        if (ui.wsRate && wsInstance) wsInstance.setPlaybackRate(ui.wsRate);
      });
    } catch (_) {}
  }

  function computeDictationDiff(expectedRaw, typedRaw) {
    const norm = (s) => String(s || '').replace(/[.,!?;:"“”‘’]/g, '').replace(/\s+/g, ' ').trim();
    const expected = norm(expectedRaw);
    const typed = norm(typedRaw);
    const expWords = expected ? expected.split(' ') : [];
    const typWords = typed ? typed.split(' ') : [];

    let parts = [];
    if (window.Diff && typeof window.Diff.diffWords === 'function') {
      parts = window.Diff.diffWords(expected, typed, { ignoreCase: true });
    } else {
      // Pure-JS word fallback if CDN offline
      const maxLen = Math.max(expWords.length, typWords.length);
      for (let i = 0; i < maxLen; i += 1) {
        const ew = expWords[i] || '';
        const tw = typWords[i] || '';
        if (ew.toLowerCase() === tw.toLowerCase() && ew) parts.push({ value: ew + ' ' });
        else {
          if (ew) parts.push({ removed: true, value: ew + ' ' });
          if (tw) parts.push({ added: true, value: tw + ' ' });
        }
      }
    }

    let matchedWords = 0;
    const missedWords = [];
    const extraWords = [];
    const html = parts.map((p) => {
      const txt = escHtml(p.value);
      const tokens = p.value.trim() ? p.value.trim().split(/\s+/) : [];
      if (p.removed) {
        tokens.forEach((w) => missedWords.push(w));
        return `<span class="diff-miss" title="Từ nghe thiếu">${txt}</span>`;
      }
      if (p.added) {
        tokens.forEach((w) => extraWords.push(w));
        return `<span class="diff-wrong" title="Từ gõ dư/sai">${txt}</span>`;
      }
      matchedWords += tokens.length;
      return `<span class="diff-ok">${txt}</span>`;
    }).join('');

    // Detect missed -s / -ed endings specifically!
    const endingAlerts = [];
    missedWords.forEach((mw) => {
      const lowM = mw.toLowerCase();
      if (/(s|es|ed|d)$/.test(lowM)) {
        const stem = lowM.replace(/(es|ed|s|d)$/, '');
        if (stem.length >= 3 && extraWords.some((ew) => ew.toLowerCase().startsWith(stem))) {
          endingAlerts.push(mw);
        }
      }
    });

    const pct = expWords.length ? Math.min(100, Math.round((matchedWords / expWords.length) * 100)) : 0;
    return { html, pct, matchedWords, totalWords: expWords.length, endingAlerts: Array.from(new Set(endingAlerts)), missedWords };
  }

  function stopMtTimer() {
    if (ui.mtTimerId) {
      clearInterval(ui.mtTimerId);
      ui.mtTimerId = null;
    }
  }

  function startMicroTest(skill) {
    const pool = MICRO_TESTS[skill] || MICRO_TESTS.reading || [];
    if (!pool.length) return;
    stopSpeech();
    stopMtTimer();
    const test = pool[0];
    ui.mtActive = test;
    ui.mtPane = 'passage';
    ui.mtSec = test.durationSec || 600;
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
      if (ui.mtSec <= 0) {
        stopMtTimer();
        submitMicroTest();
      }
    }, 1000);
  }

  async function submitMicroTest() {
    if (!ui.mtActive || ui.mtSubmitted) return;
    stopMtTimer();
    ui.mtSubmitted = true;
    ui.mtShowTranscript = true;
    const qs = ui.mtActive.questions || [];
    let score = 0;
    const weakTypes = [];
    for (let i = 0; i < qs.length; i += 1) {
      const q = qs[i];
      const userAns = ui.mtAnswers[q.id] || '(Chưa chọn)';
      if (userAns === q.correct) {
        score += 1;
      } else {
        weakTypes.push(q.trapType);
        if (DB && DB.isAvailable) {
          await DB.logMistake({
            skill: ui.mtActive.skill,
            category: q.trapType,
            lessonId: ui.activeLessonId || ui.mtActive.id,
            original: `${q.prompt} -> ${userAns}`,
            fix: q.correct,
            rule: `${q.paraphrase} | ${q.why}`
          });
        }
      }
    }
    const ratio = qs.length ? score / qs.length : 0;
    const estBand = ratio >= 0.95 ? '7.5+' : ratio >= 0.75 ? '6.5' : ratio >= 0.5 ? '5.5' : '4.5';
    if (DB && DB.isAvailable) {
      await DB.logTestSession({
        skill: ui.mtActive.skill,
        mode: 'micro-test-10m',
        rawScore: score,
        band: estBand,
        weakTypes
      });
    }
    render();
    showToast(`Đã nộp bài: ${score}/${qs.length} câu đúng (Ước lượng Band ${estBand})!`);
  }

  function renderMicroTestModal() {
    if (!ui.mtActive) return '';
    const mt = ui.mtActive;
    const qs = mt.questions || [];
    const correctCount = ui.mtSubmitted ? qs.filter((q) => ui.mtAnswers[q.id] === q.correct).length : 0;
    const isList = mt.skill === 'listening';

    return `
      <div class="mt-overlay" role="dialog" aria-modal="true" aria-labelledby="mtModalTitle">
        <div class="mt-shell">
          <header class="mt-topbar">
            <div style="min-width:0;">
              <span class="goal-kicker">IELTS ON COMPUTER • MICRO-TEST 10 PHÚT</span>
              <h3 id="mtModalTitle" class="mt-title">${escHtml(mt.title)}</h3>
            </div>
            <div class="mt-top-actions">
              <span class="sprint-timer-pill" id="mtTimerVal">${formatSec(Math.max(0, ui.mtSec))}</span>
              <button type="button" class="icon-btn" id="closeMtBtn" aria-label="Đóng phòng thi thử">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
          </header>

          <div class="mt-mobile-tabs" role="tablist">
            <button type="button" class="home-mode-btn ${ui.mtPane === 'passage' ? 'active' : ''}" data-mt-pane="passage">${isList ? 'Audio & Transcript' : 'Bài đọc (Highlight)'}</button>
            <button type="button" class="home-mode-btn ${ui.mtPane === 'questions' ? 'active' : ''}" data-mt-pane="questions">Câu hỏi (${Object.keys(ui.mtAnswers).length}/${qs.length})</button>
          </div>

          <div class="mt-split">
            <section class="mt-pane mt-passage-pane ${ui.mtPane === 'passage' ? 'mob-show' : ''}">
              <div class="mt-toolbar">
                ${isList ? `
                  <button type="button" class="pill-btn primary" id="mtPlayAudio10">Nghe 1.0x</button>
                  <button type="button" class="pill-btn" id="mtPlayAudio085">Chậm 0.85x</button>
                  <button type="button" class="pill-btn" id="mtStopAudio">Dừng</button>
                  <button type="button" class="copy-btn" id="mtToggleScript">${ui.mtShowTranscript ? 'Ẩn Transcript' : 'Hiện Transcript'}</button>
                ` : `
                  <button type="button" class="copy-btn ${ui.mtHighlightMode ? 'active' : ''}" id="mtToggleHlBtn">${ui.mtHighlightMode ? 'Đang bật Bôi vàng (chạm câu)' : 'Bôi vàng Highlight'}</button>
                  <button type="button" class="copy-btn" id="mtHlSelectionBtn">Bôi chữ đang chọn</button>
                `}
              </div>

              ${(!isList || ui.mtShowTranscript) ? `
                <div class="mt-passage-body" id="mtPassageBody">
                  ${mt.sentences.map((sent, idx) => {
                    const isEv = ui.mtSubmitted && ui.mtFocusEvIdx === idx;
                    const isHl = Boolean(ui.mtHighlightedSents[idx]);
                    return `<span id="mtSent_${idx}" class="mt-sent ${isHl ? 'user-hl' : ''} ${isEv ? 'ev-glow' : ''}" data-mt-sent="${idx}">${escHtml(sent)}</span> `;
                  }).join('')}
                </div>
              ` : `
                <div class="empty-state" style="margin-top:10px;">
                  <h3>Đang ẩn Transcript như thi thật</h3>
                  <p>Bấm <strong>Nghe 1.0x</strong> phía trên rồi chuyển sang tab <strong>Câu hỏi</strong> để chọn đáp án. Sau khi nộp bài, Transcript sẽ tự mở kèm tô sáng dẫn chứng!</p>
                </div>
              `}
            </section>

            <section class="mt-pane mt-questions-pane ${ui.mtPane === 'questions' ? 'mob-show' : ''}">
              ${ui.mtSubmitted ? `
                <div class="mt-score-banner">
                  <div>
                    <strong>Kết quả Hậu kiểm: ${correctCount}/${qs.length} câu đúng</strong>
                    <p style="margin:2px 0 0;font-size:0.79rem;opacity:0.9;">Lỗi sai đã tự động ghi vào sổ lỗi <strong>Dexie (mistakes)</strong>. Bấm <em>Soi câu dẫn chứng</em> để nhảy tới đúng câu trong bài!</p>
                  </div>
                </div>
              ` : ''}

              <div class="mt-q-list">
                ${qs.map((q, qIdx) => {
                  const picked = ui.mtAnswers[q.id];
                  const isOk = picked === q.correct;
                  return `
                    <article class="mt-q-card ${ui.mtSubmitted ? (isOk ? 'q-ok' : 'q-err') : ''}">
                      <div class="mt-q-top">
                        <span class="trap-num-badge">Câu ${qIdx + 1} • ${escHtml(q.type)}</span>
                        ${ui.mtSubmitted ? `<span class="status-tag ${isOk ? 'done' : 'doing'}">${isOk ? 'Đúng ✓' : 'Sai ✗'}</span>` : ''}
                      </div>
                      <p class="mt-q-prompt">${escHtml(q.prompt)}</p>
                      <div class="trap-choices">
                        ${q.options.map((opt) => {
                          let cls = 'trap-choice-btn';
                          if (ui.mtSubmitted) {
                            if (opt === q.correct) cls += ' correct';
                            else if (opt === picked) cls += ' wrong';
                          } else if (opt === picked) {
                            cls += ' picked';
                          }
                          return `<button type="button" class="${cls}" data-mt-ans="${escHtml(q.id)}" data-mt-val="${escHtml(opt)}" ${ui.mtSubmitted ? 'disabled' : ''}>${escHtml(opt)}</button>`;
                        }).join('')}
                      </div>
                      ${ui.mtSubmitted ? `
                        <div class="mt-forensics">
                          <div class="mt-forensics-top">
                            <span class="lt-cat-pill">${escHtml(q.trapType)}</span>
                            <button type="button" class="copy-btn active" data-mt-ev="${q.evIdx}">Soi câu dẫn chứng ↗</button>
                          </div>
                          <p class="mt-para-line"><strong>Paraphrase:</strong> ${escHtml(q.paraphrase)}</p>
                          <p class="mt-why-line">${escHtml(q.why)}</p>
                        </div>
                      ` : ''}
                    </article>
                  `;
                }).join('')}
              </div>

              <div class="mt-footer-bar">
                ${!ui.mtSubmitted
                  ? `<button type="button" class="pill-btn primary" id="submitMtBtn" style="width:100%;justify-content:center;">Nộp bài &amp; Giải phẫu đáp án</button>`
                  : `<button type="button" class="pill-btn primary" id="restartMtBtn" style="width:100%;justify-content:center;">Làm lại Micro-Test</button>`
                }
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  function renderDictationStudio() {
    const sets = DICTATION_SETS || [];
    const curr = sets[ui.dicIdx % (sets.length || 1)];
    if (!curr) return '';
    return `
      <div class="card dictation-card">
        <div class="template-head" style="margin-bottom:6px;">
          <div>
            <span class="goal-kicker">DICTATION STUDIO • DIFF CHÍNH TẢ</span>
            <h3 class="card-title" style="margin:2px 0 0;">Chép chính tả từng câu (${ui.dicIdx + 1}/${sets.length})</h3>
          </div>
          <button type="button" class="copy-btn" id="nextDicBtn">Câu tiếp →</button>
        </div>
        <div class="lesson-pill-row" style="margin-bottom:6px;">
          <span class="goal-meta-pill bloom">${escHtml(curr.part)}</span>
          <span class="section-meta">${escHtml(curr.hint)}</span>
        </div>
        <div class="mp3-controls" style="margin-bottom:10px;">
          <button type="button" class="pill-btn primary" id="playDicBtn">Nghe câu (${ui.dicRate}x)</button>
          ${[0.75, 0.85, 1.0, 1.25].map((r) => `
            <button type="button" class="chip ${ui.dicRate === r ? 'active' : ''}" data-dic-rate="${r}">${r}x</button>
          `).join('')}
        </div>
        <textarea id="dictationInput" class="scanner-textarea" style="min-height:84px;" placeholder="Nghe kỹ và gõ lại chính xác từng từ (chú ý âm cuối -s / -ed và con số)...">${escHtml(ui.dicInput)}</textarea>
        <div class="scanner-actions" style="margin-top:8px;">
          <button type="button" class="pill-btn primary" id="checkDicBtn">Chấm chính tả (Diff)</button>
          <button type="button" class="pill-btn" id="revealDicBtn">Hiện đáp án gốc</button>
        </div>
        ${ui.dicResult ? `
          <div class="dic-result-box">
            <div class="lt-report-head" style="margin-bottom:6px;">
              <strong>Độ chính xác: ${ui.dicResult.pct}% (${ui.dicResult.matchedWords}/${ui.dicResult.totalWords} từ)</strong>
              <span class="section-meta">Xanh = Đúng • Đỏ = Thiếu/Sai</span>
            </div>
            <div class="dic-diff-view">${ui.dicResult.html}</div>
            ${ui.dicResult.endingAlerts.length ? `
              <div class="trap-takeaway" style="margin-top:8px;">
                <strong>⚠ Thiếu âm cuối (-s / -ed):</strong> ${escHtml(ui.dicResult.endingAlerts.join(', '))}
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderWaveMp3Studio() {
    return `
      <div class="studio-card">
        <div class="template-head" style="margin-bottom:6px;">
          <div>
            <span class="goal-kicker">WAVESURFER.JS • A–B LOOP</span>
            <h3 class="card-title" style="margin:2px 0 0;">Luyện nghe sóng âm MP3 từ máy</h3>
          </div>
          <label class="copy-btn" for="mp3FileInput" style="cursor:pointer;">${ui.mp3Name ? 'Đổi file' : 'Mở MP3'}</label>
        </div>
        <input id="mp3FileInput" type="file" accept="audio/*" class="sr-only">
        ${ui.mp3Url ? `
          <p class="section-meta" style="margin:0 0 6px;">Đang nạp: <strong>${escHtml(ui.mp3Name)}</strong>${ui.wsLoopA !== null ? ` • Lặp A (${ui.wsLoopA.toFixed(1)}s)${ui.wsLoopB !== null ? ` → B (${ui.wsLoopB.toFixed(1)}s)` : ''}` : ''}</p>
          <div id="mp3WaveBox" class="wave-box"></div>
          <audio id="localAudioEl" class="audio-native" controls src="${ui.mp3Url}"></audio>
          <div class="mp3-controls">
            <button type="button" class="pill-btn primary" id="wsPlayToggleBtn">Phát / Dừng sóng</button>
            <button type="button" class="pill-btn" id="seekBack3">-3s</button>
            <button type="button" class="pill-btn" id="seekBack5">-5s</button>
            <button type="button" class="pill-btn" id="seekFwd5">+5s</button>
          </div>
          <div class="mp3-controls" style="margin-top:6px;">
            <button type="button" class="chip ${ui.wsLoopA !== null ? 'active' : ''}" id="wsSetABtn">Đặt điểm A</button>
            <button type="button" class="chip ${ui.wsLoopB !== null ? 'active' : ''}" id="wsSetBBtn">Đặt điểm B</button>
            ${ui.wsLoopA !== null ? `<button type="button" class="chip" id="wsClearLoopBtn">Tắt lặp A–B</button>` : ''}
            ${[0.75, 0.85, 1.0, 1.25].map((r) => `<button type="button" class="chip ${ui.wsRate === r ? 'active' : ''}" data-mp3-rate="${r}">${r}x</button>`).join('')}
          </div>
        ` : `<p class="section-meta" style="margin:0;">Chọn file MP3/M4A bài nghe từ điện thoại để vẽ sóng âm WaveSurfer, tua -3s/-5s và lặp đoạn A–B nghe bẫy.</p>`}
      </div>
    `;
  }

  function renderOfficialPracticeHub(defaultSkill) {
    const activeF = ui.linksFilter || 'all';
    const filtered = activeF === 'all'
      ? OFFICIAL_PRACTICE_LINKS
      : OFFICIAL_PRACTICE_LINKS.filter((lk) => lk.skills.includes(activeF));
    return `
      <div class="card official-links-card">
        <span class="goal-kicker">KHO ĐỀ THI THẬT MIỄN PHÍ (7 NGUỒN CHỌN LỌC)</span>
        <h3 class="card-title" style="margin:3px 0 8px;">Luyện Full Test (British Council • IDP • DOL • STUDY4)</h3>
        <div class="chip-row" style="padding:0 0 10px;">
          <button type="button" class="chip ${activeF === 'all' ? 'active' : ''}" data-links-filter="all">Tất cả (7)</button>
          <button type="button" class="chip ${activeF === 'reading' ? 'active' : ''}" data-links-filter="reading">Reading</button>
          <button type="button" class="chip ${activeF === 'listening' ? 'active' : ''}" data-links-filter="listening">Listening</button>
          <button type="button" class="chip ${activeF === 'computer' ? 'active' : ''}" data-links-filter="computer">Thi máy thật</button>
        </div>
        <div class="official-links-list">
          ${filtered.map((lk) => `
            <a class="official-link-item" href="${escHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
              <div class="official-link-body">
                <span class="official-link-badge">${escHtml(lk.badge)}</span>
                <strong class="official-link-title">${escHtml(lk.title)}</strong>
                <span class="official-link-desc">${escHtml(lk.desc)}</span>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  // --- VIEW B: LESSON DETAIL (PEDAGOGICAL MICRO-CARDS + 4-CRITERIA X-RAY + BAND SLIDER) ---
  function renderLessonDetail(lessonId) {
    const lesson = getAllLessons().find((l) => l.id === lessonId);
    if (!lesson) {
      ui.activeLessonId = null;
      renderLibraryHome();
      return;
    }
    const cat = getCategory(lesson.category);
    const isPinned = store.pinned.includes(lesson.id);
    const noteVal = store.notes[lesson.id] || '';
    const obj = getLessonObjective(lesson);
    const m = getLessonMastery(lesson);

    const tab2Label = getTab2Label(lesson.category);

    let segHtml = '';

    if (ui.activeSegment === 'core') {
      const checkedArr = Array.isArray(store.checks[lesson.id]) ? store.checks[lesson.id] : [];
      const visual = VISUALS[lesson.id];
      segHtml = `
        ${renderEssenceCard(lesson)}
        ${visual ? `
          <div class="visual-card">
            <h3 class="visual-title">${escHtml(visual.title)}</h3>
            ${visual.svg}
            <p class="visual-caption">${escHtml(visual.caption)}</p>
          </div>
        ` : ''}
        ${renderTrapCards(lesson.core.traps)}
        ${renderSmartChecklist(lesson, checkedArr)}
        <button type="button" class="next-step-btn" data-seg="templates">
          <span>Bước tiếp theo: <strong>2. ${escHtml(tab2Label)}</strong></span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      `;
    } else if (ui.activeSegment === 'templates') {
      const canSendPractice = lesson.category === 'wt1' || lesson.category === 'wt2' || lesson.isCustom;
      segHtml = `
        <div class="tpl-legend-bar">
          <span class="tpl-legend-hint">Chạm vào <span class="tpl-slot">ô nét đứt</span> để tự điền ý của bạn</span>
          <div style="display:flex;gap:6px;">
            ${canSendPractice ? `<button type="button" class="copy-btn active" id="sendAllTplPracticeBtn">Ghép hết &amp; Chấm →</button>` : ''}
            <button type="button" class="copy-btn" id="copyAllTplBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Chép hết
            </button>
          </div>
        </div>
      ` + lesson.templates.map((tpl, idx) => `
        <div class="template-card" data-tpl-card="${idx}">
          <div class="template-head">
            <h3 class="template-part">${escHtml(tpl.part)}</h3>
            <button type="button" class="copy-btn" data-copy-tpl="${idx}" aria-label="Sao chép khung ${escHtml(tpl.part)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Sao chép
            </button>
          </div>
          <div class="template-text formatted" id="tplText_${idx}">${formatTemplateText(tpl.text)}</div>
          <p class="template-note">${formatInlineTerms(tpl.note)}</p>
          ${canSendPractice ? `
            <div style="margin-top:8px;display:flex;justify-content:flex-end;">
              <button type="button" class="send-practice-btn" data-send-tpl-practice="${idx}">
                Ghép đoạn &amp; Đưa sang Chấm bài →
              </button>
            </div>
          ` : ''}
        </div>
      `).join('');
    } else if (ui.activeSegment === 'vocab') {
      const kw = LESSON_COLLOC_KEYWORDS[lesson.id] || (lesson.keywords && lesson.keywords[0]) || 'study';
      const liveEntry = ui.lessonCollocs[lesson.id];
      segHtml = renderLessonVocabSection(lesson.id) + `
        <div class="card live-panel">
          <div class="template-head" style="margin-bottom:6px;">
            <div>
              <span class="goal-kicker">DATAMUSE LIVE API</span>
              <h3 class="card-title" style="margin:2px 0 0;">Mở rộng Collocation sống (${escHtml(kw)})</h3>
            </div>
            <button type="button" class="copy-btn" id="expandLessonCollocBtn" data-kw="${escHtml(kw)}" ${ui.lessonCollocLoading ? 'disabled' : ''}>
              ${ui.lessonCollocLoading ? 'Đang tải...' : (liveEntry ? 'Tải lại' : 'Mở rộng Collocation')}
            </button>
          </div>
          ${liveEntry && liveEntry.items.length ? `
            <p class="section-meta" style="margin:0 0 8px;">Chạm bất kỳ cụm nào để xem IPA, nghe phát âm bản xứ, dịch nghĩa &amp; lưu Sổ tay:</p>
            <div class="connector-wrap">
              ${liveEntry.items.map((phrase) => `<button type="button" class="live-chip-btn" data-lookup-chip="${escHtml(phrase)}">${escHtml(phrase)}</button>`).join('')}
            </div>
          ` : `<p class="section-meta" style="margin:0;">Bấm nút trên để gợi ý thêm cụm tính từ + danh từ &amp; từ đồng nghĩa thực tế cho chủ đề này (tự lưu cache offline).</p>`}
        </div>
      `;
    } else if (ui.activeSegment === 'grammar') {
      const pairs = CONTRAST_PAIRS[lesson.id] || [];
      segHtml = `
        <div class="card">
          <h3 class="card-title">Thì bắt buộc</h3>
          <p style="margin:0;font-size:0.93rem;line-height:1.55;">${formatInlineTerms(lesson.grammar.tense)}</p>
        </div>
        <div class="card">
          <h3 class="card-title">Cấu trúc câu ăn điểm</h3>
          <div class="gram-struct-list">
            ${lesson.grammar.structures.map((s) => {
              const cIdx = s.indexOf(':');
              if (cIdx > 2 && cIdx <= 64) {
                const head = s.slice(0, cIdx).trim();
                const formula = s.slice(cIdx + 1).trim();
                return `
                  <div class="gram-struct-item">
                    <strong class="gram-struct-title">${escHtml(head)}</strong>
                    <span class="gram-struct-formula">${formatInlineTerms(formula)}</span>
                  </div>
                `;
              }
              return `<div class="gram-struct-item"><span class="gram-struct-formula">${formatInlineTerms(s)}</span></div>`;
            }).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">Từ nối & Cụm chuyển ý đặc trưng</h3>
          <div class="connector-wrap">
            ${lesson.grammar.connectors.map((c) => `<span class="connector-tag">${escHtml(c)}</span>`).join('')}
          </div>
        </div>
        ${pairs.length ? `
          <div class="section-header" style="margin-top:14px;">
            <h3 class="section-title" style="font-size:0.96rem;">So sánh Tương phản (Band 4.5 ✗ → 6.5 ✓)</h3>
          </div>
          ${pairs.map((p) => `
            <div class="contrast-card">
              <p class="contrast-bad"><strong>✗ Band 4.5:</strong> ${escHtml(p.bad)}</p>
              <p class="contrast-good"><strong>✓ Band 6.5:</strong> ${escHtml(p.good)}</p>
              <p class="contrast-why"><strong>Vì sao lên điểm:</strong> ${escHtml(p.why)}</p>
            </div>
          `).join('')}
        ` : ''}
      `;
    } else if (ui.activeSegment === 'sample') {
      const isListening = lesson.category === 'listening';
      const isSpeaking = lesson.category === 'speaking';
      const isReading = lesson.category === 'reading';
      const hasDialogue = Array.isArray(lesson.sample.dialogue);
      const visual = VISUALS[lesson.id];
      const xrayBlocks = ANNOTATED_SAMPLES[lesson.id];
      const morphPack = BAND_MORPH_SAMPLES[lesson.id];
      const activeBand = morphPack && morphPack[ui.sampleBand] ? ui.sampleBand : '6.5';
      const activeSampleText = morphPack && morphPack[activeBand] ? morphPack[activeBand].text : lesson.sample.text;
      const activeBandWhy = morphPack && morphPack[activeBand] ? morphPack[activeBand].why : '';
      const f = ui.xrayFilters;
      const anyXrayCrit = Boolean(f.ta || f.cc || f.lr || f.gra);
      const bandSliderIdx = activeBand === '5.0' ? 0 : activeBand === '8.0' ? 2 : 1;

      segHtml = `
        ${visual ? `
          <div class="visual-card">
            <h3 class="visual-title">${escHtml(visual.title)}</h3>
            ${visual.svg}
            <p class="visual-caption">${escHtml(visual.caption)}</p>
          </div>
        ` : ''}
        <div class="sample-box">
          <h3 class="card-title" style="margin:0 0 10px;">${escHtml(lesson.sample.title)}</h3>

          ${morphPack ? `
            <div class="band-morph-box">
              <div class="band-morph-head">
                <span class="goal-kicker">THANH TRƯỢT BIẾN HÓA BAND</span>
                <span class="band-pill">Band ${escHtml(activeBand)}</span>
              </div>
              <div class="band-pills-row" role="tablist" aria-label="Chọn mức Band bài mẫu">
                <button type="button" role="tab" aria-selected="${activeBand === '5.0'}" class="band-step-btn ${activeBand === '5.0' ? 'active' : ''}" data-band-pick="5.0">Band 5.0</button>
                <button type="button" role="tab" aria-selected="${activeBand === '6.5'}" class="band-step-btn ${activeBand === '6.5' ? 'active' : ''}" data-band-pick="6.5">Band 6.5</button>
                <button type="button" role="tab" aria-selected="${activeBand === '8.0'}" class="band-step-btn ${activeBand === '8.0' ? 'active' : ''}" data-band-pick="8.0">Band 8.0</button>
              </div>
              <input type="range" id="bandRangeSlider" class="band-range" min="0" max="2" step="1" value="${bandSliderIdx}" aria-label="Trượt để đổi mức Band 5.0, 6.5, 8.0">
              ${activeBandWhy ? `<p class="band-why-bar">${escHtml(activeBandWhy)}</p>` : ''}
            </div>
          ` : ''}

          <div class="xray-lens-bar" aria-label="Thấu kính X-Ray 4 tiêu chí IELTS">
            <span class="xray-lens-label">Thấu kính X-Ray 4 tiêu chí (bật lọc màu &amp; chạm để xem lý do):</span>
            <div class="xray-filter-row">
              <button type="button" class="xf-pill xf-ta ${f.ta ? 'active' : ''}" data-xray-filter="ta" aria-pressed="${f.ta}">TA/TR</button>
              <button type="button" class="xf-pill xf-cc ${f.cc ? 'active' : ''}" data-xray-filter="cc" aria-pressed="${f.cc}">CC</button>
              <button type="button" class="xf-pill xf-lr ${f.lr ? 'active' : ''}" data-xray-filter="lr" aria-pressed="${f.lr}">LR</button>
              <button type="button" class="xf-pill xf-gra ${f.gra ? 'active' : ''}" data-xray-filter="gra" aria-pressed="${f.gra}">GRA</button>
              ${xrayBlocks ? `<button type="button" class="xf-pill xf-blk ${ui.xrayMode ? 'active' : ''}" data-xray-mode="${ui.xrayMode ? 'off' : 'on'}">Phân tách đoạn</button>` : ''}
              ${isReading ? `<button type="button" class="xf-pill xf-lin ${ui.linearMode ? 'active' : ''}" id="toggleLinearBtn" aria-pressed="${ui.linearMode}">Tách khung S–V–O</button>` : ''}
            </div>
          </div>

          ${ui.xrayTooltip ? `
            <div class="xray-tooltip-card" role="status">
              <div class="xray-tip-head">
                <span class="band-pill">${escHtml(ui.xrayTooltip.crit)}</span>
                <strong class="xray-tip-phrase">“${escHtml(ui.xrayTooltip.phrase)}”</strong>
                <button type="button" class="icon-btn" id="closeXrayTipBtn" aria-label="Đóng giải thích" style="min-width:28px;min-height:28px;">×</button>
              </div>
              <p class="xray-tip-reason">${escHtml(ui.xrayTooltip.reason)}</p>
            </div>
          ` : ''}

          <div class="vocab-hint-bar">
            <span>${anyXrayCrit ? 'Chạm vào bất kỳ <strong>đoạn tô màu</strong> nào để xem lý do ăn điểm chuẩn giám khảo.' : (ui.linearMode ? 'Chế độ <strong>Linearthinking</strong>: mệnh đề phụ đã được làm mờ để nổi bật trục ý chính S–V–O.' : 'Chạm vào các <strong style="color:var(--vocab-text);border-bottom:2px dashed var(--vocab-underline);">từ gạch chân</strong> (Band 5.5–6.5+) để xem nghĩa, AWL/ACL &amp; phát âm.')}</span>
          </div>

          ${ui.xrayMode && xrayBlocks && activeBand === '6.5' && !anyXrayCrit ? `
            <div class="xray-list">
              ${xrayBlocks.map((b) => `
                <div class="xray-block c-${b.color || 'blue'}">
                  <span class="xray-tag">${escHtml(b.tag)}</span>
                  <p class="xray-text">${highlightKnownVocab(b.text)}</p>
                  <p class="xray-note">${escHtml(b.note)}</p>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="sample-text morph-stable">${renderSampleWithXray(activeSampleText, f, isReading && ui.linearMode)}</div>
          `}

          <div class="audio-bar">
            <button type="button" class="pill-btn primary" id="speakNormalBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Nghe 1.0x
            </button>
            <button type="button" class="pill-btn" id="speakSlowBtn">
              Nghe chậm 0.85x
            </button>
            <button type="button" class="pill-btn" id="stopSpeakBtn">
              Dừng
            </button>
            ${!hasDialogue ? `
              <button type="button" class="pill-btn ${ui.voiceGender === 'female' ? 'active' : ''}" data-voice="female">Giọng Nữ</button>
              <button type="button" class="pill-btn ${ui.voiceGender === 'male' ? 'active' : ''}" data-voice="male">Giọng Nam</button>
            ` : `<span class="section-meta" style="width:100%;">Tự động đổi giọng Nam / Nữ theo nhân vật hội thoại</span>`}
          </div>
        </div>
      `;

      // Listening MP3 WaveSurfer Studio
      if (isListening) {
        segHtml += renderWaveMp3Studio();
      }

      // Speaking Voice Recorder + WaveSurfer Waveform
      if (isSpeaking) {
        segHtml += `
          <div class="studio-card">
            <h3 class="card-title">Ghi âm giọng nói &amp; Sóng âm (WaveSurfer)</h3>
            <div class="recorder-status">
              <span class="rec-dot ${ui.isRecording ? 'recording' : ''}"></span>
              <span id="recStatusText">${ui.isRecording ? `Đang ghi âm... ${formatSec(ui.recSeconds)}` : (ui.recUrl ? 'Đã ghi âm xong — xem sóng âm & bấm Play kiểm tra âm cuối!' : 'Bấm Bắt đầu để nói thử câu trả lời của bạn.')}</span>
            </div>
            <div class="mp3-controls">
              ${!ui.isRecording
                ? `<button type="button" class="pill-btn primary" id="startRecBtn">Bắt đầu ghi âm</button>`
                : `<button type="button" class="pill-btn danger" id="stopRecBtn">Dừng ghi âm</button>`
              }
            </div>
            ${ui.recUrl ? `<div id="speakWaveBox" class="wave-box"></div><audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}
          </div>
        `;
      }
    } else if (ui.activeSegment === 'practice') {
      segHtml = renderPracticeSection(lesson);
    }

    appMain.innerHTML = `
      <div class="detail-header">
        <button type="button" class="back-btn" id="detailBackBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          Quay lại
        </button>
        <div class="detail-actions">
          ${lesson.isCustom ? `
            <button type="button" class="icon-btn" id="deleteCustomLessonBtn" data-del-custom="${lesson.customDbId}" aria-label="Xóa bài học cá nhân này">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          ` : ''}
          <button type="button" class="icon-btn ${isPinned ? 'active' : ''}" id="pinLessonBtn" aria-label="${isPinned ? 'Bỏ ghim bài học' : 'Ghim bài học vào sổ tay'}">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="${isPinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </button>
        </div>
      </div>

      <section class="detail-hero-compact" aria-label="Thông tin và mục tiêu bài học">
        <div class="compact-top-row">
          <span class="lesson-pill" style="color:${cat.color};background:${cat.bg};">${escHtml(lesson.badge)}</span>
          <div class="goal-meta-pills">
            <span class="goal-meta-pill">${escHtml(obj.time)}</span>
            <span class="goal-meta-pill bloom">${escHtml(obj.tag || 'Cốt lõi')}</span>
          </div>
        </div>
        <h2 class="detail-title compact">${escHtml(lesson.title)}</h2>
        <p class="compact-goal-line"><strong>Mục tiêu:</strong> ${escHtml(obj.goal)}</p>
      </section>

      <div class="detail-tabs-wrap sticky-tabs">
        <div class="detail-tabs" role="tablist" aria-label="6 phần kiến thức & luyện tập của dạng đề">
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'core'}" class="detail-tab ${ui.activeSegment === 'core' ? 'active' : ''}" data-seg="core">1. Bản chất</button>
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'templates'}" class="detail-tab ${ui.activeSegment === 'templates' ? 'active' : ''}" data-seg="templates">2. ${escHtml(tab2Label)}</button>
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'vocab'}" class="detail-tab ${ui.activeSegment === 'vocab' ? 'active' : ''}" data-seg="vocab">3. Từ vựng</button>
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'grammar'}" class="detail-tab ${ui.activeSegment === 'grammar' ? 'active' : ''}" data-seg="grammar">4. Ngữ pháp</button>
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'sample'}" class="detail-tab ${ui.activeSegment === 'sample' ? 'active' : ''}" data-seg="sample">5. Bài mẫu</button>
          <button type="button" role="tab" aria-selected="${ui.activeSegment === 'practice'}" class="detail-tab ${ui.activeSegment === 'practice' ? 'active' : ''}" data-seg="practice">6. Luyện tập</button>
        </div>
      </div>

      <div id="segmentContent">${segHtml}</div>

      <div class="mastery-action-bar">
        <button type="button" class="master-toggle-btn ${m.isMastered ? 'mastered' : ''}" id="toggleMasterLessonBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
          <span>${m.isMastered ? 'Đã nắm vững bài này (100%) ✓' : `Đánh dấu đã nắm vững bài này (${m.pct}%)`}</span>
        </button>
      </div>

      <details class="card note-details" style="margin-top:12px;" ${noteVal.trim() ? 'open' : ''}>
        <summary class="note-summary">
          <span>Ghi chú cá nhân của bạn</span>
          <span class="section-meta">${noteVal.trim() ? 'Đã lưu' : 'Chạm để mở'}</span>
        </summary>
        <textarea id="lessonNoteInput" class="note-area" style="margin-top:10px;" placeholder="Ghi lại lỗi bạn hay sai hoặc cụm từ tâm đắc cho dạng này...">${escHtml(noteVal)}</textarea>
      </details>
      ${renderMicroTestModal()}
    `;

    // Auto-scroll active tab & mount WaveSurfer waveforms if present
    requestAnimationFrame(() => {
      const activeTabEl = appMain.querySelector('.detail-tab.active');
      if (activeTabEl) {
        activeTabEl.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' });
      }
      if (ui.mp3Url && document.getElementById('mp3WaveBox')) {
        mountWaveSurfer('mp3WaveBox', ui.mp3Url);
      } else if (ui.recUrl && document.getElementById('speakWaveBox')) {
        mountWaveSurfer('speakWaveBox', ui.recUrl);
      }
    });
  }

  // --- GUIDED PRACTICE STUDIO (TAB 6: WRITING LINTER / SPEAKING TIMER / SPOT TRAPS) ---
  function lintWritingDraft(text, lesson) {
    const issues = [];
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const isT1 = lesson.category === 'wt1';
    const isT2 = lesson.category === 'wt2';

    // 1. Contractions
    const contractions = text.match(/\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|it's|that's|there's|i'm|you're|we're|they're|cuz)\b/gi);
    if (contractions) {
      issues.push(`Lỗi Viết tắt (No Contractions): phát hiện "${[...new Set(contractions)].join(', ')}" → Hãy viết đầy đủ (do not, cannot, it is, because...).`);
    }
    // 2. Informal words / punctuation
    const informal = text.match(/\b(stuff|things|kids|get rid of|for sure|etc\.?|a lot of|awesome|super)\b|!/gi);
    if (informal) {
      issues.push(`Lỗi Văn phong suồng sã (Academic Style): phát hiện "${[...new Set(informal)].join(', ')}" → Đổi sang từ học thuật (children, eliminate, factors, certainly, for example A or B) và bỏ dấu "!".`);
    }
    // 3. Overgeneralization (especially Task 2)
    if (isT2) {
      const overgen = text.match(/\b(everyone|everybody|nobody|always|never|all people)\b/gi);
      if (overgen) {
        issues.push(`Lỗi Vơ đũa cả nắm (Overgeneralization): phát hiện "${[...new Set(overgen)].join(', ')}" → Dùng Hedging: "many people, tend to, often, may/might".`);
      }
      const personal = text.match(/\b(you|your|our)\b/gi);
      if (personal) {
        issues.push(`Chú ý đại từ "you / our": Trong Task 2 nên đổi sang chủ ngữ khách quan ("people, families, residents, governments").`);
      }
    }
    // 4. Static Chart change-verb trap
    if (lesson.id === 'wt1-static') {
      const changeVerbs = text.match(/\b(rose|risen|rise|fell|fallen|fall|increased|increase|decreased|decrease|declined|decline|dropped|drop|trend|peaked|peak|fluctuated|fluctuate)\b/gi);
      if (changeVerbs) {
        issues.push(`BẪY CHẾT NGƯỜI STATIC CHARTS: Phát hiện từ chỉ xu hướng thời gian "${[...new Set(changeVerbs)].join(', ')}"! Biểu đồ tĩnh CHỈ dùng so sánh tĩnh (accounted for, higher than, twice as high as).`);
      }
    }
    // 5. Intransitive passive trap (Maps / Dynamic / Passive)
    const badPassive = text.match(/\b(was|were|is|are|been)\s+(remained|happened|occurred|appeared)\b/gi);
    if (badPassive) {
      issues.push(`Lỗi Bị động Nội động từ: phát hiện "${badPassive.join(', ')}" → Các động từ remain/happen/occur TUYỆT ĐỐI KHÔNG chia bị động!`);
    }
    // 6. Although ... but trap
    if (/\balthough\b[^.!?]*\bbut\b/i.test(text) || /\beven though\b[^.!?]*\bbut\b/i.test(text)) {
      issues.push(`Lỗi thừa "but" sau "Although / Even though": Hãy xóa ngay chữ "but" trong câu nhượng bộ!`);
    }
    // 7. Comma + that trap
    if (/,\s*that\b/i.test(text)) {
      issues.push(`Lỗi Mệnh đề quan hệ: Phát hiện ", that" → TUYỆT ĐỐI CẤM dùng "that" sau dấu phẩy, hãy đổi sang ", which"!`);
    }
    // 8. Word count hint
    if (isT1 && words > 0 && words < 150) {
      issues.push(`Độ dài hiện tại: ${words}/150 từ (bài Task 1 hoàn chỉnh cần tối thiểu 150 từ; nếu đang luyện viết 1 đoạn Intro/Overview/Body thì ổn!).`);
    } else if (isT2 && words > 0 && words < 250) {
      issues.push(`Độ dài hiện tại: ${words}/250 từ (bài Task 2 hoàn chỉnh cần tối thiểu 250 từ; nếu đang luyện 1 đoạn P-E-E thì ổn!).`);
    }

    return { words, issues };
  }

  function stopExamTimer() {
    if (ui.examTimerId) {
      clearInterval(ui.examTimerId);
      ui.examTimerId = null;
    }
  }

  function startExamTimer(seconds, label) {
    stopExamTimer();
    ui.examTimerSec = seconds;
    ui.examTimerLabel = label;
    render();
    ui.examTimerId = setInterval(() => {
      ui.examTimerSec -= 1;
      const el = document.getElementById('examTimerVal');
      if (el) el.textContent = `${ui.examTimerLabel}: ${formatSec(Math.max(0, ui.examTimerSec))}`;
      if (ui.examTimerSec <= 0) {
        stopExamTimer();
        showToast(`Hết giờ (${label})!`);
        render();
      }
    }, 1000);
  }

  function renderRubricReport(res) {
    if (!res) return '';
    const comp = (RUBRIC && store.lastWritingBands && store.lastWritingBands.wt1 && store.lastWritingBands.wt2)
      ? RUBRIC.computeWritingComposite(store.lastWritingBands.wt1, store.lastWritingBands.wt2)
      : null;

    return `
      <section class="rubric-report" aria-label="Bảng điểm chuẩn IELTS Band Descriptors">
        <div class="rubric-score-hero">
          <div>
            <span class="goal-kicker" style="color:rgba(255,255,255,0.86);">CHẤM BÀI CHUẨN HỘI ĐỒNG THI IELTS (2023–2025)</span>
            <h4 class="rubric-hero-title">Điểm bài này: Band ${res.overallBand.toFixed(1)}</h4>
            <p class="rubric-hero-sub">${res.wcInfo.effectiveWords} từ thực${res.wcInfo.copiedWords ? ` (đã trừ ${res.wcInfo.copiedWords} từ chép đề)` : ''} • ${res.paragraphsCount} đoạn • ${res.complexCount}/${res.sentencesCount} câu phức • B2/C1+AWL: ${res.academicPct}%${res.ltUsed ? ` • LT: ${res.ltCount} lỗi` : ' • Offline'}</p>
            ${comp ? `<p class="rubric-comp-pill">Tổng Writing chuẩn (1×T1 + 2×T2)/3: <strong>Band ${comp.toFixed(1)}</strong> (T1: ${store.lastWritingBands.wt1.toFixed(1)} • T2: ${store.lastWritingBands.wt2.toFixed(1)})</p>` : ''}
          </div>
          <div class="rubric-band-circle">${res.overallBand.toFixed(1)}</div>
        </div>

        ${res.hardCaps.length ? `
          <div class="rubric-cap-box" role="alert">
            <div class="rubric-cap-title">⚠ CẢNH BÁO TRẦN ĐIỂM (HARD CAP GATE)</div>
            ${res.hardCaps.map((c) => `
              <div class="rubric-cap-row">
                <span class="rubric-cap-badge">${escHtml(c.code)}</span>
                <span>${escHtml(c.reason)}</span>
              </div>
            `).join('')}
          </div>
        ` : `<div class="linter-ok" style="margin:8px 0;">✓ Vượt qua Cổng Trần Điểm (Hard Cap Gate) — Không bị khóa trần Band 4 hay Band 5!</div>`}

        <div class="rubric-crit-grid">
          ${res.criteria.map((cr) => `
            <article class="rubric-crit-card ${cr.capped ? 'is-capped' : ''}">
              <div class="rubric-crit-head">
                <div>
                  <span class="rubric-crit-code">${escHtml(cr.code)}</span>
                  <strong class="rubric-crit-name">${escHtml(cr.name)}</strong>
                </div>
                <span class="rubric-crit-band">Band ${cr.band}${cr.capped ? ' (Cap)' : ''}</span>
              </div>
              <p class="rubric-ev"><strong>Bằng chứng trong bài:</strong> “${escHtml(cr.evidence)}”</p>
              <p class="rubric-act"><strong>+0.5 Band:</strong> ${escHtml(cr.nextAction)}</p>
            </article>
          `).join('')}
        </div>

        ${res.diffView && res.diffView.hasChanges ? `
          <div class="rubric-diff-card">
            <div class="template-head" style="margin-bottom:8px;">
              <div>
                <span class="goal-kicker">SO SÁNH DIFF (GIỮ NGUYÊN Ý NGƯỜI VIẾT)</span>
                <h4 class="card-title" style="margin:2px 0 0;">Bài gốc bôi lỗi vs Bản đã sửa</h4>
              </div>
              <button type="button" class="copy-btn active" id="applyRubricFixBtn">Áp dụng bản sửa</button>
            </div>
            <div class="rubric-diff-grid">
              <div class="rubric-diff-col">
                <span class="rubric-diff-label err">Bài gốc (bôi đỏ chỗ sai)</span>
                <div class="rubric-diff-text">${res.diffView.origHtml}</div>
              </div>
              <div class="rubric-diff-col">
                <span class="rubric-diff-label ok">Bản đã sửa (bôi xanh chỗ nâng)</span>
                <div class="rubric-diff-text">${res.diffView.corrHtml}</div>
              </div>
            </div>
          </div>
        ` : ''}

        ${res.detectedMistakes.length ? `
          <div class="rubric-logged-bar">
            <strong>Đã tự động ghi ${res.detectedMistakes.length} lỗi vào Sổ Lỗi (Dexie):</strong>
            <div class="connector-wrap" style="margin-top:6px;">
              ${res.detectedMistakes.slice(0, 5).map((m) => `
                <button type="button" class="live-chip-btn" data-open-lesson="${escHtml(m.lessonId)}">${escHtml(m.category)} → Vá ngay</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderPracticeSection(lesson) {
    const isWriting = lesson.category === 'wt1' || lesson.category === 'wt2' || Boolean(lesson.isCustom);
    const isSpeaking = lesson.category === 'speaking';
    const traps = SPOT_TRAPS[lesson.id] || [];
    let html = '';

    // 1. WRITING PRACTICE + MISTAKE CHECKER (WITH MINI PROMPT & 1-TAP TEST)
    if (isWriting) {
      const draft = store.drafts[lesson.id] || '';
      const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
      const targetWc = lesson.category === 'wt1' ? 150 : 250;
      const wp = WRITING_PROMPTS[lesson.id];
      html += `
        <div class="card">
          <h3 class="card-title">Viết thử &amp; Tự soi lỗi mất điểm</h3>
          ${wp ? `
            <div class="mini-prompt-box">
              <span class="mini-prompt-label">ĐỀ LUYỆN TẬP NHANH</span>
              <p class="mini-prompt-text">${escHtml(wp.prompt)}</p>
            </div>
          ` : ''}
          <p class="section-meta" style="margin:0 0 8px;">Tự động bắt lỗi viết tắt, từ suồng sã, vơ đũa cả nắm (everyone/always), lỗi bị động, ", that" và bẫy Static/Although.</p>
          <textarea id="practiceDraftInput" class="scanner-textarea" placeholder="Viết thử 1–2 câu của bạn tại đây (tự động lưu nháp)...">${escHtml(draft)}</textarea>
          <div class="linter-stats">
            <span id="draftWordCount"><strong>${wc}</strong> từ (mục tiêu cả bài: ${targetWc}+ từ)</span>
          </div>
          <div class="scanner-actions" style="margin:8px 0 0;">
            <button type="button" class="pill-btn primary" id="runRubricBtn" ${ui.rubricLoading ? 'disabled' : ''}>${ui.rubricLoading ? 'Đang chấm 4 tiêu chí...' : 'Chấm bài Chuẩn IELTS (4 Tiêu chí)'}</button>
            <button type="button" class="pill-btn" id="runLinterBtn">Soi lỗi nhanh</button>
            <button type="button" class="pill-btn" id="runLtBtn" ${ui.ltLoading ? 'disabled' : ''}>${ui.ltLoading ? 'Đang chấm...' : 'LanguageTool'}</button>
            ${wp ? `<button type="button" class="pill-btn" id="loadBuggySampleBtn">Thử câu có lỗi</button>` : ''}
            ${draft ? `<button type="button" class="pill-btn" id="clearDraftBtn">Xóa nháp</button>` : ''}
          </div>
          ${ui.rubricResult && ui.rubricResult.lessonId === lesson.id ? renderRubricReport(ui.rubricResult) : ''}
          ${ui.linterResults ? `
            <div class="linter-report">
              ${ui.linterResults.issues.length
                ? ui.linterResults.issues.map((m) => `<div class="linter-issue">${escHtml(m)}</div>`).join('')
                : `<div class="linter-ok">Tuyệt vời! Bộ soi lỗi nhanh không phát hiện lỗi văn phong hay bẫy IELTS nào (${ui.linterResults.words} từ).</div>`
              }
            </div>
          ` : ''}
          ${ui.ltResult ? `
            <div class="lt-report">
              <div class="lt-report-head">
                <strong>Kết quả LanguageTool (en-GB)</strong>
                <span class="section-meta">${ui.ltResult.ok ? `${ui.ltResult.matches.length} gợi ý` : 'Offline / Lỗi mạng'}</span>
              </div>
              ${!ui.ltResult.ok ? `<div class="linter-issue">${escHtml(ui.ltResult.error)}</div>` : (
                ui.ltResult.matches.length === 0
                  ? `<div class="linter-ok">Chuẩn ngữ pháp! LanguageTool không phát hiện lỗi ngữ pháp hay chính tả nào.</div>`
                  : ui.ltResult.matches.map((m, idx) => `
                    <div class="lt-match-card">
                      <div class="lt-match-top">
                        <span class="lt-cat-pill">${escHtml(m.category)}</span>
                      </div>
                      <p class="lt-context">${escHtml(m.contextBefore)}<mark class="lt-bad">${escHtml(m.contextTarget || m.bad)}</mark>${escHtml(m.contextAfter)}</p>
                      <p class="lt-msg">${escHtml(m.message)}</p>
                      ${m.replacements.length ? `
                        <div class="lt-fixes">
                          <span class="section-meta">Sửa nhanh:</span>
                          ${m.replacements.map((rep) => `<button type="button" class="lt-fix-chip" data-lt-idx="${idx}" data-lt-rep="${escHtml(rep)}">${escHtml(rep)}</button>`).join('')}
                        </div>
                      ` : ''}
                    </div>
                  `).join('')
              )}
            </div>
          ` : ''}
        </div>
      `;
    }

    // 2. SPEAKING VOICE LAB (PART 1 -> PART 2 -> PART 3 + FC·LR·GRA·P)
    if (isSpeaking) {
      const partKey = ui.speakLabPart || (lesson.id === 'speak-part2' ? 'part2' : lesson.id === 'speak-part3' ? 'part3' : 'part1');
      const sp = SPEAKING_PROMPTS[`speak-${partKey}`] || SPEAKING_PROMPTS[lesson.id];
      const pronCount = (ui.speakPronChecks.endings ? 1 : 0) + (ui.speakPronChecks.stress ? 1 : 0) + (ui.speakPronChecks.chunking ? 1 : 0);
      const pronSelfBand = pronCount === 3 ? '7.0' : pronCount === 2 ? '6.5' : pronCount === 1 ? '6.0' : '5.0';
      const sa = ui.speakAnalysis;

      html += `
        <div class="card">
          <span class="goal-kicker">SPEAKING VOICE LAB • MÔ PHỎNG PHÒNG THI THẬT</span>
          <h3 class="card-title" style="margin:3px 0 8px;">${escHtml(sp ? sp.title : 'Phòng Tập Nói Chuẩn Giờ Thi')}</h3>
          <div class="segmented" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px;" role="tablist" aria-label="Chọn chặng thi Speaking">
            <button type="button" class="seg-btn ${partKey === 'part1' ? 'active' : ''}" data-speak-part="part1">Part 1 (30s)</button>
            <button type="button" class="seg-btn ${partKey === 'part2' ? 'active' : ''}" data-speak-part="part2">Part 2 (1m+2m)</button>
            <button type="button" class="seg-btn ${partKey === 'part3' ? 'active' : ''}" data-speak-part="part3">Part 3 (45s)</button>
          </div>

          ${sp && sp.cueCard ? `<div class="cue-card-box">${escHtml(sp.cueCard)}</div>` : ''}
          ${sp && sp.prompts ? `
            <ul class="bullet-list" style="margin-bottom:12px;">
              ${sp.prompts.map((p) => `<li>${escHtml(p)}</li>`).join('')}
            </ul>
          ` : ''}
          ${partKey === 'part2' ? `
            <p class="section-meta" style="margin:0 0 6px;">Ghi nhanh 2–4 từ khóa cho 4 chặng Narrative Arc (trong 1 phút chuẩn bị):</p>
            <div class="stage-pad-grid">
              <input type="text" id="stagePad1" name="stagePad1" class="stage-pad-input" placeholder="1. Set the scene (Ai? Khi nào? Ở đâu?)">
              <input type="text" id="stagePad2" name="stagePad2" class="stage-pad-input" placeholder="2. The story (1 khoảnh khắc cụ thể)">
              <input type="text" id="stagePad3" name="stagePad3" class="stage-pad-input" placeholder="3. The feeling (Cảm xúc + phẩm chất)">
              <input type="text" id="stagePad4" name="stagePad4" class="stage-pad-input" placeholder="4. Why it matters (Ảnh hưởng / bài học)">
            </div>
          ` : ''}
          <div class="timer-display" id="examTimerVal">${ui.examTimerSec > 0 ? `${ui.examTimerLabel}: ${formatSec(ui.examTimerSec)}` : (partKey === 'part2' ? '01:00 / 02:00' : formatSec(sp ? sp.speakSec : 30))}</div>
          <div class="mp3-controls" style="justify-content:center;">
            ${partKey === 'part2' ? `<button type="button" class="pill-btn" data-start-timer="60" data-timer-label="Chuẩn bị 1 phút">Đếm 1 phút chuẩn bị</button>` : ''}
            <button type="button" class="pill-btn primary" data-start-timer="${sp ? sp.speakSec : 30}" data-timer-label="Đang nói (${partKey.toUpperCase()})">Bắt đầu đếm giờ nói</button>
            ${ui.examTimerId ? `<button type="button" class="pill-btn" id="stopTimerBtn">Dừng giờ</button>` : ''}
          </div>
        </div>

        <div class="studio-card">
          <div class="template-head" style="margin-bottom:6px;">
            <div>
              <span class="goal-kicker">MEDIARECORDER + WAVESURFER + LIVE TRANSCRIPT</span>
              <h3 class="card-title" style="margin:2px 0 0;">Ghi âm &amp; Phân tích 4 tiêu chí (FC · LR · GRA · P)</h3>
            </div>
            <span class="goal-meta-pill">${ui.speechRecSupported ? 'Speech-to-Text ✓' : 'Nhập tay'}</span>
          </div>
          <div class="recorder-status">
            <span class="rec-dot ${ui.isRecording ? 'recording' : ''}"></span>
            <span id="recStatusText">${ui.isRecording ? `Đang ghi âm &amp; nhận diện lời nói... ${formatSec(ui.recSeconds)}` : (ui.recUrl ? `Đã ghi âm (${formatSec(ui.speakDurationSec)}) — nghe lại sóng âm &amp; tự kiểm phát âm!` : 'Bấm Bắt đầu ghi âm để tự động ghi giọng + tạo transcript thời gian thực.')}</span>
          </div>
          <div class="mp3-controls">
            ${!ui.isRecording
              ? `<button type="button" class="pill-btn primary" id="startRecBtn">Bắt đầu ghi âm + Transcript</button>`
              : `<button type="button" class="pill-btn danger" id="stopRecBtn">Dừng &amp; Phân tích</button>`
            }
            <button type="button" class="pill-btn" id="analyzeSpeakBtn">Phân tích Transcript</button>
          </div>
          ${ui.recUrl ? `<div id="speakWaveBox" class="wave-box"></div><audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}

          <label for="speakTranscriptInput" class="vocab-row-label" style="display:block;margin-top:10px;">Transcript bài nói (tự động ghi nhận hoặc chỉnh/dán thêm)</label>
          <textarea id="speakTranscriptInput" class="scanner-textarea" style="min-height:84px;margin-top:4px;" placeholder="Lời bạn nói sẽ hiện tự động ở đây (hoặc gõ/dán đoạn trả lời để đo WPM, từ ngập ngừng &amp; % từ vựng B2/C1)...">${escHtml(ui.speakTranscript + (ui.speakInterim ? ' ' + ui.speakInterim : ''))}</textarea>

          ${sa ? `
            <div class="speak-metrics-strip">
              <div class="speak-metric"><strong>${sa.wpm}</strong><span>WPM (${escHtml(sa.wpmStatus.split(' ')[0])})</span></div>
              <div class="speak-metric"><strong>${sa.fillersCount + sa.repeatsCount}</strong><span>Ngập ngừng / lặp</span></div>
              <div class="speak-metric"><strong>${sa.b2c1Pct}%</strong><span>Từ vựng B2/C1</span></div>
              <div class="speak-metric"><strong>${sa.complexCount}</strong><span>Câu phức</span></div>
            </div>

            <div class="rubric-crit-grid" style="margin-top:10px;">
              <div class="rubric-crit-card">
                <div class="rubric-crit-head"><strong class="rubric-crit-name">FC • Độ trôi chảy</strong><span class="rubric-crit-band">Band ${sa.scores.fc}</span></div>
                <p class="rubric-act">${escHtml(sa.notes.fc)}</p>
              </div>
              <div class="rubric-crit-card">
                <div class="rubric-crit-head"><strong class="rubric-crit-name">LR • Từ vựng (${sa.b2c1Pct}% B2/C1)</strong><span class="rubric-crit-band">Band ${sa.scores.lr}</span></div>
                <p class="rubric-act">${escHtml(sa.notes.lr)}</p>
                ${sa.b2c1List.length ? `<div class="connector-wrap" style="margin-top:6px;">${sa.b2c1List.map((w) => `<span class="connector-tag">${escHtml(w.word)} (${escHtml(w.tag)})</span>`).join('')}</div>` : ''}
              </div>
              <div class="rubric-crit-card">
                <div class="rubric-crit-head"><strong class="rubric-crit-name">GRA • Ngữ pháp</strong><span class="rubric-crit-band">Band ${sa.scores.gra}</span></div>
                <p class="rubric-act">${escHtml(sa.notes.gra)}</p>
              </div>
              <div class="rubric-crit-card pron-card">
                <div class="rubric-crit-head"><strong class="rubric-crit-name">P • Phát âm (Chỉ chấm qua Audio)</strong><span class="rubric-crit-band">Tự chấm: ${pronSelfBand}</span></div>
                <p class="rubric-ev" style="margin-bottom:6px;">${escHtml(sa.notes.p)}</p>
                <div class="pron-check-list">
                  <label class="pron-check-item"><input type="checkbox" data-pron-chk="endings" ${ui.speakPronChecks.endings ? 'checked' : ''}><span>Đã bật rõ âm cuối <strong>-s / -ed / -t / -k</strong></span></label>
                  <label class="pron-check-item"><input type="checkbox" data-pron-chk="stress" ${ui.speakPronChecks.stress ? 'checked' : ''}><span>Nhấn đúng <strong>trọng âm từ</strong> (không đọc đều ngang)</span></label>
                  <label class="pron-check-item"><input type="checkbox" data-pron-chk="chunking" ${ui.speakPronChecks.chunking ? 'checked' : ''}><span>Ngắt nhịp theo <strong>cụm ý (chunking)</strong> tự nhiên</span></label>
                </div>
              </div>
            </div>
          ` : `
            <div class="pron-rule-note">
              <strong>Nguyên tắc Hội đồng thi về Pronunciation (P):</strong> Hệ thống KHÔNG bao giờ chấm phát âm qua chữ transcript. Sau khi ghi âm, hãy nghe lại sóng âm và tự tích 3 lỗi phát âm người Việt!
            </div>
          `}
        </div>
      `;
    }

    // 2B. MICRO-TEST 10-MINUTE COMPUTER SIMULATOR + DICTATION STUDIO (READING & LISTENING)
    if (lesson.category === 'reading' || lesson.category === 'listening') {
      const isList = lesson.category === 'listening';
      html += `
        <div class="card micro-test-banner">
          <span class="goal-kicker">PHÒNG THI THỬ CHUẨN MÁY TÍNH • HẬU KIỂM FORENSICS</span>
          <h3 class="card-title" style="margin:3px 0 6px;">Micro-Test 10 phút (${isList ? 'Listening Part 1–4' : 'Reading Academic'})</h3>
          <p class="section-meta" style="margin:0 0 10px;">Chia đôi màn hình / trượt nhanh Đọc ↔ Câu hỏi, bôi vàng Highlight trực tiếp, nộp bài tự cuộn &amp; tô sáng đúng câu dẫn chứng + ghi lỗi vào Dexie.</p>
          <button type="button" class="pill-btn primary" data-start-mt="${lesson.category}" style="width:100%;justify-content:center;">
            Bắt đầu Micro-Test 10 phút →
          </button>
        </div>
      `;
      if (isList) {
        html += renderDictationStudio();
        html += renderWaveMp3Studio();
      }
    }

    // 3. 30-SECOND INTERACTIVE SPOT-THE-TRAP DRILLS
    if (traps.length) {
      html += `
        <div class="section-header" style="margin-top:4px;">
          <h3 class="section-title" style="font-size:0.96rem;">Bắt Bẫy 30 Giây (Chọn đáp án ngay)</h3>
          <span class="section-meta">${traps.length} tình huống</span>
        </div>
        ${traps.map((t, idx) => {
          const pickKey = `${lesson.id}_${idx}`;
          const picked = ui.trapPicks[pickKey];
          const isCorrect = picked && picked === t.correct;
          return `
            <div class="trap-drill-card">
              <div class="trap-drill-head">Tình huống ${idx + 1}</div>
              ${t.passage ? `<div class="trap-passage"><strong>Ngữ cảnh:</strong> ${formatInlineTerms(t.passage)}</div>` : ''}
              <p class="trap-drill-q"><strong>Câu hỏi:</strong> ${formatInlineTerms(t.question || t.q)}</p>
              ${Array.isArray(t.options) ? `
                <div class="trap-choices">
                  ${t.options.map((opt) => {
                    let cls = 'trap-choice-btn';
                    if (picked) {
                      if (opt === t.correct) cls += ' correct';
                      else if (opt === picked) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" data-trap-pick="${escHtml(pickKey)}" data-trap-val="${escHtml(opt)}">${escHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${picked ? `
                  <div class="trap-drill-ans ${isCorrect ? 'is-ok' : 'is-err'}">
                    <strong>${isCorrect ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án là ${escHtml(t.correct)}:`}</strong> ${formatInlineTerms(t.ans)}
                  </div>
                ` : ''}
              ` : `
                <button type="button" class="copy-btn" data-toggle-trap="${idx}">Xem phân tích bẫy &amp; đáp án</button>
                <div class="trap-drill-ans hidden" id="trapAns_${idx}">${escHtml(t.ans)}</div>
              `}
            </div>
          `;
        }).join('')}
      `;
    }

    // 4. PARAPHRASE MATRIX + 7-PORTAL FREE PRACTICE HUB (READING & LISTENING)
    if (lesson.category === 'reading' || lesson.category === 'listening') {
      const skillName = lesson.category === 'reading' ? 'Reading' : 'Listening';
      const subset = PARAPHRASE_MATRIX.filter((p) => p.skill === skillName).slice(0, 8);
      html += `
        <div class="card">
          <div class="template-head">
            <h3 class="card-title" style="margin:0;">Ma trận Paraphrase ${skillName} hay thi nhất</h3>
            <button type="button" class="copy-btn" id="openParaphraseHubBtn">Xem đủ ${PARAPHRASE_MATRIX.length} cặp</button>
          </div>
          <div class="colloc-list" style="margin-top:8px;">
            ${subset.map((p) => `
              <div class="para-row">
                <span class="section-meta">${escHtml(p.type)}</span>
                <div class="para-pair">
                  <span class="para-q">${escHtml(p.q)}</span>
                  <span class="upgrade-arrow" aria-hidden="true">↔</span>
                  <span class="para-text">${escHtml(p.text)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        ${renderOfficialPracticeHub(lesson.category)}
      `;
    }

    // Fallback for grammar/writing lessons without specific trap items
    if (!html) {
      html = `<div class="empty-state"><h3>Sẵn sàng thực hành</h3><p>Hãy dùng tab <strong>3. Từ vựng &amp; Colloc</strong> bật <strong>Drill Mode</strong> để tự kiểm tra phản xạ cho bài này.</p></div>`;
    }
    return html;
  }

  // --- VOCAB SECTION RENDERER (Used in Lesson Tab 3 & Vocab Hub) ---
  function isTermSaved(term) {
    const k = String(term || '').toLowerCase();
    return store.savedVocab.some((v) => v.base.toLowerCase() === k);
  }

  function renderDrillBar(isParaphrase) {
    const lblVi = isParaphrase ? 'Che Bài đọc' : 'Che Việt';
    const lblEn = isParaphrase ? 'Che Câu hỏi' : 'Che Anh';
    return `
      <div class="drill-bar">
        <span class="drill-label">${isParaphrase ? 'Tự kiểm tra Paraphrase' : 'Chế độ tự ôn (Drill Mode)'}</span>
        <div class="drill-pills">
          <button type="button" class="drill-pill ${ui.drillMode === 'off' ? 'active' : ''}" data-drill="off">Hiện hết</button>
          <button type="button" class="drill-pill ${ui.drillMode === 'hide-vi' ? 'active' : ''}" data-drill="hide-vi">${lblVi}</button>
          <button type="button" class="drill-pill ${ui.drillMode === 'hide-en' ? 'active' : ''}" data-drill="hide-en">${lblEn}</button>
        </div>
      </div>
    `;
  }

  function renderUpgradeCard(u) {
    const saved = isTermSaved(u.upgraded);
    const hideEn = ui.drillMode === 'hide-en';
    const hideVi = ui.drillMode === 'hide-vi';
    return `
      <div class="upgrade-card">
        <div class="upgrade-top">
          <div class="upgrade-pair">
            <span class="upgrade-basic">${escHtml(u.basic)}</span>
            <span class="upgrade-arrow" aria-hidden="true">→</span>
            <span class="upgrade-pro ${hideEn ? 'drill-mask' : ''}" ${hideEn ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(u.upgraded)}</span>
          </div>
          <div class="mini-actions">
            <button type="button" class="mini-btn" data-quick-speak="${escHtml(u.upgraded)}" aria-label="Nghe phát âm ${escHtml(u.upgraded)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button type="button" class="mini-btn ${saved ? 'saved' : ''}" data-quick-save="${escHtml(u.upgraded)}" data-quick-vi="${escHtml(u.vi)}" data-quick-simple="${escHtml(u.basic)}" data-quick-ex="${escHtml(u.ex)}" aria-label="${saved ? 'Đã lưu' : 'Lưu vào sổ tay'} ${escHtml(u.upgraded)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
            </button>
          </div>
        </div>
        <p class="upgrade-vi"><span class="${hideVi ? 'drill-mask' : ''}" ${hideVi ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(u.vi)}</span></p>
        <p class="upgrade-ex">${escHtml(u.ex)}</p>
      </div>
    `;
  }

  function renderCollocRow(item) {
    const saved = isTermSaved(item.en);
    const hideEn = ui.drillMode === 'hide-en';
    const hideVi = ui.drillMode === 'hide-vi';
    return `
      <div class="colloc-row unified">
        <div class="upgrade-top">
          <p class="colloc-row-en"><span class="${hideEn ? 'drill-mask' : ''}" ${hideEn ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(item.en)}</span></p>
          <div class="mini-actions">
            <button type="button" class="mini-btn" data-quick-speak="${escHtml(item.en)}" aria-label="Nghe ${escHtml(item.en)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button type="button" class="mini-btn ${saved ? 'saved' : ''}" data-quick-save="${escHtml(item.en)}" data-quick-vi="${escHtml(item.vi)}" data-quick-simple="Collocation Band 6.0+" data-quick-ex="${escHtml(item.ex)}" aria-label="${saved ? 'Đã lưu' : 'Lưu vào sổ tay'} ${escHtml(item.en)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
            </button>
          </div>
        </div>
        <p class="colloc-row-vi"><span class="${hideVi ? 'drill-mask' : ''}" ${hideVi ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(item.vi)}</span></p>
        <p class="colloc-row-ex">${escHtml(item.ex)}</p>
      </div>
    `;
  }

  function renderLessonVocabSection(lessonId) {
    const pack = LESSON_VOCAB[lessonId];
    if (!pack) {
      return `<div class="empty-state"><h3>Đang cập nhật từ vựng cho bài này</h3><p>Bạn có thể tra cứu toàn bộ từ vựng trong tab Từ vựng ở thanh dưới đáy.</p></div>`;
    }
    let html = renderDrillBar();

    if (pack.upgrades && pack.upgrades.length) {
      html += `
        <div class="section-header" style="margin-top:4px;">
          <h3 class="section-title" style="font-size:0.96rem;">Nâng cấp Từ vựng (Band 4.5 → 6.0+)</h3>
          <span class="section-meta">${pack.upgrades.length} cặp</span>
        </div>
        <div class="upgrade-list" style="margin-bottom:16px;">
          ${pack.upgrades.map(renderUpgradeCard).join('')}
        </div>
      `;
    }

    if (pack.collocations && pack.collocations.length) {
      pack.collocations.forEach((grp) => {
        html += `
          <div class="card">
            <h3 class="card-title">${escHtml(grp.group)}</h3>
            <div class="colloc-list">
              ${grp.items.map(renderCollocRow).join('')}
            </div>
          </div>
        `;
      });
    }

    return html;
  }

  // --- VIEW: DEDICATED VOCABULARY & COLLOCATIONS HUB ---
  function renderVocabHubView() {
    const q = normalizeText(ui.vocabHubQuery);
    let blocksHtml = '';
    let totalItems = 0;

    if (ui.vocabHubCat === 'paraphrase') {
      const filteredPara = PARAPHRASE_MATRIX.filter((p) => {
        if (!q) return true;
        return normalizeText(`${p.type} ${p.q} ${p.text} ${p.vi || ''} ${p.skill}`).includes(q);
      });
      totalItems = filteredPara.length;
      const hideEn = ui.drillMode === 'hide-en';
      const hideVi = ui.drillMode === 'hide-vi';
      blocksHtml = filteredPara.length ? `
        <div class="card">
          <h3 class="card-title">Ma trận Paraphrase Thực chiến (Reading &amp; Listening)</h3>
          <p class="section-meta" style="margin:0 0 10px;">Vế trái là <strong>từ trên Câu hỏi</strong> ↔ vế phải là <strong>từ trong Bài đọc / Audio</strong>. Chạm ô bị che để lật đáp án.</p>
          <div class="colloc-list">
            ${filteredPara.map((p) => `
              <div class="para-row">
                <span class="section-meta">${escHtml(p.skill)} • ${escHtml(p.type)}</span>
                <div class="para-pair">
                  <span class="para-q ${hideEn ? 'drill-mask' : ''}" ${hideEn ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(p.q)}</span>
                  <span class="upgrade-arrow" aria-hidden="true">↔</span>
                  <span class="para-text ${hideVi ? 'drill-mask' : ''}" ${hideVi ? 'data-reveal="1" tabindex="0"' : ''}>${escHtml(p.text)}</span>
                </div>
                ${p.vi ? `<p class="para-vi">${escHtml(p.vi)}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';
    } else {
      const matchingLessons = LESSONS.filter((l) => {
        if (ui.vocabHubCat !== 'all' && l.category !== ui.vocabHubCat) return false;
        return Boolean(LESSON_VOCAB[l.id]);
      });

      matchingLessons.forEach((lesson) => {
        const pack = LESSON_VOCAB[lesson.id];
        const cat = getCategory(lesson.category);
        const upgs = (pack.upgrades || []).filter((u) => {
          if (!q) return true;
          return normalizeText(`${u.basic} ${u.upgraded} ${u.vi} ${lesson.title}`).includes(q);
        });
        const cols = [];
        (pack.collocations || []).forEach((g) => {
          g.items.forEach((it) => {
            if (!q || normalizeText(`${it.en} ${it.vi} ${g.group} ${lesson.title}`).includes(q)) {
              cols.push(it);
            }
          });
        });

        if (!upgs.length && !cols.length) return;
        totalItems += upgs.length + cols.length;

        blocksHtml += `
          <div class="card" style="margin-bottom:14px;">
            <div class="template-head" style="margin-bottom:10px;">
              <div>
                <span class="lesson-pill" style="color:${cat.color};background:${cat.bg};margin-bottom:4px;">${escHtml(lesson.badge)}</span>
                <h3 class="card-title" style="margin:0;">${escHtml(lesson.title)}</h3>
              </div>
              <button type="button" class="copy-btn" data-open-lesson="${lesson.id}">Mở bài</button>
            </div>
            ${upgs.length ? `<div class="upgrade-list" style="margin-bottom:${cols.length ? '10px' : '0'};">${upgs.map(renderUpgradeCard).join('')}</div>` : ''}
            ${cols.length ? `<div class="colloc-list">${cols.map(renderCollocRow).join('')}</div>` : ''}
          </div>
        `;
      });
    }

    appMain.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Kho Từ vựng &amp; Paraphrase</h2>
        <span class="section-meta">${totalItems} mục ăn điểm</span>
      </div>

      <div class="search-wrap" style="margin-top:0;margin-bottom:10px;">
        <label for="vocabHubSearch" class="sr-only">Tìm từ vựng hoặc collocation</label>
        <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input id="vocabHubSearch" class="search-input" type="search" autocomplete="off" value="${escHtml(ui.vocabHubQuery)}" placeholder="Tìm bất kỳ từ nào (VD: ubiquitous, surge...)">
      </div>

      ${ui.vocabHubQuery.trim() ? `
        <div class="live-lookup-bar">
          <button type="button" class="pill-btn primary" id="runLiveDictBtn" style="width:100%;justify-content:center;" ${ui.vocabLiveLoading ? 'disabled' : ''}>
            ${ui.vocabLiveLoading ? `Đang tra "${escHtml(ui.vocabHubQuery.trim())}"...` : `Tra sâu + Collocation Online: "${escHtml(ui.vocabHubQuery.trim())}"`}
          </button>
        </div>
      ` : ''}

      ${ui.vocabLiveError ? `<div class="linter-issue" style="margin-bottom:12px;">${escHtml(ui.vocabLiveError)}</div>` : ''}

      ${ui.vocabLiveResult ? (() => {
        const lr = ui.vocabLiveResult;
        const saved = isTermSaved(lr.word);
        return `
          <section class="card live-dict-card" aria-label="Kết quả tra từ điển trực tuyến">
            <div class="live-dict-head">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <strong class="live-dict-word">${escHtml(lr.word)}</strong>
                  ${lr.partOfSpeech ? `<span class="goal-meta-pill">${escHtml(lr.partOfSpeech)}</span>` : ''}
                  ${lr.isAWL ? `<span class="awl-pill">AWL</span>` : ''}
                  ${lr.isACL ? `<span class="acl-pill">ACL</span>` : ''}
                  ${lr.cefr ? `<span class="band-pill">${escHtml(lr.cefr)}</span>` : `<span class="band-pill">Live API</span>`}
                </div>
                ${lr.phonetic ? `<p class="vocab-ipa" style="margin:3px 0 0;">${escHtml(lr.phonetic)}</p>` : ''}
              </div>
              <div class="mini-actions">
                <button type="button" class="mini-btn" id="liveCardSpeakBtn" aria-label="Nghe phát âm ${escHtml(lr.word)}">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                </button>
                <button type="button" class="mini-btn ${saved ? 'saved' : ''}" id="saveLiveCardBtn" aria-label="${saved ? 'Đã lưu' : 'Lưu vào sổ tay'}">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                </button>
              </div>
            </div>
            ${lr.vi ? `<p class="live-dict-vi"><strong>Nghĩa Việt:</strong> ${escHtml(lr.vi)}</p>` : ''}
            ${lr.definition ? `<p class="live-dict-def">${escHtml(lr.definition)}</p>` : ''}
            ${lr.example ? `<p class="live-dict-ex">“${escHtml(lr.example)}”</p>` : ''}
            ${lr.collocations && lr.collocations.length ? `
              <div class="live-dict-sec">
                <span class="vocab-row-label">Collocation thực tế (Datamuse)</span>
                <div class="connector-wrap" style="margin-top:4px;">
                  ${lr.collocations.map((c) => `<button type="button" class="live-chip-btn" data-quick-speak="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
                </div>
              </div>
            ` : ''}
            ${lr.synonyms && lr.synonyms.length ? `
              <div class="live-dict-sec">
                <span class="vocab-row-label">Từ đồng nghĩa nâng Band</span>
                <div class="connector-wrap" style="margin-top:4px;">
                  ${lr.synonyms.map((s) => `<button type="button" class="live-chip-btn syn" data-lookup-chip="${escHtml(s)}">${escHtml(s)}</button>`).join('')}
                </div>
              </div>
            ` : ''}
          </section>
        `;
      })() : ''}

      <div class="chip-row" style="margin-bottom:12px;" aria-label="Lọc từ vựng theo kỹ năng">
        <button type="button" class="chip ${ui.vocabHubCat === 'all' ? 'active' : ''}" data-vh-cat="all">Tất cả</button>
        <button type="button" class="chip ${ui.vocabHubCat === 'paraphrase' ? 'active' : ''}" data-vh-cat="paraphrase">Paraphrase R/L</button>
        ${CATEGORIES.map((c) => `
          <button type="button" class="chip ${ui.vocabHubCat === c.id ? 'active' : ''}" data-vh-cat="${c.id}">${escHtml(c.short)}</button>
        `).join('')}
      </div>

      ${renderDrillBar(ui.vocabHubCat === 'paraphrase')}

      ${blocksHtml || (ui.vocabLiveResult ? '' : `
        <div class="empty-state">
          <h3>Chưa có "${escHtml(ui.vocabHubQuery)}" trong kho offline</h3>
          <p>Bấm nút <strong>Tra sâu + Collocation Online</strong> ngay phía trên để lấy IPA, phát âm bản xứ MP3, nghĩa Việt &amp; Collocation thực tế!</p>
        </div>
      `)}
    `;
  }

  // --- VIEW C: VOCAB SCANNER (SMART OXFORD CEFR + LIVE WIKIPEDIA READING) ---
  const SCANNER_PRESET = 'Although conventional classrooms offer immediate interaction, online learning provides greater flexibility and makes quality education more accessible. Nevertheless, students who lack personal discipline may feel overwhelmed or experience social isolation.';

  function renderScannerView() {
    // Lazy-load Oxford 5000 CEFR map once in background when user opens Scanner
    if (LIVE_API && !LIVE_API.getCacheStats().oxfordLoaded) {
      LIVE_API.loadOxfordCEFR().then((map) => {
        if (map && ui.tab === 'scanner' && ui.scannerInput.trim()) {
          const res = scanExternalText(ui.scannerInput);
          ui.scannerResultHtml = res.html;
          ui.scannerFoundCount = res.count;
          render();
        }
      });
    }
    const oxfordReady = LIVE_API && LIVE_API.getCacheStats().oxfordLoaded;
    const topics = (LIVE_API && LIVE_API.ACADEMIC_TOPICS) || [];

    appMain.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Quét từ khó &amp; Đọc học thuật</h2>
        <span class="section-meta">${oxfordReady ? 'Oxford B2/C1 ✓' : 'Lọc nền 4.5–5.0'}</span>
      </div>

      <div class="card live-panel">
        <div class="template-head" style="margin-bottom:8px;">
          <div>
            <span class="goal-kicker">WIKIPEDIA IELTS READING</span>
            <h3 class="card-title" style="margin:2px 0 0;">Đọc đoạn học thuật sống theo chủ đề</h3>
          </div>
          <button type="button" class="copy-btn" id="loadWikiReadingBtn" ${ui.scannerReadingLoading ? 'disabled' : ''}>
            ${ui.scannerReadingLoading ? 'Đang tải...' : 'Tải ngẫu nhiên'}
          </button>
        </div>
        <div class="chip-row" style="padding:2px 0 2px;">
          ${topics.map((tp) => `
            <button type="button" class="chip ${ui.scannerReadingMeta && ui.scannerReadingMeta.slug === tp.slug ? 'active' : ''}" data-wiki-topic="${escHtml(tp.slug)}">${escHtml(tp.vi)}</button>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <label for="scannerInput" class="card-title" style="display:block;">Dán đoạn tiếng Anh bất kỳ vào đây</label>
        <textarea id="scannerInput" class="scanner-textarea" placeholder="Dán đoạn Reading, bài mẫu Writing hoặc chọn 1 chủ đề Wikipedia ở trên để tự động quét từ khó B2/C1...">${escHtml(ui.scannerInput)}</textarea>
        <div class="scanner-actions">
          <button type="button" class="pill-btn primary" id="runScanBtn">Quét từ khó ngay</button>
          <button type="button" class="pill-btn" id="loadSampleScanBtn">Dùng đoạn mẫu</button>
          ${ui.scannerInput ? `<button type="button" class="pill-btn" id="clearScanBtn">Xóa</button>` : ''}
        </div>
      </div>

      ${ui.scannerResultHtml ? `
        <div class="sample-box">
          ${ui.scannerReadingMeta ? `
            <div class="wiki-meta-bar">
              <span><strong>Nguồn:</strong> ${escHtml(ui.scannerReadingMeta.title)} (${escHtml(ui.scannerReadingMeta.vi)})</span>
              <a href="${escHtml(ui.scannerReadingMeta.url)}" target="_blank" rel="noopener noreferrer" class="wiki-src-link">Wikipedia ↗</a>
            </div>
          ` : ''}
          <div class="section-header" style="margin-bottom:6px;">
            <h3 class="card-title" style="margin:0;">Kết quả quét (${ui.scannerFoundCount} từ cần chú ý)</h3>
            <div style="display:flex;gap:6px;">
              <button type="button" class="copy-btn ${ui.linearMode ? 'active' : ''}" id="toggleLinearBtn" aria-pressed="${ui.linearMode}">Tách khung S–V–O</button>
              <button type="button" class="copy-btn" id="speakScannedBtn">Nghe cả đoạn</button>
            </div>
          </div>
          <div class="vocab-hint-bar">
            <span>${ui.linearMode ? 'Chế độ <strong>Linearthinking</strong>: mệnh đề phụ đã được làm mờ (opacity 0.5) để thấy rõ trục S–V–O.' : 'Chạm vào từng từ gạch chân để mở IPA, AWL/ACL, YouGlish, SkELL &amp; lưu vào FSRS.'}</span>
          </div>
          <div class="sample-text">${ui.linearMode ? `<div class="linear-on">${applyLinearthinkingToPlain(ui.scannerInput).replace(/\n/g, '<br>')}</div>` : ui.scannerResultHtml}</div>
        </div>
      ` : `
        <div class="empty-state">
          <h3>Sẵn sàng phân tích văn bản</h3>
          <p>Dán đoạn tiếng Anh hoặc bấm <strong>Tải ngẫu nhiên</strong> phía trên. App sẽ tự khoanh vùng từ B2/C1 vượt mức Band 4.5–5.0.</p>
        </div>
      `}
    `;
  }

  // --- VIEW D: IDEA & COLLOCATION ASSISTANT ---
  function renderIdeasView() {
    const topic = IDEA_TOPICS.find((t) => t.id === ui.activeIdeaTopic) || IDEA_TOPICS[0];

    appMain.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Ý tưởng & Collocations 6.0+</h2>
        <span class="section-meta">${IDEA_TOPICS.length} chủ đề × 6 lăng kính</span>
      </div>

      <div class="chip-row" style="margin-bottom:14px;" aria-label="Chọn chủ đề IELTS">
        ${IDEA_TOPICS.map((t) => `
          <button type="button" class="chip ${t.id === topic.id ? 'active' : ''}" data-idea-topic="${t.id}">${escHtml(t.vi)}</button>
        `).join('')}
      </div>

      <div class="detail-hero" style="margin-bottom:14px;">
        <span class="lesson-pill" style="color:var(--primary);background:var(--primary-soft);">Chủ đề trọng tâm</span>
        <h3 class="detail-title" style="font-size:1.15rem;">${escHtml(topic.title)}</h3>
        <p class="detail-sub">${escHtml(topic.vi)} — Quét 6 lăng kính dưới đây để nảy ý trong 10 giây cho Task 2 & Speaking Part 3.</p>
      </div>

      <div class="lens-grid">
        ${LENS_META.map((lens) => `
          <div class="lens-card">
            <h4 class="lens-label">${escHtml(lens.short)} • ${escHtml(lens.label)}</h4>
            <p class="lens-text">${escHtml(topic.lenses[lens.key])}</p>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <div class="template-head" style="margin-bottom:10px;">
          <h3 class="card-title" style="margin:0;">Bộ Collocations Band 6.0+ (Chạm để nghe)</h3>
          <button type="button" class="copy-btn" id="boostIdeaCollocBtn" data-topic-id="${escHtml(topic.id)}" ${ui.ideaCollocLoading ? 'disabled' : ''}>
            ${ui.ideaCollocLoading ? 'Đang tải...' : 'Gợi ý thêm (Datamuse)'}
          </button>
        </div>
        <div class="colloc-grid">
          ${topic.collocations.map((col) => `
            <button type="button" class="colloc-btn" data-speak-colloc="${escHtml(col.en)}">
              <span class="colloc-en">
                <span>${escHtml(col.en)}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </span>
              <span class="colloc-vi">${escHtml(col.vi)}</span>
            </button>
          `).join('')}
        </div>
        ${ui.ideaLiveCollocs[topic.id] && ui.ideaLiveCollocs[topic.id].length ? `
          <div class="live-dict-sec" style="margin-top:12px;">
            <span class="vocab-row-label">Mở rộng từ Datamuse (chạm để tra nghĩa &amp; lưu Sổ tay)</span>
            <div class="connector-wrap" style="margin-top:6px;">
              ${ui.ideaLiveCollocs[topic.id].map((phrase) => `<button type="button" class="live-chip-btn" data-lookup-chip="${escHtml(phrase)}">${escHtml(phrase)}</button>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // --- FSRS REVIEW STUDIO HELPERS (4 MODES: CLOZE / UPGRADE / SPRINT / SHADOW) ---
  function stopSprintTimer() {
    if (ui.sprintTimerId) {
      clearInterval(ui.sprintTimerId);
      ui.sprintTimerId = null;
    }
  }

  function buildReviewQueue(mode) {
    const nowMs = Date.now();
    // Prefer real Dexie due cards first, then other saved cards, then curated fallback starter pack
    const due = (ui.dueCards || []).slice();
    const otherSaved = (ui.dbCards || []).filter((c) => !due.some((d) => d.id === c.id));
    let pool = [...due, ...otherSaved];

    if (mode === 'upgrade') {
      const hasBasic = pool.filter((c) => c.simple45 && c.simple45 !== '—' && c.simple45 !== 'Live Dictionary');
      if (hasBasic.length >= 3) pool = hasBasic;
    }

    if (!pool.length) {
      pool = VOCAB_BANK.slice(0, 12).map((v) => ({
        id: null,
        word: v.base,
        ipa: v.ipa || '',
        band: v.band || '6.0+',
        vi: v.vi,
        simple45: v.simple45 || '',
        ex: v.ex || '',
        audio: '',
        due: nowMs,
        stability: 0,
        difficulty: 5,
        reps: 0,
        state: 0,
        isDemo: true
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
      ui.sprintPairs = shuffled.map((p, idx) => ({ id: idx, q: p.q, text: p.text, vi: p.vi || '', skill: p.skill }));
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
          if (DB) DB.logTestSession({ skill: 'reading', mode: 'paraphrase-sprint', rawScore: ui.sprintMatched.length, band: `${ui.sprintMatched.length}/6` });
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
    if (!ex) {
      return `IELTS sentence context: "This factor is closely linked to <span class="cloze-blank">________</span> in modern society."`;
    }
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}[a-z]*\\b`, 'i');
    if (re.test(ex)) {
      return escHtml(ex).replace(new RegExp(`\\b${escaped}[a-z]*\\b`, 'i'), '<span class="cloze-blank">________</span>');
    }
    // Fallback: blank the root stem (first 5+ chars)
    const root = word.split(/\s+/)[0].slice(0, Math.max(4, Math.min(6, word.length - 1)));
    const reRoot = new RegExp(`\\b${root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[a-z]*\\b`, 'i');
    if (root.length >= 4 && reRoot.test(ex)) {
      return escHtml(ex).replace(reRoot, '<span class="cloze-blank">________</span>');
    }
    return `${escHtml(ex)} <br><span class="section-meta">(Từ mục tiêu: <span class="cloze-blank">________</span>)</span>`;
  }

  function renderFsrsRatingBar(card) {
    const prev = DB ? DB.previewIntervals(card) : { 1: '10 phút', 2: '12 giờ', 3: '2 ngày', 4: '4 ngày' };
    return `
      <div class="fsrs-rate-grid">
        <button type="button" class="fsrs-btn again" data-fsrs-rate="1">
          <strong>Quên</strong>
          <span>${escHtml(prev[1])}</span>
        </button>
        <button type="button" class="fsrs-btn hard" data-fsrs-rate="2">
          <strong>Khó</strong>
          <span>${escHtml(prev[2])}</span>
        </button>
        <button type="button" class="fsrs-btn good" data-fsrs-rate="3">
          <strong>Tốt</strong>
          <span>${escHtml(prev[3])}</span>
        </button>
        <button type="button" class="fsrs-btn easy" data-fsrs-rate="4">
          <strong>Dễ</strong>
          <span>${escHtml(prev[4])}</span>
        </button>
      </div>
    `;
  }

  function formatDueLabel(card) {
    const now = Date.now();
    const due = Number(card.due) || now;
    if (due <= now) return '<span class="status-tag doing">Đến hạn hôm nay</span>';
    const hrs = Math.round((due - now) / 3600000);
    if (hrs < 24) return `<span class="status-tag done">Ôn sau ${hrs}h</span>`;
    const days = Math.round((due - now) / 86400000);
    return `<span class="status-tag done">Ôn sau ${days} ngày</span>`;
  }

  // --- VIEW E: PERSONAL NOTEBOOK & FSRS REVIEW ENGINE ---
  function renderNotebookView() {
    const pinnedLessons = LESSONS.filter((l) => store.pinned.includes(l.id));
    const noteEntries = Object.entries(store.notes).filter(([, v]) => v && v.trim());
    const dueCount = ui.dueCards.length;
    const totalCards = ui.dbCards.length || store.savedVocab.length;

    let content = '';
    if (ui.activeNotebookTab === 'pinned') {
      if (!pinnedLessons.length) {
        content = `
          <div class="empty-state">
            <h3>Chưa có bài học nào được ghim</h3>
            <p>Mở một dạng đề trong Thư viện và bấm biểu tượng Dấu trang ở góc trên để ghim lại học nhanh.</p>
            <button type="button" class="pill-btn primary" id="goToLibraryBtn">Mở Thư viện để ghim bài →</button>
          </div>
        `;
      } else {
        content = `<div class="lesson-list">` + pinnedLessons.map((lesson) => {
          const cat = getCategory(lesson.category);
          return `
            <button type="button" class="lesson-card" data-open-lesson="${lesson.id}">
              <div class="lesson-card-body">
                <span class="lesson-pill" style="color:${cat.color};background:${cat.bg};">${escHtml(lesson.badge)}</span>
                <h3 class="lesson-card-title">${escHtml(lesson.title)}</h3>
                <p class="lesson-card-sub">${escHtml(lesson.subtitle)}</p>
              </div>
              <svg class="lesson-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          `;
        }).join('') + `</div>`;
      }
    } else if (ui.activeNotebookTab === 'vocab') {
      // ACTIVE 4-MODE FSRS REVIEW SESSION
      if (ui.reviewMode === 'sprint') {
        const matchedSet = new Set(ui.sprintMatched);
        content = `
          <div class="card sprint-card">
            <div class="sprint-head">
              <div>
                <span class="goal-kicker">CHẾ ĐỘ 3 • PARAPHRASE SPRINT</span>
                <h3 class="card-title" style="margin:2px 0 0;">Ghép 6 cặp đồng nghĩa R/L</h3>
              </div>
              <div class="sprint-timer-pill" id="sprintTimerVal">${Math.max(0, ui.sprintSec)}s</div>
            </div>
            ${ui.sprintDone ? `
              <div class="linter-ok" style="margin:10px 0;">
                Hoàn thành! Bạn ghép đúng <strong>${ui.sprintMatched.length}/6 cặp</strong> trong ${60 - Math.max(0, ui.sprintSec)} giây (nhầm ${ui.sprintMistakes} lần).
              </div>
              <div class="scanner-actions">
                <button type="button" class="pill-btn primary" id="sprintRestartBtn">Chơi lượt mới (6 cặp khác)</button>
                <button type="button" class="pill-btn" id="reviewExitBtn">Quay lại Sổ tay</button>
              </div>
            ` : `
              <p class="section-meta" style="margin:4px 0 10px;">Chọn 1 cụm ở cột <strong>Câu hỏi</strong> rồi chạm cụm đồng nghĩa ở cột <strong>Bài đọc / Audio</strong> (${ui.sprintMatched.length}/6).</p>
              <div class="sprint-grid">
                <div class="sprint-col">
                  <span class="sprint-col-title">Câu hỏi</span>
                  ${ui.sprintPairs.map((p) => {
                    const isDone = matchedSet.has(p.id);
                    const isSel = ui.sprintLeftPick === p.id;
                    return `<button type="button" class="sprint-item ${isDone ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-sprint-left="${p.id}" ${isDone ? 'disabled' : ''}>${escHtml(p.q)}</button>`;
                  }).join('')}
                </div>
                <div class="sprint-col">
                  <span class="sprint-col-title">Bài đọc / Audio</span>
                  ${ui.sprintRightOrder.map((pid) => {
                    const p = ui.sprintPairs.find((x) => x.id === pid);
                    const isDone = matchedSet.has(pid);
                    return `<button type="button" class="sprint-item ${isDone ? 'matched' : ''}" data-sprint-right="${pid}" ${isDone ? 'disabled' : ''}>${escHtml(p.text)}</button>`;
                  }).join('')}
                </div>
              </div>
              <div style="text-align:center;margin-top:12px;">
                <button type="button" class="chip" id="reviewExitBtn">Thoát Sprint</button>
              </div>
            `}
          </div>
        `;
      } else if (ui.reviewMode && ui.reviewQueue.length) {
        const card = ui.reviewQueue[ui.reviewIdx];
        const word = card.word || card.base || '';
        const firstLetter = word.trim().charAt(0).toUpperCase();
        const modeTitle = ui.reviewMode === 'cloze'
          ? 'Context Cloze (Điền từ trong câu)'
          : ui.reviewMode === 'upgrade'
            ? 'Band Upgrade (4.5 → 6.5+)'
            : 'Audio Shadowing (Nghe & Đọc đuổi)';

        const shadowSentence = (card.ex && card.ex.length > 12 ? card.ex : `Many people use "${word}" in academic IELTS contexts.`)
          .replace(/,\s+/g, ', / ')
          .replace(/\s+(because|which|whereas|while|although|and)\s+/gi, ' / $1 ');

        content = `
          <div class="flashcard fsrs-card">
            <div class="fsrs-card-top">
              <span class="fc-progress">${escHtml(modeTitle)}</span>
              <span class="check-count-pill">Thẻ ${ui.reviewIdx + 1}/${ui.reviewQueue.length}</span>
            </div>

            ${ui.reviewMode === 'cloze' ? `
              <p class="cloze-sentence">${formatClozeSentence(card)}</p>
              <p class="fc-hint">Nghĩa: <strong>${escHtml(card.vi || '—')}</strong> • Gợi ý: <strong>${escHtml(firstLetter)}...</strong> (${word.length} ký tự)</p>
              ${!ui.reviewRevealed ? `
                <div class="cloze-input-row">
                  <input type="text" id="reviewClozeInput" class="stage-pad-input" autocomplete="off" placeholder="Gõ từ còn thiếu..." value="${escHtml(ui.reviewInput)}">
                  <button type="button" class="pill-btn primary" id="reviewCheckBtn">Kiểm tra</button>
                </div>
                <button type="button" class="chip" id="reviewRevealBtn" style="margin-top:6px;">Hiện đáp án ngay</button>
              ` : ''}
            ` : ui.reviewMode === 'upgrade' ? `
              <span class="goal-kicker">CỤM BAND 4.5 CẦN NÂNG CẤP</span>
              <p class="fc-prompt" style="color:var(--trap-text);">${escHtml(card.simple45 || 'Diễn đạt cơ bản')}</p>
              <p class="fc-hint">Nghĩa Việt: <strong>${escHtml(card.vi || '—')}</strong> • Chữ đầu: <strong>${escHtml(firstLetter)}...</strong></p>
              ${!ui.reviewRevealed ? `
                <div class="cloze-input-row">
                  <input type="text" id="reviewClozeInput" class="stage-pad-input" autocomplete="off" placeholder="Nhập từ/cụm Band 6.5..." value="${escHtml(ui.reviewInput)}">
                  <button type="button" class="pill-btn primary" id="reviewCheckBtn">Kiểm tra</button>
                </div>
                <button type="button" class="chip" id="reviewRevealBtn" style="margin-top:6px;">Lật xem đáp án</button>
              ` : ''}
            ` : `
              <span class="goal-kicker">NGHE &amp; ĐỌC ĐUỔI THEO NHỊP (/)</span>
              <p class="shadow-text">${escHtml(shadowSentence)}</p>
              <div class="mp3-controls" style="justify-content:center;margin:8px 0;">
                <button type="button" class="pill-btn primary" data-shadow-play="0.85">Nghe chậm 0.85x</button>
                <button type="button" class="pill-btn" data-shadow-play="1.0">Nghe chuẩn 1.0x</button>
              </div>
              ${!ui.reviewRevealed ? `<button type="button" class="chip" id="reviewRevealBtn">Đã đọc đuổi xong → Đánh giá độ nhớ</button>` : ''}
            `}

            ${ui.reviewRevealed ? `
              <div class="fsrs-reveal-box">
                ${ui.reviewCheckState === 'ok' ? '<span class="status-tag done" style="margin-bottom:4px;">✓ Chính xác!</span>' : (ui.reviewCheckState === 'wrong' ? `<span class="status-tag doing" style="margin-bottom:4px;">Bạn gõ: "${escHtml(ui.reviewInput)}" — Xem đáp án chuẩn:</span>` : '')}
                <p class="fc-answer">${escHtml(word)}</p>
                ${card.ipa ? `<p class="vocab-ipa" style="margin:2px 0 4px;">${escHtml(card.ipa)}</p>` : ''}
                <p style="margin:0 0 6px;font-size:0.88rem;">${escHtml(card.vi || '')}</p>
                ${card.ex ? `<p class="upgrade-ex" style="max-width:440px;margin:0 auto 8px;">${escHtml(card.ex)}</p>` : ''}
                <div class="mp3-controls" style="justify-content:center;">
                  <button type="button" class="copy-btn" data-quick-speak="${escHtml(word)}">Nghe từ</button>
                  <button type="button" class="copy-btn" data-lookup-chip="${escHtml(word)}">Thẻ 360° (YouGlish/SkELL)</button>
                </div>
              </div>
              <p class="section-meta" style="margin:8px 0 6px;">Đánh giá mức nhớ (ts-fsrs tự tính lịch ôn tiếp theo):</p>
              ${renderFsrsRatingBar(card)}
            ` : ''}
          </div>
          <div style="text-align:center;margin-top:10px;">
            <button type="button" class="chip" id="reviewExitBtn">Thoát phiên ôn tập</button>
          </div>
        `;
      } else {
        // FSRS HUB + 4 MODES + SAVED CARDS LIST
        content = `
          <section class="fsrs-hero-card" aria-label="Hàng đợi ôn tập FSRS hôm nay">
            <div class="fsrs-hero-top">
              <div>
                <span class="goal-kicker" style="color:rgba(255,255,255,0.85);">SPACED REPETITION • TS-FSRS + DEXIE</span>
                <h3 class="fsrs-due-title">${dueCount} thẻ đến hạn ôn hôm nay</h3>
                <p class="fsrs-due-sub">Tổng kho IndexedDB: <strong>${totalCards} từ</strong> • 4 chế độ ôn nhanh 5 phút/lượt</p>
              </div>
            </div>
            <div class="fsrs-mode-grid">
              <button type="button" class="fsrs-mode-btn" data-start-review="cloze">
                <strong>1. Context Cloze</strong>
                <span>Điền từ vào câu ví dụ</span>
              </button>
              <button type="button" class="fsrs-mode-btn" data-start-review="upgrade">
                <strong>2. Band Upgrade</strong>
                <span>Bật từ 4.5 lên 6.5+</span>
              </button>
              <button type="button" class="fsrs-mode-btn" data-start-review="sprint">
                <strong>3. Paraphrase Sprint</strong>
                <span>Ghép 6 cặp trong 60 giây</span>
              </button>
              <button type="button" class="fsrs-mode-btn" data-start-review="shadow">
                <strong>4. Audio Shadowing</strong>
                <span>Nghe 0.85x/1.0x &amp; đọc đuổi</span>
              </button>
            </div>
          </section>
        `;

        const cardsToShow = ui.dbCards.length ? ui.dbCards : store.savedVocab;
        if (!cardsToShow.length) {
          content += `
            <div class="empty-state">
              <h3>Chưa lưu từ vựng cá nhân nào</h3>
              <p>Chạm từ gạch chân trong <strong>Bài mẫu</strong>, <strong>Quét từ</strong> hoặc <strong>Từ vựng</strong> để lưu vào hàng đợi FSRS. Bạn vẫn có thể bấm 4 chế độ ở trên để ôn ngay bộ 12 từ cốt lõi!</p>
            </div>
          `;
        } else {
          content += `
            <div class="section-header" style="margin-top:4px;">
              <h3 class="section-title" style="font-size:0.95rem;">Danh sách thẻ FSRS (${cardsToShow.length})</h3>
              <span class="section-meta">${dueCount} đến hạn</span>
            </div>
          ` + cardsToShow.map((c) => {
            const word = c.word || c.base;
            return `
              <div class="saved-vocab-card">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                    <strong style="font-size:1.0rem;">${escHtml(word)}</strong>
                    ${c.isAWL ? '<span class="awl-pill">AWL</span>' : ''}
                    ${c.isACL ? '<span class="acl-pill">ACL</span>' : ''}
                    ${c.cefr ? `<span class="band-pill">${escHtml(c.cefr)}</span>` : `<span class="band-pill">Band ${escHtml(c.band || '6.0+')}</span>`}
                    ${formatDueLabel(c)}
                  </div>
                  <p style="margin:0 0 4px;font-size:0.88rem;">${escHtml(c.vi || '')}</p>
                  ${c.simple45 ? `<p style="margin:0;font-size:0.78rem;color:var(--text-secondary);">Mức 4.5: ${escHtml(c.simple45)}</p>` : ''}
                </div>
                <div style="display:flex;gap:4px;flex-shrink:0;">
                  <button type="button" class="icon-btn" data-lookup-chip="${escHtml(word)}" aria-label="Mở thẻ 360° ${escHtml(word)}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  </button>
                  <button type="button" class="icon-btn" data-speak-saved="${escHtml(word)}" aria-label="Nghe phát âm ${escHtml(word)}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  </button>
                  <button type="button" class="icon-btn" data-del-saved-word="${escHtml(word)}" aria-label="Xóa từ ${escHtml(word)}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            `;
          }).join('');
        }
      }
    } else if (ui.activeNotebookTab === 'mistakes') {
      const mList = ui.mistakes || [];
      if (!mList.length) {
        content = `
          <div class="empty-state">
            <h3>Sổ Lỗi Cá Nhân đang sạch bóng!</h3>
            <p>Khi bạn chấm bài ở <strong>Writing Rubric 4 Tiêu chí</strong>, nộp bài <strong>Micro-Test</strong> hoặc làm <strong>Dictation</strong>, các lỗi lặp lại sẽ tự động gom về đây kèm link tới đúng bài học vá lỗi.</p>
          </div>
        `;
      } else {
        content = mList.map((m) => `
          <div class="card mistake-card">
            <div class="template-head" style="margin-bottom:6px;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="lt-cat-pill">${escHtml(m.category)}</span>
                <span class="status-tag doing">Sai ${m.count || 1} lần</span>
                <span class="goal-meta-pill">${escHtml((m.skill || 'writing').toUpperCase())}</span>
              </div>
              <button type="button" class="icon-btn" data-del-mistake="${m.id}" aria-label="Xóa lỗi này" style="min-width:30px;min-height:30px;">×</button>
            </div>
            ${m.original ? `<p class="contrast-bad" style="margin:0 0 6px;"><strong>✗ Lỗi gặp phải:</strong> ${escHtml(m.original)}</p>` : ''}
            ${m.fix ? `<p class="contrast-good" style="margin:0 0 6px;"><strong>✓ Cách sửa chuẩn:</strong> ${escHtml(m.fix)}</p>` : ''}
            ${m.rule ? `<p class="contrast-why" style="margin:0 0 8px;">${escHtml(m.rule)}</p>` : ''}
            ${m.lessonId && getAllLessons().some((l) => l.id === m.lessonId) ? `
              <button type="button" class="copy-btn active" data-open-lesson="${escHtml(m.lessonId)}">Vá lỗi ngay (Mở bài học) →</button>
            ` : ''}
          </div>
        `).join('');
      }
    } else {
      if (!noteEntries.length) {
        content = `
          <div class="empty-state">
            <h3>Chưa có ghi chú cá nhân</h3>
            <p>Kéo xuống cuối bất kỳ bài học nào để viết ghi chú lỗi hay sai của riêng bạn — mọi ghi chú sẽ gom về đây.</p>
          </div>
        `;
      } else {
        content = noteEntries.map(([lid, text]) => {
          const lesson = LESSONS.find((l) => l.id === lid);
          return `
            <div class="card">
              <div class="template-head">
                <h3 class="template-part">${escHtml(lesson ? lesson.title : lid)}</h3>
                <button type="button" class="copy-btn" data-open-lesson="${lid}">Mở bài</button>
              </div>
              <p style="margin:0;font-size:0.92rem;white-space:pre-line;">${escHtml(text)}</p>
            </div>
          `;
        }).join('');
      }
    }

    const mistakeCount = (ui.mistakes || []).length;
    appMain.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Sổ tay &amp; Ôn tập FSRS</h2>
        <span class="section-meta">${dueCount > 0 ? `${dueCount} đến hạn` : 'IndexedDB Ready'}</span>
      </div>
      <div class="segmented" style="grid-template-columns:repeat(4,1fr);" role="tablist">
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'vocab' ? 'active' : ''}" data-nb-tab="vocab">FSRS (${totalCards})</button>
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'mistakes' ? 'active' : ''}" data-nb-tab="mistakes">Sổ lỗi (${mistakeCount})</button>
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'pinned' ? 'active' : ''}" data-nb-tab="pinned">Ghim (${pinnedLessons.length})</button>
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'notes' ? 'active' : ''}" data-nb-tab="notes">Ghi chú (${noteEntries.length})</button>
      </div>
      ${content}

      ${(() => {
        const stats = LIVE_API ? LIVE_API.getCacheStats() : { count: 0, max: 300, oxfordLoaded: false };
        return `
          <div class="card backup-card" style="margin-top:16px;">
            <span class="goal-kicker">XUẤT TÀI LIỆU ÔN THI &amp; SAO LƯU</span>
            <h3 class="card-title" style="margin:3px 0 6px;">Xuất PDF / Anki CSV &amp; Quản lý dữ liệu</h3>
            <p class="section-meta" style="margin:0 0 10px;">Xuất Sổ Lỗi &amp; Từ yếu ra PDF để in ôn, hoặc xuất bộ thẻ FSRS sang Anki (.csv).</p>
            <div class="scanner-actions" style="margin:0 0 10px;">
              <button type="button" class="pill-btn primary" id="exportPdfBtn">Xuất Sổ Lỗi &amp; Từ yếu (.PDF)</button>
              <button type="button" class="pill-btn" id="exportAnkiCsvBtn">Xuất thẻ Anki (.CSV)</button>
            </div>
            <div class="scanner-actions" style="margin:0 0 12px;">
              <button type="button" class="pill-btn" id="exportBackupBtn">Sao lưu (.json)</button>
              <label class="pill-btn" for="importBackupInput" style="display:inline-flex;cursor:pointer;">Khôi phục (.json)</label>
              <input id="importBackupInput" type="file" accept=".json,application/json" class="sr-only">
            </div>
            <div class="cache-row">
              <span class="section-meta">Cache từ điển/API offline: <strong>${stats.count}/${stats.max}</strong> mục${stats.oxfordLoaded ? ' • Oxford 5000 ✓' : ''}</span>
              <button type="button" class="copy-btn" id="clearApiCacheBtn">Xóa cache API</button>
            </div>
          </div>
        `;
      })()}
    `;
  }

  // =========================================================================
  // 9. VOICE RECORDER + SPEECH RECOGNITION + PDF / ANKI EXPORTERS
  // =========================================================================
  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function toAsciiSafe(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function exportStudyPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast('Chưa nạp được thư viện jsPDF (kiểm tra mạng rồi tải lại trang)');
      return;
    }
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      const pageW = 210;
      const margin = 15;
      const maxW = pageW - margin * 2;
      let y = 18;

      const checkPage = (need) => {
        if (y + (need || 12) > 282) {
          doc.addPage();
          y = 18;
        }
      };

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(37, 84, 199);
      doc.text('IELTS CORE OS - STUDY & MISTAKE SHEET (BAND 6.0+)', margin, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(90, 100, 115);
      doc.text(`Exported: ${new Date().toISOString().slice(0, 10)}  |  Saved Vocab: ${store.savedVocab.length}  |  Logged Mistakes: ${(ui.mistakes || []).length}`, margin, y);
      y += 8;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(185, 28, 28);
      doc.text('1. PERSONAL MISTAKE BANK (PRIORITY FIXES)', margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(25, 30, 40);

      const mistakes = (ui.mistakes || []).slice(0, 25);
      if (!mistakes.length) {
        doc.text('- No logged mistakes yet. Grade a Writing draft or finish a Micro-Test to populate.', margin, y);
        y += 7;
      } else {
        mistakes.forEach((m, idx) => {
          checkPage(16);
          const head = `${idx + 1}. [${toAsciiSafe(m.category)} - x${m.count || 1}] (${toAsciiSafe((m.skill || 'writing').toUpperCase())})`;
          doc.setFont('helvetica', 'bold');
          doc.text(head, margin, y);
          y += 4.6;
          doc.setFont('helvetica', 'normal');
          const detail = `Original: ${toAsciiSafe(m.original || '-')}  ->  Fix: ${toAsciiSafe(m.fix || '-')}`;
          const lines = doc.splitTextToSize(detail, maxW);
          doc.text(lines, margin + 2, y);
          y += lines.length * 4.4 + 2;
        });
      }

      y += 4;
      checkPage(18);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(15, 118, 110);
      doc.text('2. SAVED VOCABULARY & COLLOCATIONS (BAND 6.0+)', margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(25, 30, 40);

      const cards = (ui.dbCards.length ? ui.dbCards : store.savedVocab).slice(0, 40);
      const vocabSource = cards.length ? cards : VOCAB_BANK.slice(0, 15);
      vocabSource.forEach((c, idx) => {
        checkPage(12);
        const w = toAsciiSafe(c.word || c.base || '');
        const tag = c.cefr ? `[${c.cefr}]` : `[Band ${toAsciiSafe(c.band || '6.0+')}]`;
        const vi = toAsciiSafe(c.vi || '');
        const simple = toAsciiSafe(c.simple45 || '');
        const line = `${idx + 1}. ${w} ${tag} - ${vi}${simple ? ` (4.5: ${simple})` : ''}`;
        const wrapped = doc.splitTextToSize(line, maxW);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 4.5 + 1.5;
      });

      y += 4;
      checkPage(22);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(37, 84, 199);
      doc.text('3. IELTS HARD CAP GOLDEN RULES (NEVER LOSE BAND 5)', margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(25, 30, 40);
      const rules = [
        '- WT1 Academic: Always include an Overview (Overall, it is clear that...) without data + accurate figures in Body.',
        '- WT1 Static Charts: NEVER use change verbs (rose/fell/increased). Use static comparison only.',
        '- WT2 Essays: Answer ALL parts of the prompt clearly, keep 1 consistent stance, use Hedging (tend to/many people).',
        '- GRA Band 6+: At least 35-50% complex sentences (although, whereas, while, , which) + zero ", that" or "although...but".'
      ];
      rules.forEach((r) => {
        checkPage(9);
        const wrapped = doc.splitTextToSize(r, maxW);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 4.5 + 1.5;
      });

      doc.save(`ielts-core-study-sheet-${new Date().toISOString().slice(0, 10)}.pdf`);
      showToast('Đã xuất file PDF Sổ Lỗi & Từ yếu!');
    } catch (_) {
      showToast('Không thể tạo file PDF trên trình duyệt này');
    }
  }

  function exportAnkiCsv() {
    const cards = ui.dbCards.length ? ui.dbCards : (store.savedVocab.length ? store.savedVocab : VOCAB_BANK.slice(0, 20));
    const csvCell = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = ['Front,Back,Tags'];
    cards.forEach((c) => {
      const word = c.word || c.base || '';
      const front = `${word}${c.ipa ? ` ${c.ipa}` : ''}${c.simple45 ? ` (Band 4.5: ${c.simple45})` : ''}`;
      const back = `${c.vi || ''}${c.ex ? ` | Ex: ${c.ex}` : ''}`;
      const tags = ['ielts-core', c.cefr || '', c.isAWL ? 'AWL' : '', c.isACL ? 'ACL' : ''].filter(Boolean).join(' ');
      rows.push([csvCell(front), csvCell(back), csvCell(tags)].join(','));
    });
    const csv = '\uFEFF' + rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts-core-anki-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Đã xuất ${cards.length} thẻ sang file Anki (.csv)!`);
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
        let finalTxt = '';
        let interimTxt = '';
        for (let i = evt.resultIndex; i < evt.results.length; i += 1) {
          const t = evt.results[i][0] ? evt.results[i][0].transcript : '';
          if (evt.results[i].isFinal) finalTxt += t + ' ';
          else interimTxt += t;
        }
        if (finalTxt.trim()) {
          ui.speakTranscript = (ui.speakTranscript ? ui.speakTranscript + ' ' : '') + finalTxt.trim();
        }
        ui.speakInterim = interimTxt;
        const ta = document.getElementById('speakTranscriptInput');
        if (ta) ta.value = (ui.speakTranscript + (ui.speakInterim ? ' ' + ui.speakInterim : '')).trim();
      };
      rec.onerror = () => {};
      rec.start();
      ui.speechRec = rec;
    } catch (_) {}
  }

  function stopSpeechRecognition() {
    if (ui.speechRec) {
      try { ui.speechRec.stop(); } catch (_) {}
      ui.speechRec = null;
      ui.speakInterim = '';
    }
  }

  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Trình duyệt không hỗ trợ ghi âm micro');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      ui.recChunks = [];
      ui.speakTranscript = '';
      ui.speakInterim = '';
      ui.speakAnalysis = null;
      ui.recorder = new MediaRecorder(stream);
      ui.recorder.ondataavailable = (e) => {
        if (e.data.size > 0) ui.recChunks.push(e.data);
      };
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
        if (st) st.textContent = `Đang ghi âm & nhận diện lời nói... ${formatSec(ui.recSeconds)}`;
      }, 1000);
    } catch (_) {
      showToast('Vui lòng cấp quyền Micro để ghi âm Speaking');
    }
  }

  function stopRecording() {
    stopSpeechRecognition();
    if (ui.recorder && ui.recorder.state !== 'inactive') {
      ui.recorder.stop();
    }
  }

  function extractEditedTemplateText(containerEl) {
    if (!containerEl) return '';
    const lines = Array.from(containerEl.querySelectorAll('.tpl-line'));
    if (!lines.length) return containerEl.textContent.trim();
    return lines.map((ln) => {
      const body = ln.querySelector('.tpl-line-body') || ln.querySelector('.tpl-pipe-wrap') || ln;
      return body.textContent.replace(/\s+/g, ' ').trim();
    }).filter(Boolean).join(' ');
  }

  // Auto-select placeholder text when tapping an editable template slot
  appMain.addEventListener('focusin', (e) => {
    const slot = e.target && e.target.closest && e.target.closest('.tpl-slot.editable');
    if (slot) {
      const ph = slot.getAttribute('data-placeholder') || '';
      if (slot.textContent.trim() === ph && window.getSelection && document.createRange) {
        const range = document.createRange();
        range.selectNodeContents(slot);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  });

  // =========================================================================
  // 10. DELEGATED EVENT LISTENERS
  // =========================================================================
  appMain.addEventListener('click', (e) => {
    const target = e.target;

    // Phase 4: Official IELTS Rubric Grader, Speaking Voice Lab, 25m Plan, Mistakes & PDF/Anki Export
    if (target.closest('#runRubricBtn') && ui.activeLessonId && RUBRIC) {
      const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
      const ta = document.getElementById('practiceDraftInput');
      const text = ta ? ta.value : (store.drafts[ui.activeLessonId] || '');
      if (!text.trim()) {
        showToast('Hãy viết bài hoặc bấm "Thử câu có lỗi" trước khi chấm 4 tiêu chí!');
        return;
      }
      store.drafts[ui.activeLessonId] = text;
      saveStore();
      ui.rubricLoading = true;
      render();
      const wp = WRITING_PROMPTS[ui.activeLessonId];
      RUBRIC.gradeWriting({
        text,
        lesson,
        prompt: wp ? wp.prompt : '',
        useLiveLT: true
      }).then(async (res) => {
        ui.rubricLoading = false;
        ui.rubricResult = res;
        if (!store.lastWritingBands) store.lastWritingBands = { wt1: null, wt2: null };
        if (lesson.category === 'wt1') store.lastWritingBands.wt1 = res.overallBand;
        else store.lastWritingBands.wt2 = res.overallBand;
        saveStore();
        recordMilestone(ui.activeLessonId, 'practice');
        await refreshDbCards(false);
        render();
        showToast(`Đã chấm chuẩn IELTS: Band ${res.overallBand.toFixed(1)}${res.hardCaps.length ? ` (${res.hardCaps[0].code})` : ''}!`);
      });
      return;
    }

    if (target.closest('#applyRubricFixBtn') && ui.activeLessonId && ui.rubricResult && ui.rubricResult.correctedText) {
      store.drafts[ui.activeLessonId] = ui.rubricResult.correctedText;
      saveStore();
      ui.rubricResult = null;
      ui.linterResults = null;
      ui.ltResult = null;
      render();
      showToast('Đã áp dụng bản sửa lỗi vào khung viết (giữ nguyên ý của bạn)!');
      return;
    }

    const speakPartBtn = target.closest('[data-speak-part]');
    if (speakPartBtn) {
      stopExamTimer();
      ui.speakLabPart = speakPartBtn.getAttribute('data-speak-part');
      render();
      return;
    }

    if (target.closest('#analyzeSpeakBtn') && RUBRIC) {
      const ta = document.getElementById('speakTranscriptInput');
      const txt = (ta ? ta.value : ui.speakTranscript || '').trim();
      if (!txt) {
        showToast('Hãy ghi âm hoặc nhập/dán câu trả lời tiếng Anh để phân tích FC · LR · GRA!');
        return;
      }
      ui.speakTranscript = txt;
      ui.speakAnalysis = RUBRIC.analyzeSpeakingTranscript(txt, ui.speakDurationSec || 30);
      if (DB && DB.isAvailable) {
        const avg = RUBRIC.roundIeltsBand((ui.speakAnalysis.scores.fc + ui.speakAnalysis.scores.lr + ui.speakAnalysis.scores.gra) / 3);
        DB.logTestSession({ skill: 'speaking', mode: `voice-lab-${ui.speakLabPart}`, rawScore: ui.speakAnalysis.wpm, band: avg.toFixed(1) });
      }
      if (ui.activeLessonId) recordMilestone(ui.activeLessonId, 'practice');
      render();
      showToast(`Đã phân tích: ${ui.speakAnalysis.wpm} WPM • B2/C1: ${ui.speakAnalysis.b2c1Pct}%!`);
      return;
    }

    if (target.closest('#planStartFsrsBtn')) {
      ui.tab = 'notebook';
      ui.activeNotebookTab = 'vocab';
      ui.activeLessonId = null;
      navButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-tab') === 'notebook'));
      startReviewMode('cloze');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (target.closest('#planStartTestBtn')) {
      ui.activeLessonId = 'read-tfng-ynng';
      ui.activeSegment = 'practice';
      render();
      startMicroTest('reading');
      return;
    }

    if (target.closest('#exportPdfBtn')) {
      exportStudyPdf();
      return;
    }

    if (target.closest('#exportAnkiCsvBtn')) {
      exportAnkiCsv();
      return;
    }

    const delMistakeBtn = target.closest('[data-del-mistake]');
    if (delMistakeBtn && DB) {
      const mid = Number(delMistakeBtn.getAttribute('data-del-mistake'));
      DB.deleteMistake(mid).then(() => refreshDbCards(true));
      showToast('Đã xóa mục khỏi Sổ Lỗi');
      return;
    }

    // Phase 2: Custom Knowledge Builder Modal
    if (target.closest('#openCustomLessonBtn')) {
      ui.customModalOpen = true;
      render();
      const inp = document.getElementById('clTitleInput');
      if (inp) inp.focus();
      return;
    }

    if (target.closest('#closeCustomModalBtn') || target.id === 'customModalBackdrop') {
      ui.customModalOpen = false;
      render();
      return;
    }

    if (target.closest('#saveCustomLessonBtn')) {
      const cat = (document.getElementById('clCatInput') || {}).value || 'wt2';
      const title = ((document.getElementById('clTitleInput') || {}).value || '').trim();
      const essence = ((document.getElementById('clEssenceInput') || {}).value || '').trim();
      const template = ((document.getElementById('clTemplateInput') || {}).value || '').trim();
      const trapsRaw = ((document.getElementById('clTrapsInput') || {}).value || '').trim();
      const sample = ((document.getElementById('clSampleInput') || {}).value || '').trim();
      if (!title || !essence) {
        showToast('Hãy nhập ít nhất Tiêu đề và Bản chất / Ghi chú!');
        return;
      }
      const traps = trapsRaw ? trapsRaw.split('\n').map((s) => s.trim()).filter(Boolean) : [];
      (async () => {
        let saved = null;
        if (DB && DB.isAvailable) {
          saved = await DB.saveCustomLesson({ category: cat, title, essence, template, traps, sample });
          ui.customLessons = await DB.getAllCustomLessons();
        } else {
          saved = { id: Date.now(), category: cat, title, essence, template, traps, sample, updatedAt: Date.now() };
          ui.customLessons.unshift(saved);
        }
        rebuildLessonSearchIndex();
        ui.customModalOpen = false;
        if (saved && saved.id) {
          ui.activeLessonId = `custom-${saved.id}`;
          ui.activeSegment = 'core';
        }
        render();
        showToast(`Đã lưu bài học "${title}" vào Thư viện!`);
      })();
      return;
    }

    const delCustomBtn = target.closest('#deleteCustomLessonBtn');
    if (delCustomBtn) {
      const dbId = Number(delCustomBtn.getAttribute('data-del-custom'));
      (async () => {
        if (DB && DB.isAvailable) {
          await DB.deleteCustomLesson(dbId);
          ui.customLessons = await DB.getAllCustomLessons();
        } else {
          ui.customLessons = ui.customLessons.filter((c) => c.id !== dbId);
        }
        rebuildLessonSearchIndex();
        ui.activeLessonId = null;
        render();
        showToast('Đã xóa bài học cá nhân');
      })();
      return;
    }

    // Phase 2: 4-Criteria X-Ray Filter Toggles & Criterion Tooltip
    const xfBtn = target.closest('[data-xray-filter]');
    if (xfBtn) {
      const k = xfBtn.getAttribute('data-xray-filter');
      ui.xrayFilters[k] = !ui.xrayFilters[k];
      ui.xrayTooltip = null;
      if (ui.xrayFilters[k]) ui.xrayMode = false;
      render();
      return;
    }

    const xrSpan = target.closest('[data-xr-crit]');
    if (xrSpan) {
      ui.xrayTooltip = {
        crit: xrSpan.getAttribute('data-xr-crit'),
        phrase: xrSpan.getAttribute('data-xr-phrase'),
        reason: xrSpan.getAttribute('data-xr-reason')
      };
      render();
      return;
    }

    if (target.closest('#closeXrayTipBtn')) {
      ui.xrayTooltip = null;
      render();
      return;
    }

    // Phase 2: Band Morphing 5.0 / 6.5 / 8.0 Picker
    const bandPickBtn = target.closest('[data-band-pick]');
    if (bandPickBtn) {
      ui.sampleBand = bandPickBtn.getAttribute('data-band-pick');
      ui.xrayTooltip = null;
      render();
      return;
    }

    // Phase 2: Linearthinking S-V-O Toggle
    if (target.closest('#toggleLinearBtn')) {
      ui.linearMode = !ui.linearMode;
      if (ui.linearMode) {
        ui.xrayFilters = { ta: false, cc: false, lr: false, gra: false };
        ui.xrayTooltip = null;
      }
      render();
      return;
    }

    // Phase 2: Interactive Template Builder -> Send to Tab 6 Practice
    const sendOneBtn = target.closest('[data-send-tpl-practice]');
    if (sendOneBtn && ui.activeLessonId) {
      const idx = sendOneBtn.getAttribute('data-send-tpl-practice');
      const box = document.getElementById(`tplText_${idx}`);
      const assembled = extractEditedTemplateText(box);
      if (assembled) {
        const existing = (store.drafts[ui.activeLessonId] || '').trim();
        store.drafts[ui.activeLessonId] = existing ? `${existing}\n\n${assembled}` : assembled;
        saveStore();
        ui.activeSegment = 'practice';
        const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
        if (lesson) ui.linterResults = lintWritingDraft(store.drafts[ui.activeLessonId], lesson);
        recordMilestone(ui.activeLessonId, 'practice');
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('Đã ghép đoạn và đưa sang Chấm bài!');
      }
      return;
    }

    if (target.closest('#sendAllTplPracticeBtn') && ui.activeLessonId) {
      const allBoxes = Array.from(appMain.querySelectorAll('.template-text.formatted'));
      const fullDraft = allBoxes.map((b) => extractEditedTemplateText(b)).filter(Boolean).join('\n\n');
      if (fullDraft) {
        store.drafts[ui.activeLessonId] = fullDraft;
        saveStore();
        ui.activeSegment = 'practice';
        const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
        if (lesson) ui.linterResults = lintWritingDraft(fullDraft, lesson);
        recordMilestone(ui.activeLessonId, 'practice');
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('Đã ghép toàn bộ khung câu & chuyển sang Chấm bài!');
      }
      return;
    }

    if (target.closest('#nextSparkBtn')) {
      sparkOffset = (sparkOffset + 1) % DAILY_SPARKS.length;
      render();
      return;
    }

    // Home view mode switch (Roadmap vs 2-Second Lookup)
    const homeViewBtn = target.closest('[data-home-view]');
    if (homeViewBtn) {
      ui.homeView = homeViewBtn.getAttribute('data-home-view');
      render();
      return;
    }

    // Roadmap filter pills
    const rmFilterBtn = target.closest('[data-rm-filter]');
    if (rmFilterBtn) {
      ui.roadmapFilter = rmFilterBtn.getAttribute('data-rm-filter');
      render();
      return;
    }

    // Collapse / expand roadmap phase
    const phaseToggleBtn = target.closest('[data-toggle-phase]');
    if (phaseToggleBtn) {
      const pid = phaseToggleBtn.getAttribute('data-toggle-phase');
      ui.collapsedPhases[pid] = !ui.collapsedPhases[pid];
      render();
      return;
    }

    // Skill mastery bar click -> jump to Lookup filtered by skill
    const skillJumpBtn = target.closest('[data-skill-jump]');
    if (skillJumpBtn) {
      ui.homeView = 'lookup';
      ui.selectedCat = skillJumpBtn.getAttribute('data-skill-jump');
      render();
      return;
    }

    // Mark lesson as mastered toggle
    if (target.closest('#toggleMasterLessonBtn') && ui.activeLessonId) {
      const id = ui.activeLessonId;
      const idx = store.masteredLessons.indexOf(id);
      if (idx >= 0) {
        store.masteredLessons.splice(idx, 1);
        showToast('Đã bỏ đánh dấu nắm vững');
      } else {
        store.masteredLessons.push(id);
        store.progress[id] = { core: true, vocab: true, sample: true, practice: true };
        showToast('Tuyệt vời! Đã ghi nhận bạn nắm vững bài này (+1 trên Lộ trình)');
      }
      saveStore();
      render();
      return;
    }

    // 1. Category card click
    const catBtn = target.closest('[data-cat]');
    if (catBtn) {
      const cid = catBtn.getAttribute('data-cat');
      ui.selectedCat = ui.selectedCat === cid ? null : cid;
      render();
      return;
    }

    if (target.closest('#clearCatBtn')) {
      ui.selectedCat = null;
      render();
      return;
    }

    if (target.closest('#emptyClearSearch')) {
      searchInput.value = '';
      ui.searchQuery = '';
      searchClear.classList.add('hidden');
      render();
      return;
    }

    // 2. Open lesson
    const lessonBtn = target.closest('[data-open-lesson]');
    if (lessonBtn) {
      stopSpeech();
      stopExamTimer();
      ui.linterResults = null;
      ui.ltResult = null;
      ui.xrayMode = false;
      ui.xrayTooltip = null;
      ui.sampleBand = '6.5';
      ui.linearMode = false;
      ui.tab = 'library';
      ui.activeLessonId = lessonBtn.getAttribute('data-open-lesson');
      ui.activeSegment = 'core';
      navButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-tab') === 'library'));
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // 3. Back from detail
    if (target.closest('#detailBackBtn')) {
      stopSpeech();
      stopExamTimer();
      ui.linterResults = null;
      ui.ltResult = null;
      ui.activeLessonId = null;
      render();
      return;
    }

    // 4. Pin lesson
    if (target.closest('#pinLessonBtn') && ui.activeLessonId) {
      const id = ui.activeLessonId;
      const idx = store.pinned.indexOf(id);
      if (idx >= 0) {
        store.pinned.splice(idx, 1);
        showToast('Đã bỏ ghim bài học');
      } else {
        store.pinned.unshift(id);
        showToast('Đã ghim bài học vào Sổ tay');
      }
      saveStore();
      render();
      return;
    }

    // 5. Segmented tab inside lesson detail
    const segBtn = target.closest('[data-seg]');
    if (segBtn) {
      stopSpeech();
      stopExamTimer();
      ui.activeSegment = segBtn.getAttribute('data-seg');
      if (ui.activeLessonId && ['vocab', 'sample', 'practice'].includes(ui.activeSegment)) {
        recordMilestone(ui.activeLessonId, ui.activeSegment);
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 5b. X-Ray Mode toggle (2-pill switcher)
    const xrayBtn = target.closest('[data-xray-mode]');
    if (xrayBtn) {
      ui.xrayMode = xrayBtn.getAttribute('data-xray-mode') === 'on';
      render();
      return;
    }

    if (target.closest('#goToLibraryBtn')) {
      ui.tab = 'library';
      ui.activeLessonId = null;
      navButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-tab') === 'library'));
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // 5c. Guided Practice: Writing Mistake Checker, Buggy Sample Test, Interactive Spot-the-Trap
    if (target.closest('#loadBuggySampleBtn') && ui.activeLessonId) {
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
      const wp = WRITING_PROMPTS[ui.activeLessonId];
      if (wp && wp.buggySample) {
        store.drafts[ui.activeLessonId] = wp.buggySample;
        saveStore();
        ui.linterResults = lintWritingDraft(wp.buggySample, lesson);
        render();
        showToast('Đã chèn câu mẫu có lỗi & chạy kiểm tra!');
      }
      return;
    }

    const trapPickBtn = target.closest('[data-trap-pick]');
    if (trapPickBtn) {
      const key = trapPickBtn.getAttribute('data-trap-pick');
      const val = trapPickBtn.getAttribute('data-trap-val');
      ui.trapPicks[key] = val;
      if (ui.activeLessonId) recordMilestone(ui.activeLessonId, 'practice');
      render();
      return;
    }
    if (target.closest('#runLinterBtn') && ui.activeLessonId) {
      const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
      const ta = document.getElementById('practiceDraftInput');
      const text = ta ? ta.value : (store.drafts[ui.activeLessonId] || '');
      if (!text.trim()) {
        showToast('Hãy viết ít nhất 1 câu trước khi kiểm tra lỗi');
        return;
      }
      store.drafts[ui.activeLessonId] = text;
      saveStore();
      ui.linterResults = lintWritingDraft(text, lesson);
      render();
      return;
    }

    if (target.closest('#clearDraftBtn') && ui.activeLessonId) {
      store.drafts[ui.activeLessonId] = '';
      ui.linterResults = null;
      ui.ltResult = null;
      saveStore();
      render();
      showToast('Đã xóa bản nháp');
      return;
    }

    const startTimerBtn = target.closest('[data-start-timer]');
    if (startTimerBtn) {
      const sec = Number(startTimerBtn.getAttribute('data-start-timer'));
      const label = startTimerBtn.getAttribute('data-timer-label') || 'Đếm giờ';
      startExamTimer(sec, label);
      return;
    }

    if (target.closest('#stopTimerBtn')) {
      stopExamTimer();
      ui.examTimerSec = 0;
      render();
      return;
    }

    const trapBtn = target.closest('[data-toggle-trap]');
    if (trapBtn) {
      const idx = trapBtn.getAttribute('data-toggle-trap');
      const box = document.getElementById(`trapAns_${idx}`);
      if (box) {
        const isHidden = box.classList.toggle('hidden');
        trapBtn.textContent = isHidden ? 'Xem phân tích bẫy & đáp án' : 'Ẩn đáp án';
      }
      return;
    }

    if (target.closest('#openParaphraseHubBtn')) {
      stopSpeech();
      stopExamTimer();
      ui.tab = 'vocab';
      ui.vocabHubCat = 'paraphrase';
      ui.vocabHubQuery = '';
      navButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-tab') === 'vocab'));
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // 5d. Active Recall Flashcard Controls (Notebook)
    if (target.closest('#startFlashcardBtn')) {
      const source = store.savedVocab.length
        ? store.savedVocab.map((v) => ({ ...v }))
        : VOCAB_BANK.slice(0, 15).map((v) => ({ base: v.base, vi: v.vi, simple45: v.simple45, ex: v.ex }));
      ui.fcQueue = source;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      ui.flashcardActive = true;
      render();
      return;
    }

    if (target.closest('#fcFlipBtn')) {
      ui.fcFlipped = true;
      render();
      return;
    }

    if (target.closest('#fcAgainBtn')) {
      const curr = ui.fcQueue[ui.fcIndex];
      if (curr) ui.fcQueue.push(curr);
      ui.fcIndex += 1;
      ui.fcFlipped = false;
      render();
      return;
    }

    if (target.closest('#fcKnowBtn')) {
      const curr = ui.fcQueue[ui.fcIndex];
      if (curr && curr.base) {
        const key = curr.base.toLowerCase();
        if (!store.mastered.includes(key)) {
          store.mastered.push(key);
          saveStore();
        }
      }
      if (ui.fcIndex + 1 >= ui.fcQueue.length) {
        ui.flashcardActive = false;
        showToast('Xuất sắc! Bạn đã hoàn thành phiên ôn tập Flashcard!');
      } else {
        ui.fcIndex += 1;
        ui.fcFlipped = false;
      }
      render();
      return;
    }

    if (target.closest('#fcExitBtn')) {
      ui.flashcardActive = false;
      render();
      return;
    }

    // 6. Copy template block & Copy All Templates
    if (target.closest('#copyAllTplBtn') && ui.activeLessonId) {
      const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
      if (lesson && lesson.templates.length) {
        const allText = lesson.templates.map((t) => `${t.part}\n${t.text}`).join('\n\n');
        copyText(allText, 'Đã sao chép toàn bộ dàn ý!');
      }
      return;
    }

    const copyTplBtn = target.closest('[data-copy-tpl]');
    if (copyTplBtn && ui.activeLessonId) {
      const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
      const idx = Number(copyTplBtn.getAttribute('data-copy-tpl'));
      if (lesson && lesson.templates[idx]) {
        copyText(lesson.templates[idx].text, 'Đã sao chép khung câu!');
      }
      return;
    }

    // 6b. Drill Mode toggle & Tap-to-Reveal
    const drillBtn = target.closest('[data-drill]');
    if (drillBtn) {
      ui.drillMode = drillBtn.getAttribute('data-drill');
      render();
      return;
    }

    const revealEl = target.closest('[data-reveal]');
    if (revealEl) {
      revealEl.classList.toggle('revealed');
      return;
    }

    // 6c. Quick Speak & Quick Save on Upgrades / Collocations
    const quickSpeak = target.closest('[data-quick-speak]');
    if (quickSpeak) {
      const phrase = quickSpeak.getAttribute('data-quick-speak').replace(/\s*\([^)]*\)/g, '');
      speakText(phrase, 0.92, ui.voiceGender);
      showToast(`Đang đọc: "${phrase}"`);
      return;
    }

    const quickSave = target.closest('[data-quick-save]');
    if (quickSave) {
      const base = quickSave.getAttribute('data-quick-save');
      const vi = quickSave.getAttribute('data-quick-vi') || '';
      const simple45 = quickSave.getAttribute('data-quick-simple') || '';
      const ex = quickSave.getAttribute('data-quick-ex') || '';
      if (isTermSaved(base)) {
        removeVocabEntry(base).then((removed) => {
          render();
          if (removed) showToast(`Đã bỏ lưu "${removed.base}"`, () => { saveVocabEntry(removed).then(() => render()); });
        });
      } else {
        saveVocabEntry({ base, vi, simple45, ex }).then(() => {
          render();
          showToast(`Đã lưu "${base}" vào hàng đợi FSRS!`);
        });
      }
      return;
    }

    // 6d. Vocab Hub category filter
    const vhCat = target.closest('[data-vh-cat]');
    if (vhCat) {
      ui.vocabHubCat = vhCat.getAttribute('data-vh-cat');
      render();
      return;
    }

    // 7. Vocab word click (curated or custom scanned -> Live API auto-lookup)
    const vocabHit = target.closest('.vocab-hit');
    if (vocabHit) {
      const key = vocabHit.getAttribute('data-vocab-key');
      const customWord = vocabHit.getAttribute('data-vocab-custom');
      const cefr = vocabHit.getAttribute('data-cefr') || '';
      if (key && vocabLookup.has(key)) {
        openVocabSheet(vocabLookup.get(key));
      } else if (customWord) {
        openLiveVocabWord(customWord, cefr);
      }
      return;
    }

    // 7b. Live API actions across all 5 tabs
    const lookupChip = target.closest('[data-lookup-chip]');
    if (lookupChip) {
      const phrase = lookupChip.getAttribute('data-lookup-chip');
      openLiveVocabWord(phrase, '');
      return;
    }

    // Tab 1 (Lesson Tab 6): LanguageTool Deep Grammar Check
    if (target.closest('#runLtBtn') && ui.activeLessonId) {
      const ta = document.getElementById('practiceDraftInput');
      const text = ta ? ta.value : (store.drafts[ui.activeLessonId] || '');
      if (!text.trim()) {
        showToast('Hãy viết ít nhất 1 câu tiếng Anh trước khi chấm LanguageTool');
        return;
      }
      store.drafts[ui.activeLessonId] = text;
      saveStore();
      if (!LIVE_API) {
        showToast('Module Live API chưa sẵn sàng');
        return;
      }
      ui.ltLoading = true;
      render();
      LIVE_API.checkGrammarLT(text).then((res) => {
        ui.ltLoading = false;
        ui.ltResult = res;
        render();
      });
      return;
    }

    // Apply 1-tap LanguageTool fix directly into draft
    const ltFixBtn = target.closest('[data-lt-rep]');
    if (ltFixBtn && ui.activeLessonId && ui.ltResult && Array.isArray(ui.ltResult.matches)) {
      const idx = Number(ltFixBtn.getAttribute('data-lt-idx'));
      const rep = ltFixBtn.getAttribute('data-lt-rep');
      const match = ui.ltResult.matches[idx];
      const curr = store.drafts[ui.activeLessonId] || '';
      if (match && typeof match.offset === 'number') {
        const updated = curr.slice(0, match.offset) + rep + curr.slice(match.offset + match.length);
        store.drafts[ui.activeLessonId] = updated;
        saveStore();
        ui.ltResult = null;
        ui.linterResults = null;
        render();
        showToast(`Đã thay "${match.bad}" → "${rep}"`);
      }
      return;
    }

    // Tab 1 (Lesson Tab 3): Expand Lesson Collocations (Datamuse)
    const expLessonBtn = target.closest('#expandLessonCollocBtn');
    if (expLessonBtn && ui.activeLessonId && LIVE_API) {
      const kw = expLessonBtn.getAttribute('data-kw') || 'study';
      const lid = ui.activeLessonId;
      ui.lessonCollocLoading = true;
      render();
      LIVE_API.fetchCollocations(kw).then((dm) => {
        const phrases = [];
        (dm.adjForNoun || []).slice(0, 6).forEach((adj) => phrases.push(`${adj} ${kw}`));
        (dm.synonyms || []).slice(0, 4).forEach((s) => phrases.push(s));
        ui.lessonCollocLoading = false;
        ui.lessonCollocs[lid] = { keyword: kw, items: Array.from(new Set(phrases)) };
        if (!phrases.length) showToast('Không tải được Collocation (kiểm tra mạng)');
        render();
      });
      return;
    }

    // Tab 2 (Vocab Hub): Live Dictionary + Collocation Explorer
    if (target.closest('#runLiveDictBtn') && LIVE_API) {
      const query = ui.vocabHubQuery.trim();
      if (!query) return;
      ui.vocabLiveLoading = true;
      ui.vocabLiveError = '';
      render();
      LIVE_API.lookupWordFull(query).then((res) => {
        ui.vocabLiveLoading = false;
        if (!res) {
          ui.vocabLiveResult = null;
          ui.vocabLiveError = `Không tìm thấy "${query}" hoặc đang mất mạng. Hãy kiểm tra lại chính tả tiếng Anh.`;
        } else {
          ui.vocabLiveResult = res;
          ui.vocabLiveWord = query;
        }
        render();
      });
      return;
    }

    if (target.closest('#liveCardSpeakBtn') && ui.vocabLiveResult) {
      const lr = ui.vocabLiveResult;
      if (LIVE_API && lr.audio) {
        LIVE_API.playAudioUrl(lr.audio, () => speakText(lr.word, 0.92, ui.voiceGender));
      } else {
        speakText(lr.word, 0.92, ui.voiceGender);
      }
      return;
    }

    if (target.closest('#saveLiveCardBtn') && ui.vocabLiveResult) {
      const lr = ui.vocabLiveResult;
      if (isTermSaved(lr.word)) {
        removeVocabEntry(lr.word).then(() => {
          render();
          showToast(`Đã bỏ lưu "${lr.word}"`);
        });
      } else {
        saveVocabEntry({
          base: lr.word,
          ipa: lr.phonetic || '',
          band: lr.cefr || '6.0+',
          cefr: lr.cefr || '',
          isAWL: lr.isAWL,
          isACL: lr.isACL,
          vi: lr.vi || lr.definition || '',
          simple45: (lr.synonyms && lr.synonyms.slice(0, 3).join(' / ')) || 'Live Dictionary',
          ex: lr.example || lr.definition || '',
          audio: lr.audio || ''
        }).then(() => {
          render();
          showToast(`Đã lưu "${lr.word}" vào hàng đợi FSRS!`);
        });
      }
      return;
    }

    // Tab 3 (Scanner): Wikipedia Academic Reading loader (Random or Topic chip)
    const wikiBtn = target.closest('#loadWikiReadingBtn') || target.closest('[data-wiki-topic]');
    if (wikiBtn && LIVE_API) {
      const slug = wikiBtn.getAttribute('data-wiki-topic') || '';
      ui.scannerReadingLoading = true;
      render();
      LIVE_API.fetchAcademicReading(slug).then((article) => {
        ui.scannerReadingLoading = false;
        if (!article) {
          showToast('Không tải được bài Wikipedia (kiểm tra mạng)');
          render();
          return;
        }
        ui.scannerReadingMeta = article;
        ui.scannerInput = article.extract;
        const res = scanExternalText(article.extract);
        ui.scannerResultHtml = res.html;
        ui.scannerFoundCount = res.count;
        render();
        showToast(`Đã tải bài "${article.title}" (${res.count} từ khó)`);
      });
      return;
    }

    // Tab 4 (Ideas): Boost Collocations via Datamuse
    const boostIdeaBtn = target.closest('#boostIdeaCollocBtn');
    if (boostIdeaBtn && LIVE_API) {
      const tid = boostIdeaBtn.getAttribute('data-topic-id');
      const kw = IDEA_TOPIC_KEYWORDS[tid] || 'society';
      ui.ideaCollocLoading = true;
      render();
      LIVE_API.fetchCollocations(kw).then((dm) => {
        const phrases = [];
        (dm.adjForNoun || []).slice(0, 8).forEach((adj) => phrases.push(`${adj} ${kw}`));
        (dm.synonyms || []).slice(0, 4).forEach((s) => phrases.push(s));
        ui.ideaCollocLoading = false;
        ui.ideaLiveCollocs[tid] = Array.from(new Set(phrases));
        if (!phrases.length) showToast('Không tải được gợi ý từ Datamuse (kiểm tra mạng)');
        render();
      });
      return;
    }

    // Tab 5 (Notebook): Export Backup JSON (localStorage + Dexie snapshot) & Clear API Cache
    if (target.closest('#exportBackupBtn')) {
      (async () => {
        try {
          const dexieSnap = DB ? await DB.exportDexieSnapshot() : null;
          const payload = JSON.stringify({ exportedAt: new Date().toISOString(), app: 'ielts-core', store, dexie: dexieSnap }, null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `ielts-core-backup-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Đã xuất file sao lưu đầy đủ (.json)!');
        } catch (_) {
          showToast('Không thể xuất file sao lưu trên trình duyệt này');
        }
      })();
      return;
    }

    if (target.closest('#clearApiCacheBtn') && LIVE_API) {
      LIVE_API.clearCache();
      showToast('Đã xóa bộ nhớ đệm API offline');
      render();
      return;
    }

    // 8. Sample Audio Controls (respects active Band Morph text!)
    if (target.closest('#speakNormalBtn') || target.closest('#speakSlowBtn')) {
      const rate = target.closest('#speakSlowBtn') ? 0.85 : 1.0;
      const lesson = getAllLessons().find((l) => l.id === ui.activeLessonId);
      if (lesson) {
        const morphPack = BAND_MORPH_SAMPLES[lesson.id];
        const spokenText = (morphPack && morphPack[ui.sampleBand] && morphPack[ui.sampleBand].text) || lesson.sample.text;
        if (Array.isArray(lesson.sample.dialogue)) {
          speakDialogue(lesson.sample.dialogue, rate);
        } else {
          speakText(spokenText, rate, ui.voiceGender);
        }
      }
      return;
    }

    if (target.closest('#stopSpeakBtn')) {
      stopSpeech();
      showToast('Đã dừng đọc');
      return;
    }

    const voiceBtn = target.closest('[data-voice]');
    if (voiceBtn) {
      ui.voiceGender = voiceBtn.getAttribute('data-voice');
      render();
      showToast(ui.voiceGender === 'male' ? 'Đã chọn giọng Nam' : 'Đã chọn giọng Nữ');
      return;
    }

    // 9. Phase 3: Micro-Test 10m, Dictation Studio, WaveSurfer A-B Loop & Links Filter
    const startMtBtn = target.closest('[data-start-mt]');
    if (startMtBtn) {
      startMicroTest(startMtBtn.getAttribute('data-start-mt'));
      return;
    }
    if (target.closest('#closeMtBtn')) {
      stopSpeech();
      stopMtTimer();
      ui.mtActive = null;
      render();
      return;
    }
    const mtPaneBtn = target.closest('[data-mt-pane]');
    if (mtPaneBtn) {
      ui.mtPane = mtPaneBtn.getAttribute('data-mt-pane');
      render();
      return;
    }
    if (target.closest('#mtToggleHlBtn')) {
      ui.mtHighlightMode = !ui.mtHighlightMode;
      render();
      return;
    }
    if (target.closest('#mtHlSelectionBtn')) {
      const sel = window.getSelection && window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
        const range = sel.getRangeAt(0);
        const bodyEl = document.getElementById('mtPassageBody');
        if (bodyEl && bodyEl.contains(range.commonAncestorContainer)) {
          try {
            const mark = document.createElement('mark');
            mark.className = 'mt-user-mark';
            range.surroundContents(mark);
            sel.removeAllRanges();
            showToast('Đã bôi vàng đoạn chữ chọn!');
          } catch (_) {
            showToast('Hãy chọn trong cùng 1 câu hoặc bật "Bôi vàng (chạm câu)"!');
          }
        }
      } else {
        showToast('Hãy bôi đen 1 cụm từ trong bài đọc trước, hoặc bật chế độ chạm câu!');
      }
      return;
    }
    const mtSentEl = target.closest('[data-mt-sent]');
    if (mtSentEl && ui.mtHighlightMode) {
      const idx = Number(mtSentEl.getAttribute('data-mt-sent'));
      ui.mtHighlightedSents[idx] = !ui.mtHighlightedSents[idx];
      render();
      return;
    }
    const mtAnsBtn = target.closest('[data-mt-ans]');
    if (mtAnsBtn && !ui.mtSubmitted) {
      ui.mtAnswers[mtAnsBtn.getAttribute('data-mt-ans')] = mtAnsBtn.getAttribute('data-mt-val');
      render();
      return;
    }
    if (target.closest('#submitMtBtn')) {
      submitMicroTest();
      return;
    }
    if (target.closest('#restartMtBtn') && ui.mtActive) {
      startMicroTest(ui.mtActive.skill);
      return;
    }
    const mtEvBtn = target.closest('[data-mt-ev]');
    if (mtEvBtn) {
      const evIdx = Number(mtEvBtn.getAttribute('data-mt-ev'));
      ui.mtFocusEvIdx = evIdx;
      ui.mtPane = 'passage';
      ui.mtShowTranscript = true;
      render();
      requestAnimationFrame(() => {
        const el = document.getElementById(`mtSent_${evIdx}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }
    if (target.closest('#mtPlayAudio10') && ui.mtActive) {
      speakText(ui.mtActive.sentences.join(' '), 1.0, ui.voiceGender);
      return;
    }
    if (target.closest('#mtPlayAudio085') && ui.mtActive) {
      speakText(ui.mtActive.sentences.join(' '), 0.85, ui.voiceGender);
      return;
    }
    if (target.closest('#mtStopAudio')) {
      stopSpeech();
      return;
    }
    if (target.closest('#mtToggleScript')) {
      ui.mtShowTranscript = !ui.mtShowTranscript;
      render();
      return;
    }

    // Dictation Studio handlers
    if (target.closest('#playDicBtn') && DICTATION_SETS.length) {
      const curr = DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length];
      speakText(curr.text, ui.dicRate, ui.voiceGender);
      return;
    }
    const dicRateBtn = target.closest('[data-dic-rate]');
    if (dicRateBtn) {
      ui.dicRate = Number(dicRateBtn.getAttribute('data-dic-rate')) || 1.0;
      render();
      return;
    }
    if (target.closest('#checkDicBtn') && DICTATION_SETS.length) {
      const curr = DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length];
      const ta = document.getElementById('dictationInput');
      const typed = (ta ? ta.value : ui.dicInput || '').trim();
      if (!typed) {
        showToast('Hãy gõ những gì bạn nghe được trước khi chấm!');
        return;
      }
      ui.dicInput = typed;
      ui.dicResult = computeDictationDiff(curr.text, typed);
      if (DB && DB.isAvailable) {
        DB.logTestSession({ skill: 'listening', mode: 'dictation', rawScore: ui.dicResult.pct, band: `${ui.dicResult.pct}%` });
        if (ui.dicResult.endingAlerts.length) {
          DB.logMistake({
            skill: 'listening',
            category: 'Thiếu âm cuối -s/-ed',
            lessonId: ui.activeLessonId || 'dictation',
            original: typed.slice(0, 100),
            fix: ui.dicResult.endingAlerts.join(', '),
            rule: `Dictation thiếu âm cuối -s/-ed ở: ${ui.dicResult.endingAlerts.join(', ')}`
          });
        }
      }
      render();
      return;
    }
    if (target.closest('#revealDicBtn') && DICTATION_SETS.length) {
      const curr = DICTATION_SETS[ui.dicIdx % DICTATION_SETS.length];
      ui.dicResult = computeDictationDiff(curr.text, curr.text);
      ui.dicInput = curr.text;
      render();
      return;
    }
    if (target.closest('#nextDicBtn') && DICTATION_SETS.length) {
      ui.dicIdx = (ui.dicIdx + 1) % DICTATION_SETS.length;
      ui.dicInput = '';
      ui.dicResult = null;
      render();
      return;
    }

    // Official Practice Links skill filter
    const linksFBtn = target.closest('[data-links-filter]');
    if (linksFBtn) {
      ui.linksFilter = linksFBtn.getAttribute('data-links-filter');
      render();
      return;
    }

    // WaveSurfer & MP3 Seek / A-B Loop / Speed
    if (target.closest('#wsPlayToggleBtn')) {
      if (wsInstance) wsInstance.playPause();
      else {
        const audio = document.getElementById('localAudioEl');
        if (audio) audio.paused ? audio.play() : audio.pause();
      }
      return;
    }
    if (target.closest('#seekBack3')) {
      if (wsInstance) wsInstance.setTime(Math.max(0, wsInstance.getCurrentTime() - 3));
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.currentTime = Math.max(0, audio.currentTime - 3);
      return;
    }
    if (target.closest('#seekBack5')) {
      if (wsInstance) wsInstance.setTime(Math.max(0, wsInstance.getCurrentTime() - 5));
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5);
      return;
    }
    if (target.closest('#seekFwd5')) {
      if (wsInstance) wsInstance.setTime(Math.min(wsInstance.getDuration() || 9999, wsInstance.getCurrentTime() + 5));
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.currentTime = Math.min(audio.duration || audio.currentTime + 5, audio.currentTime + 5);
      return;
    }
    if (target.closest('#wsSetABtn')) {
      const t = wsInstance ? wsInstance.getCurrentTime() : ((document.getElementById('localAudioEl') || {}).currentTime || 0);
      ui.wsLoopA = t;
      showToast(`Đã đặt điểm lặp A tại ${t.toFixed(1)}s`);
      render();
      return;
    }
    if (target.closest('#wsSetBBtn')) {
      const t = wsInstance ? wsInstance.getCurrentTime() : ((document.getElementById('localAudioEl') || {}).currentTime || 0);
      ui.wsLoopB = t;
      showToast(`Đã đặt điểm lặp B tại ${t.toFixed(1)}s — đang lặp A–B!`);
      render();
      return;
    }
    if (target.closest('#wsClearLoopBtn')) {
      ui.wsLoopA = null;
      ui.wsLoopB = null;
      showToast('Đã tắt lặp đoạn A–B');
      render();
      return;
    }
    const rateBtn = target.closest('[data-mp3-rate]');
    if (rateBtn) {
      const r = Number(rateBtn.getAttribute('data-mp3-rate'));
      ui.wsRate = r;
      if (wsInstance) wsInstance.setPlaybackRate(r);
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.playbackRate = r;
      showToast(`Tốc độ phát: ${r}x`);
      render();
      return;
    }

    // 10. Speaking Recorder
    if (target.closest('#startRecBtn')) {
      startRecording();
      return;
    }
    if (target.closest('#stopRecBtn')) {
      stopRecording();
      return;
    }

    // 11. Scanner actions
    if (target.closest('#runScanBtn')) {
      const ta = document.getElementById('scannerInput');
      ui.scannerInput = ta ? ta.value.trim() : '';
      if (!ui.scannerInput) {
        showToast('Hãy dán một đoạn tiếng Anh trước khi quét');
        return;
      }
      const res = scanExternalText(ui.scannerInput);
      ui.scannerResultHtml = res.html;
      ui.scannerFoundCount = res.count;
      render();
      return;
    }
    if (target.closest('#loadSampleScanBtn')) {
      ui.scannerInput = SCANNER_PRESET;
      const res = scanExternalText(ui.scannerInput);
      ui.scannerResultHtml = res.html;
      ui.scannerFoundCount = res.count;
      render();
      return;
    }
    if (target.closest('#clearScanBtn')) {
      ui.scannerInput = '';
      ui.scannerResultHtml = '';
      ui.scannerFoundCount = 0;
      render();
      return;
    }
    if (target.closest('#speakScannedBtn') && ui.scannerInput) {
      speakText(ui.scannerInput, 0.95, ui.voiceGender);
      return;
    }

    // 12. Idea Assistant
    const topicBtn = target.closest('[data-idea-topic]');
    if (topicBtn) {
      ui.activeIdeaTopic = topicBtn.getAttribute('data-idea-topic');
      render();
      return;
    }
    const collocBtn = target.closest('[data-speak-colloc]');
    if (collocBtn) {
      const phrase = collocBtn.getAttribute('data-speak-colloc');
      speakText(phrase, 0.92, ui.voiceGender);
      showToast(`Đang đọc: "${phrase}"`);
      return;
    }

    // 13. Notebook tabs, FSRS 4-Mode Review Studio & vocab actions
    const nbBtn = target.closest('[data-nb-tab]');
    if (nbBtn) {
      stopSprintTimer();
      ui.reviewMode = null;
      ui.activeNotebookTab = nbBtn.getAttribute('data-nb-tab');
      render();
      return;
    }

    const startRevBtn = target.closest('[data-start-review]');
    if (startRevBtn) {
      startReviewMode(startRevBtn.getAttribute('data-start-review'));
      return;
    }

    if (target.closest('#reviewCheckBtn')) {
      const inp = document.getElementById('reviewClozeInput');
      const userVal = (inp ? inp.value : ui.reviewInput || '').trim();
      const curr = ui.reviewQueue[ui.reviewIdx];
      const expected = String((curr && (curr.word || curr.base)) || '').trim().toLowerCase();
      ui.reviewInput = userVal;
      ui.reviewCheckState = userVal.toLowerCase() === expected ? 'ok' : 'wrong';
      ui.reviewRevealed = true;
      render();
      return;
    }

    if (target.closest('#reviewRevealBtn')) {
      ui.reviewRevealed = true;
      render();
      return;
    }

    const shadowPlayBtn = target.closest('[data-shadow-play]');
    if (shadowPlayBtn && ui.reviewQueue[ui.reviewIdx]) {
      const rate = Number(shadowPlayBtn.getAttribute('data-shadow-play')) || 1.0;
      const card = ui.reviewQueue[ui.reviewIdx];
      const sentence = card.ex && card.ex.length > 12 ? card.ex : (card.word || card.base);
      if (rate === 1.0 && card.audio && !card.ex && LIVE_API) {
        LIVE_API.playAudioUrl(card.audio, () => speakText(sentence, rate, ui.voiceGender));
      } else {
        speakText(sentence, rate, ui.voiceGender);
      }
      return;
    }

    const fsrsRateBtn = target.closest('[data-fsrs-rate]');
    if (fsrsRateBtn && ui.reviewQueue[ui.reviewIdx]) {
      const rating = Number(fsrsRateBtn.getAttribute('data-fsrs-rate')) || 3;
      const curr = ui.reviewQueue[ui.reviewIdx];
      (async () => {
        if (DB && curr && curr.id) {
          await DB.reviewCard(curr.id, rating);
          await refreshDbCards(false);
        }
        if (rating === 1) {
          // Re-queue forgotten card at the end of current session
          ui.reviewQueue.push(curr);
        }
        if (ui.reviewIdx + 1 >= ui.reviewQueue.length) {
          ui.reviewMode = null;
          ui.reviewRevealed = false;
          if (DB) await DB.logTestSession({ skill: 'vocab', mode: 'fsrs-review', rawScore: ui.reviewQueue.length, band: 'Done' });
          showToast('Tuyệt vời! Bạn đã hoàn thành phiên ôn tập FSRS!');
        } else {
          ui.reviewIdx += 1;
          ui.reviewRevealed = false;
          ui.reviewInput = '';
          ui.reviewCheckState = '';
        }
        render();
      })();
      return;
    }

    if (target.closest('#reviewExitBtn')) {
      stopSpeech();
      stopSprintTimer();
      ui.reviewMode = null;
      render();
      return;
    }

    if (target.closest('#sprintRestartBtn')) {
      startReviewMode('sprint');
      return;
    }

    const sprintLeft = target.closest('[data-sprint-left]');
    if (sprintLeft && !ui.sprintDone) {
      ui.sprintLeftPick = Number(sprintLeft.getAttribute('data-sprint-left'));
      render();
      return;
    }

    const sprintRight = target.closest('[data-sprint-right]');
    if (sprintRight && !ui.sprintDone) {
      const rightId = Number(sprintRight.getAttribute('data-sprint-right'));
      if (ui.sprintLeftPick === null) {
        showToast('Hãy chọn 1 cụm ở cột Câu hỏi bên trái trước!');
        return;
      }
      if (ui.sprintLeftPick === rightId) {
        ui.sprintMatched.push(rightId);
        ui.sprintLeftPick = null;
        if (ui.sprintMatched.length >= ui.sprintPairs.length) {
          stopSprintTimer();
          ui.sprintDone = true;
          if (DB) DB.logTestSession({ skill: 'reading', mode: 'paraphrase-sprint', rawScore: 6, band: '6/6' });
          showToast('Xuất sắc! Bạn đã ghép xong 6/6 cặp Paraphrase!');
        }
      } else {
        ui.sprintMistakes += 1;
        ui.sprintLeftPick = null;
        showToast('Chưa khớp — thử cặp khác nhé!');
      }
      render();
      return;
    }

    const speakSaved = target.closest('[data-speak-saved]');
    if (speakSaved) {
      const w = speakSaved.getAttribute('data-speak-saved');
      const matchCard = (ui.dbCards || []).find((c) => (c.word || '').toLowerCase() === w.toLowerCase());
      if (LIVE_API && matchCard && matchCard.audio) {
        LIVE_API.playAudioUrl(matchCard.audio, () => speakText(w, 0.92, ui.voiceGender));
      } else {
        speakText(w, 0.92, ui.voiceGender);
      }
      return;
    }
    const delSavedWord = target.closest('[data-del-saved-word]');
    if (delSavedWord) {
      const w = delSavedWord.getAttribute('data-del-saved-word');
      removeVocabEntry(w).then((removed) => {
        render();
        if (removed) {
          showToast(`Đã xóa "${removed.base}"`, () => {
            saveVocabEntry(removed).then(() => render());
          });
        }
      });
      return;
    }
  });

  // Delegated Input / Change Listeners (Notes, Vocab Hub Search, Checklist & MP3 upload)
  appMain.addEventListener('input', (e) => {
    if (e.target.id === 'lessonNoteInput' && ui.activeLessonId) {
      store.notes[ui.activeLessonId] = e.target.value;
      saveStore();
    } else if (e.target.id === 'practiceDraftInput' && ui.activeLessonId) {
      const val = e.target.value;
      store.drafts[ui.activeLessonId] = val;
      saveStore();
      const wc = val.trim() ? val.trim().split(/\s+/).length : 0;
      const wcEl = document.getElementById('draftWordCount');
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
      const targetWc = lesson && lesson.category === 'wt1' ? 150 : 250;
      if (wcEl) wcEl.innerHTML = `<strong>${wc}</strong> từ (mục tiêu cả bài: ${targetWc}+ từ)`;
    } else if (e.target.id === 'bandRangeSlider') {
      const vals = ['5.0', '6.5', '8.0'];
      ui.sampleBand = vals[Number(e.target.value)] || '6.5';
      ui.xrayTooltip = null;
      render();
    } else if (e.target.classList && e.target.classList.contains('tpl-slot')) {
      const ph = e.target.getAttribute('data-placeholder') || '';
      const val = e.target.textContent.trim();
      e.target.classList.toggle('filled', val.length > 0 && val !== ph);
    } else if (e.target.id === 'dictationInput') {
      ui.dicInput = e.target.value;
    } else if (e.target.id === 'speakTranscriptInput') {
      ui.speakTranscript = e.target.value;
    } else if (e.target.id === 'scannerInput') {
      ui.scannerInput = e.target.value;
    } else if (e.target.id === 'vocabHubSearch') {
      const pos = e.target.selectionStart;
      ui.vocabHubQuery = e.target.value;
      render();
      const el = document.getElementById('vocabHubSearch');
      if (el) {
        el.focus();
        if (typeof pos === 'number') el.setSelectionRange(pos, pos);
      }
    }
  });

  appMain.addEventListener('change', (e) => {
    if (e.target.matches('[data-pron-chk]')) {
      const k = e.target.getAttribute('data-pron-chk');
      ui.speakPronChecks[k] = Boolean(e.target.checked);
      render();
      return;
    }
    if (e.target.matches('[data-check-idx]') && ui.activeLessonId) {
      const idx = Number(e.target.getAttribute('data-check-idx'));
      const arr = Array.isArray(store.checks[ui.activeLessonId]) ? store.checks[ui.activeLessonId] : [];
      if (e.target.checked && !arr.includes(idx)) arr.push(idx);
      else if (!e.target.checked) {
        const p = arr.indexOf(idx);
        if (p >= 0) arr.splice(p, 1);
      }
      store.checks[ui.activeLessonId] = arr;
      if (arr.length > 0) recordMilestone(ui.activeLessonId, 'core');
      saveStore();
      render();
      return;
    }
    if (e.target.id === 'importBackupInput' && e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const incoming = parsed && parsed.store ? parsed.store : parsed;
          if (!incoming || typeof incoming !== 'object') throw new Error('invalid');
          store = Object.assign({}, store, {
            theme: incoming.theme || store.theme,
            pinned: Array.isArray(incoming.pinned) ? incoming.pinned : store.pinned,
            savedVocab: Array.isArray(incoming.savedVocab) ? incoming.savedVocab : store.savedVocab,
            notes: incoming.notes && typeof incoming.notes === 'object' ? incoming.notes : store.notes,
            checks: incoming.checks && typeof incoming.checks === 'object' ? incoming.checks : store.checks,
            drafts: incoming.drafts && typeof incoming.drafts === 'object' ? incoming.drafts : store.drafts,
            mastered: Array.isArray(incoming.mastered) ? incoming.mastered : store.mastered,
            progress: incoming.progress && typeof incoming.progress === 'object' ? incoming.progress : store.progress,
            masteredLessons: Array.isArray(incoming.masteredLessons) ? incoming.masteredLessons : store.masteredLessons,
            streak: Number(incoming.streak) || store.streak
          });
          saveStore();
          applyTheme();
          if (DB && parsed && parsed.dexie) {
            DB.importDexieSnapshot(parsed.dexie).then(() => refreshDbCards(true));
          } else {
            render();
          }
          showToast(`Đã khôi phục dữ liệu (${store.savedVocab.length} từ, ${store.pinned.length} bài ghim)!`);
        } catch (_) {
          showToast('File sao lưu không hợp lệ (.json)');
        }
      };
      reader.readAsText(file);
      return;
    }
    if (e.target.id === 'mp3FileInput' && e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (ui.mp3Url) URL.revokeObjectURL(ui.mp3Url);
      ui.mp3Url = URL.createObjectURL(file);
      ui.mp3Name = file.name;
      render();
      showToast(`Đã tải file: ${file.name}`);
    }
  });

  // =========================================================================
  // 11. BOOTSTRAP, DEXIE MIGRATION & SERVICE WORKER
  // =========================================================================
  updateStreak();
  applyTheme();
  updateNotebookBadge();
  render();

  if (DB && DB.isAvailable) {
    DB.initAndMigrate(store).then(async () => {
      ui.customLessons = await DB.getAllCustomLessons();
      rebuildLessonSearchIndex();
      await refreshDbCards(true);
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
