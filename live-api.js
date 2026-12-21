/* ==========================================================================
   IELTS CORE COMPANION — Live Open-API Engine (CORS-Enabled, Zero API Keys)
   1. Free Dictionary API (IPA, Native MP3, Definitions, Examples)
   2. Datamuse API (Collocations rel_jjb / rel_jja, Synonyms rel_syn / ml)
   3. MyMemory API (Auto EN -> VI Translation)
   4. LanguageTool Public API (Deep Grammar Check & 1-Tap Fixes)
   5. Oxford 3000–5000 CEFR Map via jsDelivr (Lazy-loaded & compressed)
   6. Wikipedia REST API (Live IELTS Academic Reading Passages)
   ========================================================================== */

window.IELTS_LIVE_API = (function () {
  'use strict';

  const CACHE_PREFIX = 'ielts_api_cache_';
  const CACHE_INDEX_KEY = 'ielts_api_cache_index_v1';
  const OXFORD_STORAGE_KEY = 'ielts_oxford_cefr_v1';
  const MAX_CACHE_ITEMS = 300;
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
  const DEFAULT_TIMEOUT_MS = 6000;

  const ACADEMIC_TOPICS = [
    { slug: 'Urbanization', vi: 'Đô thị hóa' },
    { slug: 'Renewable_energy', vi: 'Năng lượng tái tạo' },
    { slug: 'Artificial_intelligence', vi: 'Trí tuệ nhân tạo' },
    { slug: 'Public_health', vi: 'Y tế công cộng' },
    { slug: 'Loneliness', vi: 'Sự cô đơn xã hội' },
    { slug: 'Climate_change_adaptation', vi: 'Thích ứng khí hậu' },
    { slug: 'Biodiversity', vi: 'Đa dạng sinh học' },
    { slug: 'Remote_work', vi: 'Làm việc từ xa' },
    { slug: 'Microplastics', vi: 'Vi nhựa' },
    { slug: 'Circular_economy', vi: 'Kinh tế tuần hoàn' },
    { slug: 'Mental_health', vi: 'Sức khỏe tâm thần' },
    { slug: 'Sustainable_transport', vi: 'Giao thông bền vững' }
  ];

  // =========================================================================
  // 1. LRU LOCALSTORAGE CACHE (Prefix ielts_api_cache_, Max 300, TTL 7 days)
  // =========================================================================
  function readIndex() {
    try {
      const raw = localStorage.getItem(CACHE_INDEX_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  function writeIndex(arr) {
    try {
      localStorage.setItem(CACHE_INDEX_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  function cacheGet(key) {
    const fullKey = CACHE_PREFIX + key;
    try {
      const raw = localStorage.getItem(fullKey);
      if (!raw) return null;
      const entry = JSON.parse(raw);
      if (!entry || typeof entry.ts !== 'number') return null;
      if (Date.now() - entry.ts > CACHE_TTL_MS) {
        localStorage.removeItem(fullKey);
        writeIndex(readIndex().filter((k) => k !== key));
        return null;
      }
      // Refresh LRU order (move key to end = most recently used)
      const idx = readIndex().filter((k) => k !== key);
      idx.push(key);
      writeIndex(idx);
      return entry.data;
    } catch (_) {
      return null;
    }
  }

  function cacheSet(key, data) {
    if (data === null || data === undefined) return;
    const fullKey = CACHE_PREFIX + key;
    try {
      let idx = readIndex().filter((k) => k !== key);
      idx.push(key);
      while (idx.length > MAX_CACHE_ITEMS) {
        const evicted = idx.shift();
        if (evicted) localStorage.removeItem(CACHE_PREFIX + evicted);
      }
      localStorage.setItem(fullKey, JSON.stringify({ ts: Date.now(), data }));
      writeIndex(idx);
    } catch (_) {
      // Storage quota full: evict oldest 40 entries and retry once
      try {
        let idx = readIndex();
        const toDrop = idx.splice(0, Math.min(40, idx.length));
        toDrop.forEach((k) => localStorage.removeItem(CACHE_PREFIX + k));
        idx.push(key);
        localStorage.setItem(fullKey, JSON.stringify({ ts: Date.now(), data }));
        writeIndex(idx);
      } catch (_) {}
    }
  }

  function getCacheStats() {
    const idx = readIndex();
    const oxfordLoaded = Boolean(oxfordMap && Object.keys(oxfordMap).length > 500);
    return { count: idx.length, max: MAX_CACHE_ITEMS, oxfordLoaded };
  }

  function clearCache() {
    const idx = readIndex();
    idx.forEach((k) => {
      try { localStorage.removeItem(CACHE_PREFIX + k); } catch (_) {}
    });
    // Also sweep any stray prefixed keys
    try {
      const stray = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith(CACHE_PREFIX)) stray.push(k);
      }
      stray.forEach((k) => localStorage.removeItem(k));
      localStorage.removeItem(CACHE_INDEX_KEY);
    } catch (_) {}
    return true;
  }

  // =========================================================================
  // 2. SAFE FETCH WITH 6s TIMEOUT
  // =========================================================================
  async function fetchJsonWithTimeout(url, options, timeoutMs) {
    const ms = timeoutMs || DEFAULT_TIMEOUT_MS;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
    try {
      const resp = await fetch(url, Object.assign({}, options || {}, controller ? { signal: controller.signal } : {}));
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      return await resp.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // =========================================================================
  // 3. FREE DICTIONARY API (IPA, Native MP3, Definitions, Examples, Synonyms)
  // =========================================================================
  function cleanSingleWord(raw) {
    return String(raw || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z-]+$/g, '');
  }

  async function fetchDictionary(rawWord) {
    const word = cleanSingleWord(rawWord);
    if (!word) return null;
    const cKey = `dict_${word}`;
    const cached = cacheGet(cKey);
    if (cached) return cached;

    try {
      const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;
      const json = await fetchJsonWithTimeout(url);
      if (!Array.isArray(json) || !json.length) return null;

      const entry = json[0];
      const phonetics = Array.isArray(entry.phonetics) ? entry.phonetics : [];
      // Prefer UK or US non-empty MP3 audio
      const ukAudio = phonetics.find((p) => p.audio && /uk|gb/i.test(p.audio));
      const usAudio = phonetics.find((p) => p.audio && /us/i.test(p.audio));
      const anyAudio = phonetics.find((p) => p.audio && p.audio.trim().length > 0);
      const audioObj = ukAudio || usAudio || anyAudio || null;
      const ipaObj = phonetics.find((p) => p.text && p.text.trim().length > 0);

      const meanings = Array.isArray(entry.meanings) ? entry.meanings : [];
      const firstMeaning = meanings[0] || {};
      const firstDefObj = (Array.isArray(firstMeaning.definitions) && firstMeaning.definitions[0]) || {};

      // Find first non-empty example across meanings
      let example = firstDefObj.example || '';
      if (!example) {
        for (let i = 0; i < meanings.length && !example; i += 1) {
          const defs = meanings[i].definitions || [];
          for (let j = 0; j < defs.length; j += 1) {
            if (defs[j].example) {
              example = defs[j].example;
              break;
            }
          }
        }
      }

      // Collect unique synonyms
      const synSet = new Set();
      meanings.forEach((m) => {
        (m.synonyms || []).forEach((s) => { if (s && s.length < 28) synSet.add(s); });
        (m.definitions || []).forEach((d) => {
          (d.synonyms || []).forEach((s) => { if (s && s.length < 28) synSet.add(s); });
        });
      });

      const result = {
        word: entry.word || word,
        phonetic: entry.phonetic || (ipaObj && ipaObj.text) || '',
        audio: audioObj ? audioObj.audio : '',
        partOfSpeech: firstMeaning.partOfSpeech || '',
        definition: firstDefObj.definition || '',
        example,
        synonyms: Array.from(synSet).slice(0, 8),
        meanings: meanings.slice(0, 3).map((m) => ({
          partOfSpeech: m.partOfSpeech || '',
          definition: (m.definitions && m.definitions[0] && m.definitions[0].definition) || '',
          example: (m.definitions && m.definitions[0] && m.definitions[0].example) || ''
        }))
      };

      cacheSet(cKey, result);
      return result;
    } catch (_) {
      return null;
    }
  }

  // =========================================================================
  // 4. DATAMUSE API (Collocations rel_jjb / rel_jja + Synonyms rel_syn / ml)
  // =========================================================================
  async function fetchCollocations(rawWord) {
    const word = String(rawWord || '').trim().toLowerCase();
    if (!word) return { adjForNoun: [], nounForAdj: [], synonyms: [], related: [] };

    const cKey = `dm_${word}`;
    const cached = cacheGet(cKey);
    if (cached) return cached;

    const enc = encodeURIComponent(word);
    const [jjbRes, jjaRes, synRes, mlRes] = await Promise.allSettled([
      fetchJsonWithTimeout(`https://api.datamuse.com/words?rel_jjb=${enc}&max=10`),
      fetchJsonWithTimeout(`https://api.datamuse.com/words?rel_jja=${enc}&max=10`),
      fetchJsonWithTimeout(`https://api.datamuse.com/words?rel_syn=${enc}&max=10`),
      fetchJsonWithTimeout(`https://api.datamuse.com/words?ml=${enc}&max=10`)
    ]);

    const pickWords = (settled, limit) => {
      if (settled.status !== 'fulfilled' || !Array.isArray(settled.value)) return [];
      return settled.value
        .map((x) => x && x.word)
        .filter((w) => w && w.toLowerCase() !== word && /^[a-z -]+$/i.test(w))
        .slice(0, limit || 8);
    };

    const result = {
      word,
      adjForNoun: pickWords(jjbRes, 8),
      nounForAdj: pickWords(jjaRes, 8),
      synonyms: pickWords(synRes, 8),
      related: pickWords(mlRes, 8)
    };

    const hasAny = result.adjForNoun.length || result.nounForAdj.length || result.synonyms.length || result.related.length;
    if (hasAny) cacheSet(cKey, result);
    return result;
  }

  // =========================================================================
  // 5. MYMEMORY TRANSLATION API (Auto EN -> VI)
  // =========================================================================
  async function translateEnToVi(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return '';
    const norm = text.toLowerCase().slice(0, 120);
    const cKey = `tr_${norm}`;
    const cached = cacheGet(cKey);
    if (cached) return cached;

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 220))}&langpair=en|vi`;
      const json = await fetchJsonWithTimeout(url);
      const translated = json && json.responseData && json.responseData.translatedText ? String(json.responseData.translatedText).trim() : '';
      if (translated && translated.toLowerCase() !== text.toLowerCase() && !/MYMEMORY WARNING/i.test(translated)) {
        cacheSet(cKey, translated);
        return translated;
      }
      return '';
    } catch (_) {
      return '';
    }
  }

  // Combined live lookup for Vocab Hub & Bottom Sheet
  async function lookupWordFull(rawQuery, existingVi) {
    const query = String(rawQuery || '').trim();
    if (!query) return null;
    const isSingle = !/\s/.test(query);

    const [dictSettled, dmSettled, viSettled] = await Promise.allSettled([
      isSingle ? fetchDictionary(query) : Promise.resolve(null),
      fetchCollocations(query),
      existingVi ? Promise.resolve(existingVi) : translateEnToVi(query)
    ]);

    const dict = dictSettled.status === 'fulfilled' ? dictSettled.value : null;
    const dm = dmSettled.status === 'fulfilled' ? dmSettled.value : { adjForNoun: [], nounForAdj: [], synonyms: [], related: [] };
    const vi = viSettled.status === 'fulfilled' ? (viSettled.value || existingVi || '') : (existingVi || '');

    // Build natural collocation phrases (adj + noun or noun + adj)
    const collocations = [];
    if (dm.adjForNoun && dm.adjForNoun.length) {
      dm.adjForNoun.slice(0, 6).forEach((adj) => collocations.push(`${adj} ${query}`));
    }
    if (dm.nounForAdj && dm.nounForAdj.length && collocations.length < 6) {
      dm.nounForAdj.slice(0, 6 - collocations.length).forEach((noun) => collocations.push(`${query} ${noun}`));
    }

    const synMerged = Array.from(new Set([
      ...((dict && dict.synonyms) || []),
      ...(dm.synonyms || []),
      ...((dm.synonyms && dm.synonyms.length >= 4) ? [] : (dm.related || []).slice(0, 4))
    ])).slice(0, 8);

    const cefr = getWordCEFR(query);
    const awlFlag = isAWLWord(query);
    const aclFlag = isACLCollocation(query);
    const hasData = Boolean(dict || vi || collocations.length || synMerged.length);
    if (!hasData) return null;

    return {
      word: (dict && dict.word) || query,
      phonetic: (dict && dict.phonetic) || '',
      audio: (dict && dict.audio) || '',
      partOfSpeech: (dict && dict.partOfSpeech) || '',
      definition: (dict && dict.definition) || '',
      example: (dict && dict.example) || '',
      vi,
      cefr,
      isAWL: awlFlag,
      isACL: aclFlag,
      collocations,
      synonyms: synMerged
    };
  }

  // =========================================================================
  // 6. LANGUAGETOOL PUBLIC API (Deep Grammar & Style Check)
  // =========================================================================
  async function checkGrammarLT(text) {
    const clean = String(text || '').trim();
    if (!clean) return { ok: false, error: 'Vui lòng nhập ít nhất 1 câu tiếng Anh.', matches: [] };

    try {
      const body = new URLSearchParams({
        text: clean.slice(0, 4000),
        language: 'en-GB'
      }).toString();

      const json = await fetchJsonWithTimeout(
        'https://api.languagetool.org/v2/check',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body
        },
        8000
      );

      const rawMatches = Array.isArray(json && json.matches) ? json.matches : [];
      const matches = rawMatches.slice(0, 20).map((m) => {
        const offset = Number(m.offset) || 0;
        const length = Number(m.length) || 0;
        const badText = clean.slice(offset, offset + length);
        const ctxText = (m.context && m.context.text) || badText;
        const ctxOff = (m.context && typeof m.context.offset === 'number') ? m.context.offset : 0;
        const ctxLen = (m.context && typeof m.context.length === 'number') ? m.context.length : badText.length;
        return {
          offset,
          length,
          bad: badText,
          message: m.message || m.shortMessage || 'Cần kiểm tra ngữ pháp/chính tả.',
          category: (m.rule && m.rule.category && m.rule.category.name) || 'Grammar',
          contextBefore: ctxText.slice(0, ctxOff),
          contextTarget: ctxText.slice(ctxOff, ctxOff + ctxLen),
          contextAfter: ctxText.slice(ctxOff + ctxLen),
          replacements: (Array.isArray(m.replacements) ? m.replacements : [])
            .map((r) => r && r.value)
            .filter(Boolean)
            .slice(0, 4)
        };
      });

      return { ok: true, matches };
    } catch (err) {
      return {
        ok: false,
        error: 'Không kết nối được LanguageTool (kiểm tra mạng hoặc thử lại sau vài giây). Bộ soi lỗi offline vẫn hoạt động bình thường!',
        matches: []
      };
    }
  }

  // =========================================================================
  // 7. OXFORD 3000–5000 CEFR MAP (Lazy-load via jsDelivr, compressed ~75 KB)
  // =========================================================================
  let oxfordMap = null;
  let oxfordLoadingPromise = null;

  function loadOxfordFromStorage() {
    if (oxfordMap) return oxfordMap;
    try {
      const raw = localStorage.getItem(OXFORD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 500) {
          oxfordMap = parsed;
          return oxfordMap;
        }
      }
    } catch (_) {}
    return null;
  }

  loadOxfordFromStorage();

  async function loadOxfordCEFR() {
    if (oxfordMap) return oxfordMap;
    if (oxfordLoadingPromise) return oxfordLoadingPromise;

    oxfordLoadingPromise = (async () => {
      try {
        const url = 'https://cdn.jsdelivr.net/gh/tyypgzl/Oxford-5000-words@main/full-word.json';
        const data = await fetchJsonWithTimeout(url, {}, 15000);
        if (!Array.isArray(data)) return null;

        const rank = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
        const compact = {};
        for (let i = 0; i < data.length; i += 1) {
          const val = data[i] && data[i].value;
          if (!val || !val.word || !val.level) continue;
          const w = String(val.word).trim().toLowerCase();
          const lvl = String(val.level).trim().toUpperCase();
          if (!w || !rank[lvl]) continue;
          // Keep the lowest CEFR level (so basic words with secondary C1 meanings aren't over-flagged)
          if (!compact[w] || rank[lvl] < rank[compact[w]]) {
            compact[w] = lvl;
          }
        }

        if (Object.keys(compact).length > 500) {
          oxfordMap = compact;
          try {
            localStorage.setItem(OXFORD_STORAGE_KEY, JSON.stringify(compact));
          } catch (_) {}
        }
        return oxfordMap;
      } catch (_) {
        return null;
      } finally {
        oxfordLoadingPromise = null;
      }
    })();

    return oxfordLoadingPromise;
  }

  function getWordCEFR(rawWord) {
    if (!oxfordMap) return '';
    const w = cleanSingleWord(rawWord);
    if (!w) return '';
    if (oxfordMap[w]) return oxfordMap[w];
    // Simple morphological stem fallback (plural -s, -ed, -ing)
    if (w.endsWith('s') && oxfordMap[w.slice(0, -1)]) return oxfordMap[w.slice(0, -1)];
    if (w.endsWith('es') && oxfordMap[w.slice(0, -2)]) return oxfordMap[w.slice(0, -2)];
    if (w.endsWith('ed') && oxfordMap[w.slice(0, -2)]) return oxfordMap[w.slice(0, -2)];
    if (w.endsWith('ed') && oxfordMap[w.slice(0, -1)]) return oxfordMap[w.slice(0, -1)];
    if (w.endsWith('ing') && oxfordMap[w.slice(0, -3)]) return oxfordMap[w.slice(0, -3)];
    if (w.endsWith('ing') && oxfordMap[w.slice(0, -3) + 'e']) return oxfordMap[w.slice(0, -3) + 'e'];
    return '';
  }

  function isHardCEFR(rawWord) {
    const lvl = getWordCEFR(rawWord);
    return lvl === 'B2' || lvl === 'C1' || lvl === 'C2';
  }

  function isBasicCEFR(rawWord) {
    const lvl = getWordCEFR(rawWord);
    return lvl === 'A1' || lvl === 'A2';
  }

  // =========================================================================
  // 8. WIKIPEDIA REST API (Live IELTS Academic Reading Passages)
  // =========================================================================
  async function fetchAcademicReading(topicSlug) {
    const chosen = topicSlug
      ? (ACADEMIC_TOPICS.find((t) => t.slug === topicSlug) || { slug: topicSlug, vi: topicSlug.replace(/_/g, ' ') })
      : ACADEMIC_TOPICS[Math.floor(Math.random() * ACADEMIC_TOPICS.length)];

    const cKey = `wiki_${chosen.slug.toLowerCase()}`;
    const cached = cacheGet(cKey);
    if (cached) return cached;

    try {
      const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(chosen.slug)}`;
      const json = await fetchJsonWithTimeout(url);
      if (!json || !json.extract) return null;

      const result = {
        slug: chosen.slug,
        vi: chosen.vi,
        title: json.title || chosen.slug.replace(/_/g, ' '),
        description: json.description || '',
        extract: json.extract,
        url: (json.content_urls && json.content_urls.desktop && json.content_urls.desktop.page) || `https://en.wikipedia.org/wiki/${chosen.slug}`
      };
      cacheSet(cKey, result);
      return result;
    } catch (_) {
      return null;
    }
  }

  // =========================================================================
  // 9. AUDIO PLAYER HELPER (Native MP3 with Web Speech API Fallback)
  // =========================================================================
  let currentAudioEl = null;

  function playAudioUrl(url, fallbackFn) {
    if (!url) {
      if (typeof fallbackFn === 'function') fallbackFn();
      return;
    }
    try {
      if (currentAudioEl) {
        currentAudioEl.pause();
        currentAudioEl = null;
      }
      const audio = new Audio(url);
      currentAudioEl = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (typeof fallbackFn === 'function') fallbackFn();
        });
      }
    } catch (_) {
      if (typeof fallbackFn === 'function') fallbackFn();
    }
  }

  // =========================================================================
  // 10. AWL (570 ACADEMIC WORD LIST FAMILIES), ACL COLLOCATIONS, YOUGLISH & SKELL
  // =========================================================================
  const AWL_HEADWORDS = new Set((
    'analyse analyze approach area assess assume authority available benefit concept consist constitute context contract create data define derive distribute economy environment establish estimate evident export factor finance formula function identify income indicate individual interpret involve issue labour labor legal legislate major method occur percent period policy principle proceed process policy require research respond role section sector significant similar source specific structure theory vary ' +
    'achieve acquire administrate affect appropriate aspect assist category chapter commission community complex compute conclude conduct consequent construct consume credit culture design distinct element equate evaluate feature final focus impact injure institute invest item journal maintain normal obtain participate perceive positive potential previous primary purchase range region regulate relevant reside resource restrict secure seek select site strategy survey text tradition transfer ' +
    'alternative circumstance comment compensate component consent considerable constant constrain contribute convene coordinate core corporate correspond criteria deduce demonstrate document dominate emphasis ensure exclude framework fund illustrate immigrate imply initial instance interact justify layer link locate maximise maximize minor negate outcome partner philosophy physical proportion publish react register rely remove scheme sequence sex shift specify sufficient task technical technique technology valid volume ' +
    'access adequate annual apparent approximate attitude attribute civil code commit communicate concentrate confer contrast cycle debate despite dimension domestic emerge error ethnic goal grant hence hypothesis implement implicate impose integrate internal investigate job label mechanism obvious occupy option output overall parallel parameter phase predict principal prior professional project promote regime resolve retain series statistic status stress subsequent sum summary undertake ' +
    'academy adjust alter amend aware capacity challenge clause compound conflict consult contact decline discrete draft enable energy enforce entity equivalent evolve expand expose external facilitate fundamental generate generation image liberal licence license logic margin medical mental modify monitor network notion objective orient perspective precise prime psychology pursue ratio reject revenue stable style substitute sustain symbol target transit trend version welfare whereas ' +
    'abstract accurate acknowledge aggregate allocate assign attach author bond brief capable cite cooperate discriminate display diverse domain edit enhance estate exceed expert explicit federal fee flexible furthermore gender ignore incentive incidence incorporate index inhibit initiate input instruct intelligence interval lecture migrate minimum ministry motive neutral nevertheless overseas precede presume rational recover reveal scope subsidiary tape trace transform transport underlie utilise utilize ' +
    'adapt adult advocate aid channel chemical classic comprehensive comprise confirm contrary convert couple decade definite deny differentiate dispose dynamic eliminate empirical equip extract file finite foundation globe grade guarantee hierarchy identical ideology infer innovate insert intervene isolate media mode paradigm phenomenon priority prohibit publication quote release reverse simulate sole somewhat submit successor survive thesis topic transmit ultimate unique visible voluntary ' +
    'abandon accompany accumulate ambiguous append appreciate arbitrary automate bias chart clarify commodity complement conform contemporary contradict crucial currency denote detect deviate displace drama eventual exhibit exploit fluctuate guideline highlight implicit induce inevitable infrastructure inspect intense manipulate minimise minimize nuclear offset paragraph plus practitioner predominant prospect radical random reinforce restore revise schedule tense terminate theme thereby uniform vehicle via virtual visual widespread ' +
    'accommodate analogy anticipate assure attain behalf bulk cease coherent coincide commence compatible concurrent confine controversy converse device devote diminish distort duration erode ethic format founded inherent insight integral intermediate manual mature mediate medium military minimal mutual norm overlap passive portion preliminary protocol qualitative refine relax restrain revolution rigid route scenario sphere subordinate supplement suspend team temporary trigger unify violate vision ' +
    'adjacent albeit assemble collapse colleague compile conceive convince depress encounter enormous forthcoming incline integrity intrinsic invoke levy likewise nonetheless notwithstanding odd ongoing panel persist pose reluctance so-called straightforward undergo whereby'
  ).trim().split(/\s+/));

  const ACL_PHRASES = new Set([
    'crucial role', 'vital role', 'significant increase', 'significant impact', 'significant proportion',
    'adverse effect', 'detrimental effect', 'positive impact', 'negative impact', 'carbon emissions',
    'renewable energy', 'public transport', 'social isolation', 'economic growth', 'living standards',
    'mental health', 'mental well-being', 'public health', 'practical skills', 'academic performance',
    'personal discipline', 'accessible education', 'higher education', 'conventional classrooms',
    'sustainable development', 'sustainable lifestyle', 'traffic congestion', 'climate change',
    'financial burden', 'data privacy', 'critical thinking', 'artificial intelligence', 'routine tasks',
    'work-life balance', 'upward trend', 'downward trend', 'dominant share', 'largest share',
    'allocate funding', 'implement regulations', 'stricter regulations', 'tax incentives',
    'boost productivity', 'broaden horizons', 'public awareness', 'digital divide', 'human judgment',
    'sedentary lifestyle', 'remote work', 'cost-effective', 'take measures', 'address an issue',
    'pose a threat', 'conduct research', 'collect data', 'raise awareness', 'reduce emissions',
    'draw a conclusion', 'make progress', 'gain experience', 'growing concern', 'long-term benefits',
    'primary cause', 'feasible solution', 'heavily reliant', 'single-use plastics', 'urban sprawl',
    'income inequality', 'quality of life', 'sense of community', 'face-to-face interaction'
  ]);

  const AWL_SUFFIXES = [
    'isation', 'ization', 'ational', 'ibility', 'ability', 'iveness', 'fulness',
    'ically', 'iously', 'ations', 'ments', 'ities', 'ances', 'ences', 'ative',
    'ation', 'ition', 'ision', 'ingly', 'edly', 'ment', 'ness', 'able', 'ible',
    'ance', 'ence', 'ally', 'ised', 'ized', 'ises', 'izes', 'ing', 'ion', 'ity',
    'ive', 'ous', 'ial', 'ual', 'ary', 'ory', 'ize', 'ise', 'ate', 'ify', 'al',
    'ic', 'ed', 'er', 'or', 'es', 'ly', 's'
  ];

  function isAWLWord(rawWord) {
    const clean = String(rawWord || '').trim().toLowerCase().replace(/[^a-z -]/g, '');
    if (!clean) return false;
    const parts = clean.split(/\s+/);
    for (let p = 0; p < parts.length; p += 1) {
      const w = parts[p];
      if (w.length < 3) continue;
      if (AWL_HEADWORDS.has(w)) return true;
      for (let i = 0; i < AWL_SUFFIXES.length; i += 1) {
        const suf = AWL_SUFFIXES[i];
        if (w.length - suf.length >= 3 && w.endsWith(suf)) {
          const stem = w.slice(0, -suf.length);
          if (AWL_HEADWORDS.has(stem) || AWL_HEADWORDS.has(stem + 'e') || AWL_HEADWORDS.has(stem + 'y')) {
            return true;
          }
          if (stem.endsWith('i') && AWL_HEADWORDS.has(stem.slice(0, -1) + 'y')) return true;
          if (stem.length >= 4 && stem[stem.length - 1] === stem[stem.length - 2] && AWL_HEADWORDS.has(stem.slice(0, -1))) {
            return true;
          }
        }
      }
    }
    return false;
  }

  function isACLCollocation(rawPhrase) {
    const clean = String(rawPhrase || '').trim().toLowerCase().replace(/[^a-z -]/g, '').replace(/\s+/g, ' ');
    if (!clean || !clean.includes(' ')) return false;
    if (ACL_PHRASES.has(clean)) return true;
    const words = clean.split(' ');
    if (words.length >= 2 && words.length <= 4) {
      // Multi-word academic collocation containing at least 1 AWL word and no trivial filler-only words
      const awlHits = words.filter((w) => w.length >= 4 && isAWLWord(w)).length;
      if (awlHits >= 1 && words.every((w) => w.length >= 2)) return true;
    }
    return false;
  }

  function getYouGlishUrl(rawWord) {
    const clean = String(rawWord || '').trim().replace(/\s*\([^)]*\)/g, '');
    return `https://youglish.com/pronounce/${encodeURIComponent(clean)}/english`;
  }

  function getSkellUrl(rawWord) {
    const clean = String(rawWord || '').trim().replace(/\s*\([^)]*\)/g, '');
    return `https://skell.sketchengine.eu/#result?lang=en&query=${encodeURIComponent(clean)}&f=concordance`;
  }

  return {
    ACADEMIC_TOPICS,
    fetchDictionary,
    fetchCollocations,
    translateEnToVi,
    lookupWordFull,
    checkGrammarLT,
    loadOxfordCEFR,
    getWordCEFR,
    isHardCEFR,
    isBasicCEFR,
    isAWLWord,
    isACLCollocation,
    getYouGlishUrl,
    getSkellUrl,
    fetchAcademicReading,
    playAudioUrl,
    getCacheStats,
    clearCache
  };
})();
