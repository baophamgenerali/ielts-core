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
    LEARNING_OBJECTIVES = {}
  } = window.IELTS_PEDAGOGY || {};
  const LIVE_API = window.IELTS_LIVE_API || null;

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
      badge: 'British Council • Computer IELTS',
      title: 'IELTS Familiarisation Test (Giao diện thi máy thật)',
      desc: 'Trải nghiệm đúng giao diện phòng thi IELTS trên máy tính chính thức.',
      url: 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test',
      skills: ['reading', 'listening']
    },
    {
      badge: 'IDP Official • 75 Free Tests',
      title: 'IDP 75 Free IELTS Practice Tests (All Skills)',
      desc: 'Kho 75 đề luyện tập miễn phí chính thức từ IDP cho đủ 4 kỹ năng.',
      url: 'https://ielts.idp.com/prepare/all-test-types/all-skills/practice-test',
      skills: ['reading', 'listening']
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
    'housing': 'housing'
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
          streak: Number(parsed.streak) || 1,
          lastVisit: parsed.lastVisit || ''
        };
      }
    } catch (_) {}
    return { theme: 'light', pinned: [], savedVocab: [], notes: {}, checks: {}, drafts: {}, mastered: [], progress: {}, masteredLessons: [], streak: 1, lastVisit: '' };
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
    activeIdeaTopic: IDEA_TOPICS[0].id,
    activeNotebookTab: 'pinned', // pinned | vocab | notes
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

    // Step 2: Oxford 5000 CEFR B2/C1 detection (if loaded) + heuristic fallback for Band 6.0+ words
    processed = processed.replace(/\b([A-Za-z]{5,})\b/g, (word) => {
      if (word.startsWith('__VTOK_')) return word;
      const lower = word.toLowerCase();
      if (BASIC_WORDS_45.has(lower)) return word;
      if (LIVE_API && LIVE_API.isBasicCEFR(lower)) return word;

      const cefr = LIVE_API ? LIVE_API.getWordCEFR(lower) : '';
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2') {
        foundSet.add(lower);
        return `<button type="button" class="vocab-hit" data-vocab-custom="${escHtml(word)}" data-cefr="${cefr}">${word}</button>`;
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
    sheetVocabWord.textContent = vocabObj.base || vocabObj.w;
    sheetVocabIpa.textContent = [vocabObj.ipa, vocabObj.pos ? `(${vocabObj.pos})` : ''].filter(Boolean).join('  ');
    sheetVocabBand.textContent = vocabObj.cefr ? `${vocabObj.cefr} • Band ${vocabObj.band || '6.0+'}` : `Band ${vocabObj.band || '6.0+'}`;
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

    const isSaved = store.savedVocab.some((v) => v.base.toLowerCase() === (vocabObj.base || vocabObj.w).toLowerCase());
    sheetSaveLabel.textContent = isSaved ? 'Đã lưu trong sổ tay' : 'Lưu vào sổ tay';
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

  sheetSaveBtn.addEventListener('click', () => {
    if (!ui.activeVocab) return;
    const key = (ui.activeVocab.base || ui.activeVocab.w).toLowerCase();
    const idx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === key);
    if (idx >= 0) {
      const removed = store.savedVocab.splice(idx, 1)[0];
      saveStore();
      sheetSaveLabel.textContent = 'Lưu vào sổ tay';
      sheetSaveBtn.classList.add('primary');
      showToast(`Đã bỏ lưu "${removed.base}"`, () => {
        store.savedVocab.unshift(removed);
        saveStore();
        if (ui.tab === 'notebook') render();
      });
    } else {
      store.savedVocab.unshift({
        base: ui.activeVocab.base || ui.activeVocab.w,
        ipa: ui.activeVocab.ipa || '',
        band: ui.activeVocab.band || '6.0+',
        vi: ui.activeVocab.vi,
        simple45: ui.activeVocab.simple45,
        ex: ui.activeVocab.ex
      });
      saveStore();
      sheetSaveLabel.textContent = 'Đã lưu trong sổ tay';
      sheetSaveBtn.classList.remove('primary');
      showToast(`Đã lưu "${ui.activeVocab.base || ui.activeVocab.w}" vào sổ tay`);
    }
    if (ui.tab === 'notebook') render();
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
    showToast(`Giao diện: ${next.label}`);
  });

  function updateNotebookBadge() {
    const total = store.pinned.length + store.savedVocab.length;
    if (total > 0) {
      notebookBadge.textContent = total > 99 ? '99+' : String(total);
      notebookBadge.classList.remove('hidden');
    } else {
      notebookBadge.classList.add('hidden');
    }
  }

  // =========================================================================
  // 7. SEARCH & NAVIGATION
  // =========================================================================
  function getCategory(id) {
    return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  }

  function filterLessons() {
    const q = normalizeText(ui.searchQuery);
    return LESSONS.filter((lesson) => {
      if (ui.selectedCat && lesson.category !== ui.selectedCat) return false;
      if (!q) return true;
      const hay = normalizeText([
        lesson.title,
        lesson.subtitle,
        lesson.badge,
        lesson.keywords.join(' '),
        lesson.core.essence
      ].join(' '));
      return q.split(/\s+/).every((part) => hay.includes(part));
    });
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

      // Default line: highlight [placeholders] as soft dashed pills
      let bodyHtml = escHtml(trimmed).replace(/\[([^\]]+)\]/g, '<span class="tpl-slot">$1</span>');
      return `<div class="tpl-line">${leadBadge}<span class="tpl-line-body">${bodyHtml}</span></div>`;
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

  // --- VIEW A: LIBRARY HOME (VISUAL ROADMAP + 2-SECOND LOOKUP) ---
  function renderLibraryHome() {
    const q = ui.searchQuery.trim();
    const matches = filterLessons();
    const rm = getRoadmapData();

    let html = '';

    if (!q) {
      // Top Home Mode Switcher: Lộ trình học | Tra cứu 2 giây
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
      `;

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

        appMain.innerHTML = html;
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
          : `<span class="section-meta">${matches.length} bài</span>`
        }
      </div>
    `;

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

    appMain.innerHTML = html;
  }

  // --- VIEW B: LESSON DETAIL (PEDAGOGICAL MICRO-CARDS + 4-STEP MASTERY) ---
  function renderLessonDetail(lessonId) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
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
      segHtml = `
        <div class="tpl-legend-bar">
          <span class="tpl-legend-hint">Chữ đen = khung giữ nguyên • <span class="tpl-slot">ô nét đứt</span> = chỗ tự điền</span>
          <button type="button" class="copy-btn" id="copyAllTplBtn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            Chép hết
          </button>
        </div>
      ` + lesson.templates.map((tpl, idx) => `
        <div class="template-card">
          <div class="template-head">
            <h3 class="template-part">${escHtml(tpl.part)}</h3>
            <button type="button" class="copy-btn" data-copy-tpl="${idx}" aria-label="Sao chép khung ${escHtml(tpl.part)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Sao chép
            </button>
          </div>
          <div class="template-text formatted">${formatTemplateText(tpl.text)}</div>
          <p class="template-note">${formatInlineTerms(tpl.note)}</p>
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
      const hasDialogue = Array.isArray(lesson.sample.dialogue);
      const visual = VISUALS[lesson.id];
      const xrayBlocks = ANNOTATED_SAMPLES[lesson.id];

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
          ${xrayBlocks ? `
            <div class="sample-mode-switch" role="tablist" aria-label="Chế độ đọc bài mẫu">
              <button type="button" role="tab" aria-selected="${!ui.xrayMode}" class="sample-mode-btn ${!ui.xrayMode ? 'active' : ''}" data-xray-mode="off">Đọc theo đoạn</button>
              <button type="button" role="tab" aria-selected="${ui.xrayMode}" class="sample-mode-btn ${ui.xrayMode ? 'active' : ''}" data-xray-mode="on">Giải phẫu X-Ray</button>
            </div>
          ` : ''}
          <div class="vocab-hint-bar">
            <span>Chạm vào các <strong style="color:var(--vocab-text);border-bottom:2px dashed var(--vocab-underline);">từ gạch chân</strong> (Band 5.5–6.5+) để xem nghĩa, từ dễ 4.5 & phát âm.</span>
          </div>
          ${ui.xrayMode && xrayBlocks ? `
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
            <div class="sample-text">${formatSampleParagraphs(lesson.sample.text)}</div>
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

      // Listening MP3 Local Player with -5s seek
      if (isListening) {
        segHtml += `
          <div class="studio-card">
            <h3 class="card-title">Luyện nghe file MP3 từ điện thoại</h3>
            <p class="section-meta" style="margin:0 0 10px;">Mở file audio giáo trình trên máy, hỗ trợ tua lùi 5 giây để nghe lại bẫy distractors.</p>
            <label class="pill-btn" for="mp3FileInput" style="display:inline-flex;cursor:pointer;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>${ui.mp3Name ? escHtml(ui.mp3Name) : 'Chọn file MP3 / M4A'}</span>
            </label>
            <input id="mp3FileInput" type="file" accept="audio/*" class="sr-only">
            ${ui.mp3Url ? `
              <audio id="localAudioEl" class="audio-native" controls src="${ui.mp3Url}"></audio>
              <div class="mp3-controls">
                <button type="button" class="pill-btn" id="seekBack5">-5 giây</button>
                <button type="button" class="pill-btn" id="seekFwd5">+5 giây</button>
                <button type="button" class="pill-btn" data-mp3-rate="0.85">0.85x</button>
                <button type="button" class="pill-btn" data-mp3-rate="1.0">1.0x</button>
              </div>
            ` : ''}
          </div>
        `;
      }

      // Speaking Voice Recorder
      if (isSpeaking) {
        segHtml += `
          <div class="studio-card">
            <h3 class="card-title">Ghi âm giọng nói & Nghe lại tại chỗ</h3>
            <div class="recorder-status">
              <span class="rec-dot ${ui.isRecording ? 'recording' : ''}"></span>
              <span id="recStatusText">${ui.isRecording ? `Đang ghi âm... ${formatSec(ui.recSeconds)}` : (ui.recUrl ? 'Đã ghi âm xong — bấm Play để nghe lại âm cuối!' : 'Bấm Bắt đầu để nói thử câu trả lời của bạn.')}</span>
            </div>
            <div class="mp3-controls">
              ${!ui.isRecording
                ? `<button type="button" class="pill-btn primary" id="startRecBtn">Bắt đầu ghi âm</button>`
                : `<button type="button" class="pill-btn danger" id="stopRecBtn">Dừng ghi âm</button>`
              }
            </div>
            ${ui.recUrl ? `<audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}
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
    `;

    // Auto-scroll active tab into view so tabs 4, 5, 6 are always clearly visible
    requestAnimationFrame(() => {
      const activeTabEl = appMain.querySelector('.detail-tab.active');
      if (activeTabEl) {
        activeTabEl.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' });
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

  function renderPracticeSection(lesson) {
    const isWriting = lesson.category === 'wt1' || lesson.category === 'wt2';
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
            <button type="button" class="pill-btn primary" id="runLinterBtn">Kiểm tra lỗi nhanh</button>
            <button type="button" class="pill-btn" id="runLtBtn" ${ui.ltLoading ? 'disabled' : ''}>${ui.ltLoading ? 'Đang chấm...' : 'Chấm Ngữ pháp sâu (LanguageTool)'}</button>
            ${wp ? `<button type="button" class="pill-btn" id="loadBuggySampleBtn">Thử câu mẫu có lỗi</button>` : ''}
            ${draft ? `<button type="button" class="pill-btn" id="clearDraftBtn">Xóa nháp</button>` : ''}
          </div>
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

    // 2. SPEAKING TIMED EXAM STUDIO
    if (isSpeaking) {
      const sp = SPEAKING_PROMPTS[lesson.id];
      html += `
        <div class="card">
          <h3 class="card-title">${escHtml(sp ? sp.title : 'Phòng Tập Nói Chuẩn Giờ Thi')}</h3>
          ${sp && sp.cueCard ? `<div class="cue-card-box">${escHtml(sp.cueCard)}</div>` : ''}
          ${sp && sp.prompts ? `
            <ul class="bullet-list" style="margin-bottom:12px;">
              ${sp.prompts.map((p) => `<li>${escHtml(p)}</li>`).join('')}
            </ul>
          ` : ''}
          ${lesson.id === 'speak-part2' ? `
            <p class="section-meta" style="margin:0 0 6px;">Ghi nhanh 2–4 từ khóa cho 4 chặng Narrative Arc (trong 1 phút chuẩn bị):</p>
            <div class="stage-pad-grid">
              <input type="text" id="stagePad1" name="stagePad1" class="stage-pad-input" placeholder="1. Set the scene (Ai? Khi nào? Ở đâu?)">
              <input type="text" id="stagePad2" name="stagePad2" class="stage-pad-input" placeholder="2. The story (1 khoảnh khắc cụ thể)">
              <input type="text" id="stagePad3" name="stagePad3" class="stage-pad-input" placeholder="3. The feeling (Cảm xúc + phẩm chất)">
              <input type="text" id="stagePad4" name="stagePad4" class="stage-pad-input" placeholder="4. Why it matters (Ảnh hưởng / bài học)">
            </div>
          ` : ''}
          <div class="timer-display" id="examTimerVal">${ui.examTimerSec > 0 ? `${ui.examTimerLabel}: ${formatSec(ui.examTimerSec)}` : (lesson.id === 'speak-part2' ? '01:00 / 02:00' : formatSec(sp ? sp.speakSec : 30))}</div>
          <div class="mp3-controls" style="justify-content:center;">
            ${lesson.id === 'speak-part2' ? `<button type="button" class="pill-btn" data-start-timer="60" data-timer-label="Chuẩn bị 1 phút">Đếm 1 phút chuẩn bị</button>` : ''}
            <button type="button" class="pill-btn primary" data-start-timer="${sp ? sp.speakSec : 30}" data-timer-label="Đang nói">Bắt đầu đếm giờ nói</button>
            ${ui.examTimerId ? `<button type="button" class="pill-btn" id="stopTimerBtn">Dừng giờ</button>` : ''}
          </div>
        </div>
        <div class="studio-card">
          <h3 class="card-title">Ghi âm & Nghe lại ngay</h3>
          <div class="recorder-status">
            <span class="rec-dot ${ui.isRecording ? 'recording' : ''}"></span>
            <span id="recStatusText">${ui.isRecording ? `Đang ghi âm... ${formatSec(ui.recSeconds)}` : (ui.recUrl ? 'Đã ghi âm xong — bấm Play kiểm tra âm cuối & trọng âm!' : 'Bấm Bắt đầu ghi âm cùng lúc với đồng hồ đếm giờ.')}</span>
          </div>
          <div class="mp3-controls">
            ${!ui.isRecording
              ? `<button type="button" class="pill-btn primary" id="startRecBtn">Bắt đầu ghi âm</button>`
              : `<button type="button" class="pill-btn danger" id="stopRecBtn">Dừng ghi âm</button>`
            }
          </div>
          ${ui.recUrl ? `<audio class="audio-native" controls src="${ui.recUrl}"></audio>` : ''}
        </div>
      `;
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

    // 4. PARAPHRASE MATRIX + OFFICIAL FREE PRACTICE LINKS (READING & LISTENING)
    if (lesson.category === 'reading' || lesson.category === 'listening') {
      const skillName = lesson.category === 'reading' ? 'Reading' : 'Listening';
      const subset = PARAPHRASE_MATRIX.filter((p) => p.skill === skillName).slice(0, 8);
      const links = OFFICIAL_PRACTICE_LINKS.filter((lk) => lk.skills.includes(lesson.category));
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

        <div class="card official-links-card">
          <span class="goal-kicker">NGUỒN CHÍNH THỐNG MIỄN PHÍ</span>
          <h3 class="card-title" style="margin:3px 0 8px;">Kho Đề Thi Thật Miễn Phí (British Council &amp; IDP)</h3>
          <div class="official-links-list">
            ${links.map((lk) => `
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
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong class="live-dict-word">${escHtml(lr.word)}</strong>
                  ${lr.partOfSpeech ? `<span class="goal-meta-pill">${escHtml(lr.partOfSpeech)}</span>` : ''}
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
            <button type="button" class="copy-btn" id="speakScannedBtn">Nghe cả đoạn</button>
          </div>
          <div class="vocab-hint-bar">
            <span>Chạm vào từng từ gạch chân để mở IPA, phát âm MP3 bản xứ, nghĩa Việt &amp; Collocation.</span>
          </div>
          <div class="sample-text">${ui.scannerResultHtml}</div>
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

  // --- VIEW E: PERSONAL NOTEBOOK ---
  function renderNotebookView() {
    const pinnedLessons = LESSONS.filter((l) => store.pinned.includes(l.id));
    const noteEntries = Object.entries(store.notes).filter(([, v]) => v && v.trim());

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
      if (ui.flashcardActive && ui.fcQueue.length) {
        const card = ui.fcQueue[ui.fcIndex];
        const firstLetter = (card.base || '').trim().charAt(0).toUpperCase();
        content = `
          <div class="flashcard" id="fcFlipZone">
            <span class="fc-progress">Thẻ ${ui.fcIndex + 1} / ${ui.fcQueue.length} • Active Recall</span>
            <p class="fc-prompt">${escHtml(card.vi)}</p>
            <p class="fc-hint">Từ dễ 4.5: <strong>${escHtml(card.simple45 || '—')}</strong> • Gợi ý chữ đầu: <strong>${escHtml(firstLetter)}...</strong></p>
            ${ui.fcFlipped ? `
              <p class="fc-answer">${escHtml(card.base)}</p>
              <p class="upgrade-ex" style="max-width:440px;">${escHtml(card.ex || '')}</p>
              <button type="button" class="copy-btn" data-quick-speak="${escHtml(card.base)}" style="margin-top:6px;">Nghe phát âm</button>
            ` : `
              <button type="button" class="pill-btn primary" id="fcFlipBtn" style="margin-top:8px;">Lật xem đáp án Band 6.0+</button>
            `}
          </div>
          ${ui.fcFlipped ? `
            <div class="fc-actions">
              <button type="button" class="pill-btn" id="fcAgainBtn">Cần ôn lại</button>
              <button type="button" class="pill-btn primary" id="fcKnowBtn">Đã thuộc ✓</button>
            </div>
          ` : ''}
          <div style="text-align:center;margin-top:12px;">
            <button type="button" class="chip" id="fcExitBtn">Thoát phiên ôn tập</button>
          </div>
        `;
      } else {
        const hasSaved = store.savedVocab.length > 0;
        content = `
          <div class="drill-bar" style="margin-bottom:12px;">
            <span class="drill-label">Ôn chủ động 2 phút (Flashcard)</span>
            <button type="button" class="drill-pill active" id="startFlashcardBtn">
              ${hasSaved ? `Ôn ${store.savedVocab.length} từ đã lưu` : 'Ôn bộ 15 từ cốt lõi'}
            </button>
          </div>
        `;
        if (!hasSaved) {
          content += `
            <div class="empty-state">
              <h3>Sổ tay từ vựng đang trống</h3>
              <p>Chạm vào bất kỳ từ gạch chân nào trong Bài mẫu hoặc bấm nút Lưu ở mục Từ vựng để thêm vào đây. Bạn vẫn có thể bấm <strong>Ôn bộ 15 từ cốt lõi</strong> ở trên ngay!</p>
            </div>
          `;
        } else {
          content += store.savedVocab.map((v, idx) => {
            const isMastered = store.mastered.includes(v.base.toLowerCase());
            return `
              <div class="saved-vocab-card">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                    <strong style="font-size:1.02rem;">${escHtml(v.base)}</strong>
                    <span class="band-pill">Band ${escHtml(v.band)}</span>
                    ${isMastered ? `<span class="cat-badge" style="color:var(--tip-accent);background:var(--tip-bg);">Đã thuộc ✓</span>` : ''}
                  </div>
                  <p style="margin:0 0 4px;font-size:0.9rem;">${escHtml(v.vi)}</p>
                  <p style="margin:0;font-size:0.8rem;color:var(--text-secondary);">Mức 4.5: ${escHtml(v.simple45)}</p>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="icon-btn" data-speak-saved="${escHtml(v.base)}" aria-label="Nghe phát âm ${escHtml(v.base)}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  </button>
                  <button type="button" class="icon-btn" data-del-saved="${idx}" aria-label="Xóa từ ${escHtml(v.base)}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            `;
          }).join('');
        }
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

    appMain.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">Sổ tay cá nhân</h2>
        <span class="section-meta">Lưu tự động trên máy</span>
      </div>
      <div class="segmented" style="grid-template-columns:repeat(3,1fr);" role="tablist">
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'pinned' ? 'active' : ''}" data-nb-tab="pinned">Đã ghim (${pinnedLessons.length})</button>
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'vocab' ? 'active' : ''}" data-nb-tab="vocab">Từ vựng (${store.savedVocab.length})</button>
        <button type="button" role="tab" class="seg-btn ${ui.activeNotebookTab === 'notes' ? 'active' : ''}" data-nb-tab="notes">Ghi chú (${noteEntries.length})</button>
      </div>
      ${content}

      ${(() => {
        const stats = LIVE_API ? LIVE_API.getCacheStats() : { count: 0, max: 300, oxfordLoaded: false };
        return `
          <div class="card backup-card" style="margin-top:16px;">
            <h3 class="card-title">Sao lưu dữ liệu &amp; Bộ nhớ đệm API</h3>
            <p class="section-meta" style="margin:0 0 10px;">Xuất file JSON để sao lưu toàn bộ từ vựng, ghi chú và tiến độ học khi đổi điện thoại.</p>
            <div class="scanner-actions" style="margin:0 0 12px;">
              <button type="button" class="pill-btn primary" id="exportBackupBtn">Xuất dữ liệu (.json)</button>
              <label class="pill-btn" for="importBackupInput" style="display:inline-flex;cursor:pointer;">Nhập dữ liệu (.json)</label>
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
  // 9. VOICE RECORDER (SPEAKING)
  // =========================================================================
  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Trình duyệt không hỗ trợ ghi âm micro');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      ui.recChunks = [];
      ui.recorder = new MediaRecorder(stream);
      ui.recorder.ondataavailable = (e) => {
        if (e.data.size > 0) ui.recChunks.push(e.data);
      };
      ui.recorder.onstop = () => {
        const blob = new Blob(ui.recChunks, { type: 'audio/webm' });
        if (ui.recUrl) URL.revokeObjectURL(ui.recUrl);
        ui.recUrl = URL.createObjectURL(blob);
        stream.getTracks().forEach((t) => t.stop());
        ui.isRecording = false;
        clearInterval(ui.recTimer);
        render();
      };
      ui.recorder.start();
      ui.isRecording = true;
      ui.recSeconds = 0;
      render();
      ui.recTimer = setInterval(() => {
        ui.recSeconds += 1;
        const st = document.getElementById('recStatusText');
        if (st) st.textContent = `Đang ghi âm... ${formatSec(ui.recSeconds)}`;
      }, 1000);
    } catch (_) {
      showToast('Vui lòng cấp quyền Micro để ghi âm Speaking');
    }
  }

  function stopRecording() {
    if (ui.recorder && ui.recorder.state !== 'inactive') {
      ui.recorder.stop();
    }
  }

  // =========================================================================
  // 10. DELEGATED EVENT LISTENERS
  // =========================================================================
  appMain.addEventListener('click', (e) => {
    const target = e.target;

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
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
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
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
      if (lesson && lesson.templates.length) {
        const allText = lesson.templates.map((t) => `${t.part}\n${t.text}`).join('\n\n');
        copyText(allText, 'Đã sao chép toàn bộ dàn ý!');
      }
      return;
    }

    const copyTplBtn = target.closest('[data-copy-tpl]');
    if (copyTplBtn && ui.activeLessonId) {
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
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
      const idx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === base.toLowerCase());
      if (idx >= 0) {
        const removed = store.savedVocab.splice(idx, 1)[0];
        saveStore();
        render();
        showToast(`Đã bỏ lưu "${removed.base}"`, () => {
          store.savedVocab.splice(idx, 0, removed);
          saveStore();
          render();
        });
      } else {
        store.savedVocab.unshift({ base, ipa: '', band: '6.0+', vi, simple45, ex });
        saveStore();
        render();
        showToast(`Đã lưu "${base}" vào Sổ tay`);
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
      const idx = store.savedVocab.findIndex((v) => v.base.toLowerCase() === lr.word.toLowerCase());
      if (idx >= 0) {
        store.savedVocab.splice(idx, 1);
        showToast(`Đã bỏ lưu "${lr.word}"`);
      } else {
        store.savedVocab.unshift({
          base: lr.word,
          ipa: lr.phonetic || '',
          band: lr.cefr || '6.0+',
          vi: lr.vi || lr.definition || '',
          simple45: (lr.synonyms && lr.synonyms.slice(0, 3).join(' / ')) || 'Live Dictionary',
          ex: lr.example || lr.definition || ''
        });
        showToast(`Đã lưu "${lr.word}" vào Sổ tay`);
      }
      saveStore();
      render();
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

    // Tab 5 (Notebook): Export Backup JSON & Clear API Cache
    if (target.closest('#exportBackupBtn')) {
      try {
        const payload = JSON.stringify({ exportedAt: new Date().toISOString(), app: 'ielts-core', store }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ielts-core-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Đã xuất file sao lưu .json!');
      } catch (_) {
        showToast('Không thể xuất file sao lưu trên trình duyệt này');
      }
      return;
    }

    if (target.closest('#clearApiCacheBtn') && LIVE_API) {
      LIVE_API.clearCache();
      showToast('Đã xóa bộ nhớ đệm API offline');
      render();
      return;
    }

    // 8. Sample Audio Controls
    if (target.closest('#speakNormalBtn') || target.closest('#speakSlowBtn')) {
      const rate = target.closest('#speakSlowBtn') ? 0.85 : 1.0;
      const lesson = LESSONS.find((l) => l.id === ui.activeLessonId);
      if (lesson) {
        if (Array.isArray(lesson.sample.dialogue)) {
          speakDialogue(lesson.sample.dialogue, rate);
        } else {
          speakText(lesson.sample.text, rate, ui.voiceGender);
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

    // 9. MP3 Seek & Speed
    if (target.closest('#seekBack5')) {
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.currentTime = Math.max(0, audio.currentTime - 5);
      return;
    }
    if (target.closest('#seekFwd5')) {
      const audio = document.getElementById('localAudioEl');
      if (audio) audio.currentTime = Math.min(audio.duration || audio.currentTime + 5, audio.currentTime + 5);
      return;
    }
    const rateBtn = target.closest('[data-mp3-rate]');
    if (rateBtn) {
      const audio = document.getElementById('localAudioEl');
      const r = Number(rateBtn.getAttribute('data-mp3-rate'));
      if (audio) {
        audio.playbackRate = r;
        showToast(`Tốc độ phát MP3: ${r}x`);
      }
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

    // 13. Notebook tabs & vocab actions
    const nbBtn = target.closest('[data-nb-tab]');
    if (nbBtn) {
      ui.activeNotebookTab = nbBtn.getAttribute('data-nb-tab');
      render();
      return;
    }
    const speakSaved = target.closest('[data-speak-saved]');
    if (speakSaved) {
      speakText(speakSaved.getAttribute('data-speak-saved'), 0.92, ui.voiceGender);
      return;
    }
    const delSaved = target.closest('[data-del-saved]');
    if (delSaved) {
      const idx = Number(delSaved.getAttribute('data-del-saved'));
      const removed = store.savedVocab.splice(idx, 1)[0];
      if (removed) {
        saveStore();
        render();
        showToast(`Đã xóa "${removed.base}"`, () => {
          store.savedVocab.splice(idx, 0, removed);
          saveStore();
          render();
        });
      }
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
          render();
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
  // 11. BOOTSTRAP & SERVICE WORKER
  // =========================================================================
  updateStreak();
  applyTheme();
  updateNotebookBadge();
  render();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
