/* ==========================================================================
   IELTS CORE OS: IndexedDB Storage (Dexie.js v4) + FSRS Scheduler (ts-fsrs)
   Database: IeltsCoreOS (vocabCards, mistakes, customLessons, testLogs)
   Auto-migrates legacy localStorage data without losing any user progress.
   ========================================================================== */

window.IELTS_DB = (function () {
  'use strict';

  const MIGRATION_FLAG = 'ielts_core_dexie_migrated_v1';
  let db = null;
  let readyPromise = null;

  // Initialize Dexie database if CDN loaded cleanly
  if (typeof window.Dexie === 'function') {
    db = new window.Dexie('IeltsCoreOS');
    db.version(1).stores({
      vocabCards: '++id, word, cefr, isAWL, sourceLesson, due, stability, difficulty, reps, state',
      mistakes: '++id, skill, category, lessonId, original, fix, rule, count, lastSeen',
      customLessons: '++id, category, title, updatedAt',
      testLogs: '++id, skill, mode, rawScore, band, weakTypes, createdAt'
    });
  }

  // =========================================================================
  // 1. FSRS SCHEDULER WRAPPER (ts-fsrs@5 UMD global window.FSRS + offline fallback)
  // =========================================================================
  function getFsrsScheduler() {
    if (window.FSRS && typeof window.FSRS.fsrs === 'function') {
      const params = typeof window.FSRS.generatorParameters === 'function'
        ? window.FSRS.generatorParameters({ enable_fuzz: true, request_retention: 0.9 })
        : {};
      return window.FSRS.fsrs(params);
    }
    return null;
  }

  function createFreshFsrsFields(nowMs) {
    const now = new Date(nowMs || Date.now());
    if (window.FSRS && typeof window.FSRS.createEmptyCard === 'function') {
      const c = window.FSRS.createEmptyCard(now);
      return {
        due: c.due instanceof Date ? c.due.getTime() : now.getTime(),
        stability: Number(c.stability) || 0,
        difficulty: Number(c.difficulty) || 0,
        elapsed_days: Number(c.elapsed_days) || 0,
        scheduled_days: Number(c.scheduled_days) || 0,
        learning_steps: Number(c.learning_steps) || 0,
        reps: Number(c.reps) || 0,
        lapses: Number(c.lapses) || 0,
        state: Number(c.state) || 0,
        last_review: null
      };
    }
    return {
      due: now.getTime(),
      stability: 0,
      difficulty: 5,
      elapsed_days: 0,
      scheduled_days: 0,
      learning_steps: 0,
      reps: 0,
      lapses: 0,
      state: 0,
      last_review: null
    };
  }

  function toFsrsCardObject(record) {
    return {
      due: new Date(record.due || Date.now()),
      stability: Number(record.stability) || 0,
      difficulty: Number(record.difficulty) || 0,
      elapsed_days: Number(record.elapsed_days) || 0,
      scheduled_days: Number(record.scheduled_days) || 0,
      learning_steps: Number(record.learning_steps) || 0,
      reps: Number(record.reps) || 0,
      lapses: Number(record.lapses) || 0,
      state: Number(record.state) || 0,
      last_review: record.last_review ? new Date(record.last_review) : undefined
    };
  }

  // Fallback SM2/FSRS-like scheduler if CDN script is completely blocked offline
  function fallbackSchedule(record, ratingNum, nowMs) {
    const DAY = 24 * 60 * 60 * 1000;
    const MIN = 60 * 1000;
    const reps = Number(record.reps) || 0;
    const prevS = Math.max(1, Number(record.stability) || 1);
    let nextDue = nowMs + DAY;
    let nextS = prevS;
    let nextState = 2;
    let nextReps = reps + 1;
    let nextLapses = Number(record.lapses) || 0;

    if (ratingNum === 1) { // Again (Quên)
      nextDue = nowMs + 10 * MIN;
      nextS = Math.max(0.5, prevS * 0.4);
      nextState = reps > 0 ? 3 : 1;
      nextLapses += 1;
    } else if (ratingNum === 2) { // Hard (Khó)
      nextS = Math.max(1, prevS * 1.2);
      nextDue = nowMs + (reps === 0 ? 12 * 60 * MIN : Math.round(nextS) * DAY);
    } else if (ratingNum === 3) { // Good (Tốt)
      nextS = reps === 0 ? 2 : Math.round(prevS * 2.3);
      nextDue = nowMs + nextS * DAY;
    } else { // Easy (Dễ)
      nextS = reps === 0 ? 4 : Math.round(prevS * 3.2);
      nextDue = nowMs + nextS * DAY;
    }

    return {
      due: nextDue,
      stability: nextS,
      difficulty: Math.min(10, Math.max(1, (Number(record.difficulty) || 5) + (ratingNum === 1 ? 0.8 : ratingNum === 4 ? -0.6 : 0))),
      elapsed_days: 0,
      scheduled_days: Math.max(0, Math.round((nextDue - nowMs) / DAY)),
      learning_steps: 0,
      reps: nextReps,
      lapses: nextLapses,
      state: nextState,
      last_review: nowMs
    };
  }

  function computeFsrsOutcome(record, ratingNum, nowMs) {
    const now = new Date(nowMs || Date.now());
    const scheduler = getFsrsScheduler();
    if (scheduler) {
      try {
        const fsrsCard = toFsrsCardObject(record);
        const scheduling = scheduler.repeat(fsrsCard, now);
        const chosen = scheduling[ratingNum];
        if (chosen && chosen.card) {
          const c = chosen.card;
          return {
            due: c.due instanceof Date ? c.due.getTime() : Date.now(),
            stability: Number(c.stability) || 0,
            difficulty: Number(c.difficulty) || 0,
            elapsed_days: Number(c.elapsed_days) || 0,
            scheduled_days: Number(c.scheduled_days) || 0,
            learning_steps: Number(c.learning_steps) || 0,
            reps: Number(c.reps) || 0,
            lapses: Number(c.lapses) || 0,
            state: Number(c.state) || 0,
            last_review: now.getTime()
          };
        }
      } catch (_) {}
    }
    return fallbackSchedule(record, ratingNum, now.getTime());
  }

  function formatIntervalLabel(dueMs, nowMs) {
    const diffMs = Math.max(0, dueMs - (nowMs || Date.now()));
    const mins = Math.round(diffMs / 60000);
    if (mins < 60) return `${Math.max(1, mins)} phút`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} giờ`;
    const days = Math.round(diffMs / 86400000);
    if (days < 30) return `${days} ngày`;
    const months = Math.round(days / 30);
    return `${months} tháng`;
  }

  function previewIntervals(record) {
    const nowMs = Date.now();
    return {
      1: formatIntervalLabel(computeFsrsOutcome(record, 1, nowMs).due, nowMs),
      2: formatIntervalLabel(computeFsrsOutcome(record, 2, nowMs).due, nowMs),
      3: formatIntervalLabel(computeFsrsOutcome(record, 3, nowMs).due, nowMs),
      4: formatIntervalLabel(computeFsrsOutcome(record, 4, nowMs).due, nowMs)
    };
  }

  // =========================================================================
  // 2. MIGRATION FROM LEGACY LOCALSTORAGE -> DEXIE INDEXEDDB
  // =========================================================================
  async function initAndMigrate(legacyStore) {
    if (!db) return { ok: false, cards: [] };
    if (readyPromise) return readyPromise;

    readyPromise = (async () => {
      try {
        await db.open();
        let migrated = null;
        try { migrated = localStorage.getItem(MIGRATION_FLAG); } catch (_) {}
        const existingCards = await db.vocabCards.toArray();
        const existingWordSet = new Set(existingCards.map((c) => String(c.word || '').toLowerCase()));

        // Migrate any legacy savedVocab items that aren't in Dexie yet
        if (legacyStore && Array.isArray(legacyStore.savedVocab) && legacyStore.savedVocab.length) {
          const toInsert = [];
          const nowMs = Date.now();
          legacyStore.savedVocab.forEach((v, idx) => {
            const w = String(v.base || v.word || '').trim();
            if (!w || existingWordSet.has(w.toLowerCase())) return;
            existingWordSet.add(w.toLowerCase());
            const isMastered = Array.isArray(legacyStore.mastered) && legacyStore.mastered.includes(w.toLowerCase());
            const fsrsInit = createFreshFsrsFields(nowMs - idx * 1000);
            if (isMastered) {
              // Already marked known before migration -> schedule 3 days out
              fsrsInit.due = nowMs + 3 * 86400000;
              fsrsInit.stability = 3;
              fsrsInit.reps = 1;
              fsrsInit.state = 2;
            }
            const liveApi = window.IELTS_LIVE_API;
            toInsert.push(Object.assign({
              word: w,
              ipa: v.ipa || '',
              band: v.band || '6.0+',
              cefr: v.cefr || (liveApi ? liveApi.getWordCEFR(w) : '') || '',
              isAWL: v.isAWL ? 1 : (liveApi && liveApi.isAWLWord(w) ? 1 : 0),
              isACL: v.isACL ? 1 : (liveApi && liveApi.isACLCollocation(w) ? 1 : 0),
              vi: v.vi || '',
              simple45: v.simple45 || '',
              ex: v.ex || '',
              audio: v.audio || '',
              sourceLesson: v.sourceLesson || '',
              createdAt: nowMs - idx * 1000
            }, fsrsInit));
          });
          if (toInsert.length) {
            await db.vocabCards.bulkAdd(toInsert);
          }
        }

        // Migrate legacy notes into customLessons as backup index if first migration
        if (!migrated && legacyStore && legacyStore.notes && typeof legacyStore.notes === 'object') {
          const noteItems = Object.entries(legacyStore.notes)
            .filter(([, text]) => text && String(text).trim())
            .map(([lid, text]) => ({
              category: 'note',
              title: `Ghi chú: ${lid}`,
              lessonId: lid,
              content: String(text),
              updatedAt: Date.now()
            }));
          if (noteItems.length) {
            await db.customLessons.bulkAdd(noteItems);
          }
        }

        if (!migrated) {
          try { localStorage.setItem(MIGRATION_FLAG, new Date().toISOString()); } catch (_) {}
        }

        const allCards = await getAllVocabCards();
        return { ok: true, cards: allCards };
      } catch (err) {
        return { ok: false, error: String(err), cards: [] };
      }
    })();

    return readyPromise;
  }

  // =========================================================================
  // 3. VOCAB CARDS CRUD & FSRS DUE QUEUE
  // =========================================================================
  async function getAllVocabCards() {
    if (!db) return [];
    try {
      const list = await db.vocabCards.toArray();
      return list.sort((a, b) => (b.createdAt || b.id || 0) - (a.createdAt || a.id || 0));
    } catch (_) {
      return [];
    }
  }

  async function getDueCards(nowMs) {
    if (!db) return [];
    const cutoff = nowMs || Date.now();
    try {
      const dueList = await db.vocabCards.where('due').belowOrEqual(cutoff).toArray();
      return dueList.sort((a, b) => (a.due || 0) - (b.due || 0));
    } catch (_) {
      const all = await getAllVocabCards();
      return all.filter((c) => (c.due || 0) <= cutoff).sort((a, b) => (a.due || 0) - (b.due || 0));
    }
  }

  async function upsertVocabCard(data) {
    if (!db || !data) return null;
    const w = String(data.word || data.base || '').trim();
    if (!w) return null;
    const lower = w.toLowerCase();
    try {
      const all = await db.vocabCards.toArray();
      const existing = all.find((c) => String(c.word || '').toLowerCase() === lower);
      const liveApi = window.IELTS_LIVE_API;
      const cefr = data.cefr || (existing && existing.cefr) || (liveApi ? liveApi.getWordCEFR(w) : '') || '';
      const isAWL = data.isAWL || (liveApi && liveApi.isAWLWord(w)) ? 1 : 0;
      const isACL = data.isACL || (liveApi && liveApi.isACLCollocation(w)) ? 1 : 0;

      if (existing) {
        const patched = Object.assign({}, existing, {
          word: w,
          ipa: data.ipa || existing.ipa || '',
          band: data.band || existing.band || '6.0+',
          cefr,
          isAWL,
          isACL,
          vi: data.vi || existing.vi || '',
          simple45: data.simple45 || existing.simple45 || '',
          ex: data.ex || existing.ex || '',
          audio: data.audio || existing.audio || '',
          sourceLesson: data.sourceLesson || existing.sourceLesson || ''
        });
        await db.vocabCards.put(patched);
        return patched;
      }

      const nowMs = Date.now();
      const fsrsFields = createFreshFsrsFields(nowMs);
      const newCard = Object.assign({
        word: w,
        ipa: data.ipa || '',
        band: data.band || '6.0+',
        cefr,
        isAWL,
        isACL,
        vi: data.vi || '',
        simple45: data.simple45 || '',
        ex: data.ex || '',
        audio: data.audio || '',
        sourceLesson: data.sourceLesson || '',
        createdAt: nowMs
      }, fsrsFields);
      const id = await db.vocabCards.add(newCard);
      newCard.id = id;
      return newCard;
    } catch (_) {
      return null;
    }
  }

  async function deleteVocabCardByWord(rawWord) {
    if (!db || !rawWord) return false;
    const lower = String(rawWord).trim().toLowerCase();
    try {
      const all = await db.vocabCards.toArray();
      const matches = all.filter((c) => String(c.word || '').toLowerCase() === lower);
      if (matches.length) {
        await db.vocabCards.bulkDelete(matches.map((m) => m.id));
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  async function reviewCard(cardId, ratingNum) {
    if (!db) return null;
    try {
      const card = await db.vocabCards.get(cardId);
      if (!card) return null;
      const updatedFields = computeFsrsOutcome(card, ratingNum, Date.now());
      const updated = Object.assign({}, card, updatedFields);
      await db.vocabCards.put(updated);
      return updated;
    } catch (_) {
      return null;
    }
  }

  // =========================================================================
  // 4. MISTAKES, CUSTOM LESSONS & TEST LOGS HELPERS
  // =========================================================================
  async function logMistake(entry) {
    if (!db || !entry) return null;
    try {
      const now = Date.now();
      const existing = await db.mistakes
        .where('original')
        .equals(String(entry.original || '').slice(0, 120))
        .first();
      if (existing) {
        existing.count = (existing.count || 1) + 1;
        existing.lastSeen = now;
        await db.mistakes.put(existing);
        return existing;
      }
      const rec = {
        skill: entry.skill || 'writing',
        category: entry.category || 'Grammar',
        lessonId: entry.lessonId || '',
        original: String(entry.original || '').slice(0, 120),
        fix: String(entry.fix || '').slice(0, 120),
        rule: String(entry.rule || '').slice(0, 240),
        count: 1,
        lastSeen: now
      };
      rec.id = await db.mistakes.add(rec);
      return rec;
    } catch (_) {
      return null;
    }
  }

  async function logTestSession(entry) {
    if (!db || !entry) return null;
    try {
      const rec = {
        skill: entry.skill || 'vocab',
        mode: entry.mode || 'fsrs',
        rawScore: Number(entry.rawScore) || 0,
        band: entry.band || '',
        weakTypes: Array.isArray(entry.weakTypes) ? entry.weakTypes.join(',') : String(entry.weakTypes || ''),
        createdAt: Date.now()
      };
      rec.id = await db.testLogs.add(rec);
      return rec;
    } catch (_) {
      return null;
    }
  }

  async function getMistakes(limit) {
    if (!db) return [];
    try {
      const list = await db.mistakes.toArray();
      list.sort((a, b) => (b.count || 1) - (a.count || 1) || (b.lastSeen || 0) - (a.lastSeen || 0));
      return limit ? list.slice(0, limit) : list;
    } catch (_) {
      return [];
    }
  }

  async function deleteMistake(id) {
    if (!db || !id) return false;
    try {
      await db.mistakes.delete(Number(id));
      return true;
    } catch (_) {
      return false;
    }
  }

  async function getTestLogs(limit) {
    if (!db) return [];
    try {
      const list = await db.testLogs.orderBy('createdAt').reverse().limit(limit || 20).toArray();
      return list;
    } catch (_) {
      return [];
    }
  }

  async function exportDexieSnapshot() {
    if (!db) return null;
    try {
      return {
        vocabCards: await db.vocabCards.toArray(),
        mistakes: await db.mistakes.toArray(),
        customLessons: await db.customLessons.toArray(),
        testLogs: await db.testLogs.toArray()
      };
    } catch (_) {
      return null;
    }
  }

  async function importDexieSnapshot(snapshot) {
    if (!db || !snapshot || typeof snapshot !== 'object') return false;
    try {
      if (Array.isArray(snapshot.vocabCards) && snapshot.vocabCards.length) {
        const clean = snapshot.vocabCards.map((c) => {
          const copy = Object.assign({}, c);
          delete copy.id;
          return copy;
        });
        await db.vocabCards.clear();
        await db.vocabCards.bulkAdd(clean);
      }
      if (Array.isArray(snapshot.mistakes) && snapshot.mistakes.length) {
        const clean = snapshot.mistakes.map((m) => { const c = Object.assign({}, m); delete c.id; return c; });
        await db.mistakes.clear();
        await db.mistakes.bulkAdd(clean);
      }
      if (Array.isArray(snapshot.testLogs) && snapshot.testLogs.length) {
        const clean = snapshot.testLogs.map((t) => { const c = Object.assign({}, t); delete c.id; return c; });
        await db.testLogs.clear();
        await db.testLogs.bulkAdd(clean);
      }
      if (Array.isArray(snapshot.customLessons) && snapshot.customLessons.length) {
        const clean = snapshot.customLessons.map((l) => { const c = Object.assign({}, l); delete c.id; return c; });
        await db.customLessons.clear();
        await db.customLessons.bulkAdd(clean);
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  // =========================================================================
  // 5. CUSTOM KNOWLEDGE BUILDER CRUD (customLessons table)
  // =========================================================================
  async function getAllCustomLessons() {
    if (!db) return [];
    try {
      const list = await db.customLessons.toArray();
      return list
        .filter((item) => item && item.category !== 'note')
        .sort((a, b) => (b.updatedAt || b.id || 0) - (a.updatedAt || a.id || 0));
    } catch (_) {
      return [];
    }
  }

  async function saveCustomLesson(payload) {
    if (!db || !payload || !payload.title) return null;
    try {
      const now = Date.now();
      const record = {
        category: payload.category || 'wt2',
        title: String(payload.title).trim(),
        subtitle: String(payload.subtitle || 'Bài học cá nhân tự nạp').trim(),
        essence: String(payload.essence || '').trim(),
        template: String(payload.template || '').trim(),
        traps: Array.isArray(payload.traps) ? payload.traps.filter(Boolean) : [],
        sample: String(payload.sample || '').trim(),
        updatedAt: now
      };
      if (payload.id) {
        record.id = payload.id;
        await db.customLessons.put(record);
      } else {
        record.id = await db.customLessons.add(record);
      }
      return record;
    } catch (_) {
      return null;
    }
  }

  async function deleteCustomLesson(id) {
    if (!db || !id) return false;
    try {
      await db.customLessons.delete(Number(id));
      return true;
    } catch (_) {
      return false;
    }
  }

  return {
    isAvailable: Boolean(db),
    initAndMigrate,
    getAllVocabCards,
    getDueCards,
    upsertVocabCard,
    deleteVocabCardByWord,
    reviewCard,
    previewIntervals,
    logMistake,
    getMistakes,
    deleteMistake,
    logTestSession,
    getTestLogs,
    getAllCustomLessons,
    saveCustomLesson,
    deleteCustomLesson,
    exportDexieSnapshot,
    importDexieSnapshot
  };
})();
