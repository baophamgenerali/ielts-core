/* ==========================================================================
   IELTS CORE OS — Official IELTS Band Descriptors Rubric Engine (2023–2025)
   5-Step Grading Pipeline:
     1. Hard Cap Gate (≤20 real words → Band 1; WT1 missing Overview/data → TA ≤ 5;
        WT2 missing part → TR ≤ 5; scarce complex sentences → GRA ≤ 4)
     2. Hybrid Scoring (Offline Rubric + LanguageTool API + Oxford 5000 / AWL 570)
        with 4 integer bands (1–9), 1 verbatim evidence sentence & 1 +0.5 action
     3. Official IELTS Rounding (0.25 → 0.5, 0.75 → +1.0) + Writing Composite (1:2)
     4. Auto-diff Corrected Version (preserving writer's ideas)
     5. Auto-logging recurring mistakes to Dexie.mistakes with grammar lesson links
   Plus: Speaking Voice Lab Analyzer (FC · LR · GRA auto; P strictly audio-only!)
   ========================================================================== */

window.IELTS_RUBRIC = (function () {
  'use strict';

  // Official IELTS rounding: .25 -> .5, .75 -> +1.0
  function roundIeltsBand(raw) {
    const clamped = Math.max(1.0, Math.min(9.0, Number(raw) || 1.0));
    return Math.floor(clamped * 2 + 0.5 + 1e-9) / 2;
  }

  function computeWritingComposite(task1Band, task2Band) {
    if (!task1Band || !task2Band) return null;
    return roundIeltsBand((Number(task1Band) + 2 * Number(task2Band)) / 3);
  }

  function splitSentences(text) {
    return String(text || '')
      .replace(/\s+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 2);
  }

  function splitParagraphs(text) {
    return String(text || '')
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
  }

  function tokenizeWords(text) {
    const m = String(text || '').toLowerCase().match(/[a-z0-9]+(?:'[a-z]+)?%?/g);
    return m || [];
  }

  function tokenizeAlphaWords(text) {
    const m = String(text || '').toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g);
    return m || [];
  }

  // Count words excluding 5+ word verbatim sequences copied from the prompt
  function computeEffectiveWordCount(essay, promptText) {
    const essayTokens = tokenizeWords(essay);
    const totalWords = essayTokens.length;
    if (!promptText || totalWords === 0) {
      return { totalWords, copiedWords: 0, effectiveWords: totalWords };
    }
    const promptTokens = tokenizeWords(promptText);
    if (promptTokens.length < 5) {
      return { totalWords, copiedWords: 0, effectiveWords: totalWords };
    }
    const prompt5Grams = new Set();
    for (let i = 0; i <= promptTokens.length - 5; i += 1) {
      prompt5Grams.add(promptTokens.slice(i, i + 5).join(' '));
    }
    const copiedIdx = new Set();
    for (let i = 0; i <= essayTokens.length - 5; i += 1) {
      const gram = essayTokens.slice(i, i + 5).join(' ');
      if (prompt5Grams.has(gram)) {
        for (let k = 0; k < 5; k += 1) copiedIdx.add(i + k);
      }
    }
    const copiedWords = copiedIdx.size;
    return {
      totalWords,
      copiedWords,
      effectiveWords: Math.max(0, totalWords - copiedWords)
    };
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // REGEX DETECTORS FOR OFFICIAL RUBRIC CRITERIA
  // =========================================================================
  const OVERVIEW_RE = /\b(overall|in general|generally speaking|it is clear that|it is evident that|it can be seen that|at first glance|the most noticeable|the most striking|on the whole|broadly speaking)\b/i;
  const DATA_RE = /(\d+(?:\.\d+)?%?|\b(?:percent|per cent|million|billion|thousand|half|quarter|third|twice|three times|double|triple)\b)/i;
  const COMPLEX_RE = /\b(although|though|even though|whereas|while|because|since|if|unless|whether|which|who|whose|where|when|once|after which|before|despite|in spite of|not only|so that|provided that|in order to)\b/i;
  const COHESIVE_RE = /\b(overall|however|in contrast|by contrast|on the other hand|on the one hand|furthermore|moreover|in addition|consequently|as a result|therefore|thus|firstly|secondly|finally|initially|subsequently|meanwhile|similarly|for example|for instance|in conclusion|to conclude|nevertheless|admittedly|regarding|turning to)\b/gi;
  const REFERENCING_RE = /\b(this|these|that|those|such|they|them|their|it|its|the former|the latter)\b/gi;
  const PASSIVE_OR_HEDGE_RE = /\b((?:is|are|was|were|be|been)\s+[a-z]{3,}(?:ed|en|built|made|shown|seen|given|taken|grown|sold|used|done)|tend(?:s)? to|may|might|could|is projected to|is expected to|is predicted to|is forecast to|likely to)\b/gi;
  const CONTRACTIONS_RE = /\b(don't|doesn't|didn't|can't|won't|isn't|aren't|wasn't|weren't|haven't|hasn't|it's|that's|there's|i'm|you're|we're|they're|cuz)\b/gi;
  const INFORMAL_RE = /\b(stuff|things|kids|get rid of|for sure|etc\.?|a lot of|awesome|super|gonna|wanna)\b|!/gi;
  const OVERGEN_RE = /\b(everyone|everybody|nobody|always|never|all people)\b/gi;
  const STATIC_CHANGE_RE = /\b(rose|risen|rise|fell|fallen|fall|increased|increase|decreased|decrease|declined|decline|dropped|drop|trend|peaked|peak|fluctuated|fluctuate)\b/gi;
  const BAD_PASSIVE_RE = /\b(was|were|is|are|been)\s+(remained|happened|occurred|appeared)\b/gi;

  // =========================================================================
  // SAFE AUTO-CORRECTOR (PRESERVES WRITER'S EXACT IDEAS) + DIFF GENERATOR
  // =========================================================================
  const SAFE_REPLACEMENTS = [
    [/\bdon't\b/gi, 'do not'],
    [/\bdoesn't\b/gi, 'does not'],
    [/\bdidn't\b/gi, 'did not'],
    [/\bcan't\b/gi, 'cannot'],
    [/\bwon't\b/gi, 'will not'],
    [/\bisn't\b/gi, 'is not'],
    [/\baren't\b/gi, 'are not'],
    [/\bwasn't\b/gi, 'was not'],
    [/\bweren't\b/gi, 'were not'],
    [/\bhaven't\b/gi, 'have not'],
    [/\bhasn't\b/gi, 'has not'],
    [/\bit's\b/gi, 'it is'],
    [/\bthat's\b/gi, 'that is'],
    [/\bthere's\b/gi, 'there is'],
    [/\bcuz\b/gi, 'because'],
    [/\bkids\b/gi, 'children'],
    [/\bget rid of\b/gi, 'eliminate'],
    [/\ba lot of\b/gi, 'a large number of'],
    [/\bstuff\b/gi, 'items'],
    [/\bfor sure\b/gi, 'certainly'],
    [/\beveryone\b/gi, 'many people'],
    [/\beverybody\b/gi, 'many people'],
    [/,\s*that\b/gi, ', which'],
    [/\b(was|were|is|are)\s+remained\b/gi, 'remained'],
    [/\b(was|were|is|are)\s+happened\b/gi, 'happened'],
    [/\b(was|were|is|are)\s+occurred\b/gi, 'occurred'],
    [/(\b(?:Although|Even though)\b[^.!?]{3,100}?),\s*but\b/gi, '$1,'],
    [/!/g, '.']
  ];

  function buildCorrectedVersion(originalText, ltMatches) {
    let text = String(originalText || '');

    // 1. Apply LanguageTool top replacements from right to left so offsets stay intact
    if (Array.isArray(ltMatches) && ltMatches.length) {
      const sorted = ltMatches
        .filter((m) => typeof m.offset === 'number' && m.length > 0 && Array.isArray(m.replacements) && m.replacements[0])
        .sort((a, b) => b.offset - a.offset);
      let lastStart = Infinity;
      sorted.forEach((m) => {
        if (m.offset + m.length <= lastStart) {
          text = text.slice(0, m.offset) + m.replacements[0] + text.slice(m.offset + m.length);
          lastStart = m.offset;
        }
      });
    }

    // 2. Apply deterministic IELTS Academic Style & Grammar trap fixes
    SAFE_REPLACEMENTS.forEach(([re, rep]) => {
      text = text.replace(re, rep);
    });

    return text;
  }

  function buildWordDiffHtml(originalText, correctedText) {
    const orig = String(originalText || '').trim();
    const corr = String(correctedText || '').trim();
    if (!orig) return { origHtml: '', corrHtml: '', hasChanges: false };
    if (orig === corr) {
      return { origHtml: escHtml(orig), corrHtml: escHtml(corr), hasChanges: false };
    }

    let parts = [];
    if (window.Diff && typeof window.Diff.diffWords === 'function') {
      parts = window.Diff.diffWords(orig, corr);
    } else {
      parts = [{ removed: true, value: orig }, { added: true, value: corr }];
    }

    let origHtml = '';
    let corrHtml = '';
    parts.forEach((p) => {
      const safe = escHtml(p.value).replace(/\n/g, '<br>');
      if (p.removed) {
        origHtml += `<mark class="rubric-del">${safe}</mark>`;
      } else if (p.added) {
        corrHtml += `<mark class="rubric-add">${safe}</mark>`;
      } else {
        origHtml += safe;
        corrHtml += safe;
      }
    });

    return { origHtml, corrHtml, hasChanges: true };
  }

  // =========================================================================
  // MAP LANGUAGE TOOL / RUBRIC MISTAKES TO REMEDY LESSONS
  // =========================================================================
  const LEGACY_TO_KNOW_ID = {
    'wt1-dynamic': 'writing-t1-dynamic',
    'wt1-static': 'writing-t1-static',
    'wt1-process': 'writing-t1-process',
    'wt1-maps': 'writing-t1-maps',
    'wt1-mixed': 'writing-t1-mixed',
    'wt1-future': 'writing-t1-future',
    'wt1-table-pie': 'writing-t1-table-pie',
    'wt2-opinion': 'writing-t2-opinion',
    'wt2-discussion': 'writing-t2-discussion',
    'wt2-outweigh': 'writing-t2-outweigh',
    'wt2-problem-solution': 'writing-t2-problem-solution',
    'wt2-two-part': 'writing-t2-two-part',
    'wt2-paragraph-style': 'writing-t2-academic-style',
    'gram-relative': 'grammar-relative',
    'gram-although-despite': 'grammar-concession',
    'gram-concession': 'grammar-concession',
    'gram-stative': 'grammar-stative',
    'gram-passive': 'grammar-passive-maps',
    'gram-hedging': 'grammar-hedging',
    'gram-usedto-would': 'grammar-usedto-would',
    'gram-sva': 'grammar-sva',
    'gram-present-tenses': 'grammar-present-tenses',
    'gram-conditionals': 'grammar-conditionals',
    'gram-participle': 'grammar-participle',
    'gram-articles': 'grammar-articles',
    'gram-comparisons': 'grammar-comparison',
    'gram-past-perfect': 'grammar-past-perfect',
    'gram-tenses': 'grammar-past-perfect',
    'gram-gerund-inf': 'grammar-gerund-inf',
    'gram-inversion-cleft': 'grammar-inversion-cleft'
  };

  function toKnowId(id) {
    return LEGACY_TO_KNOW_ID[id] || id || 'writing-t2-opinion';
  }

  function mapLtCategoryToLesson(cat, msg) {
    const blob = `${cat || ''} ${msg || ''}`.toLowerCase();
    if (/article|determiner|\ba\b|\ban\b|\bthe\b/.test(blob)) return { category: 'Mạo từ (Articles)', lessonId: 'grammar-articles' };
    if (/agreement|subject|singular|plural|verb/.test(blob)) return { category: 'Hòa hợp Chủ - Vị (SVA)', lessonId: 'grammar-sva' };
    if (/passive|participle/.test(blob)) return { category: 'Bị động (Passive)', lessonId: 'grammar-passive-maps' };
    if (/tense|past|present|perfect/.test(blob)) return { category: 'Thì động từ (Tenses)', lessonId: 'grammar-past-perfect' };
    if (/relative|which|that|who/.test(blob)) return { category: 'Mệnh đề quan hệ', lessonId: 'grammar-relative' };
    if (/spelling|typo/.test(blob)) return { category: 'Chính tả (Spelling)', lessonId: 'writing-t2-academic-style' };
    return { category: cat || 'Ngữ pháp (Grammar)', lessonId: 'grammar-sva' };
  }

  // =========================================================================
  // CORE 5-STEP WRITING GRADER
  // =========================================================================
  async function gradeWriting(opts) {
    const text = String((opts && opts.text) || '').trim();
    const lesson = (opts && opts.lesson) || { id: 'wt2-opinion', category: 'wt2', title: 'Writing' };
    const promptText = String((opts && opts.prompt) || '');
    const useLiveLT = opts && opts.useLiveLT !== false;
    const isT1 = lesson.category === 'wt1';
    const isT2 = !isT1;
    const liveApi = window.IELTS_LIVE_API || null;
    const db = window.IELTS_DB || null;
    const vocabBank = (window.IELTS_DATA && window.IELTS_DATA.VOCAB_BANK) || [];

    const wcInfo = computeEffectiveWordCount(text, promptText);
    const sentences = splitSentences(text);
    const paragraphs = splitParagraphs(text);
    const tokens = tokenizeWords(text);
    const alphaTokens = tokenizeAlphaWords(text);
    const uniqueTokens = new Set(alphaTokens);
    const ttr = alphaTokens.length ? uniqueTokens.size / alphaTokens.length : 0;

    // Optional LanguageTool live call
    let ltData = opts && opts.ltResult ? opts.ltResult : null;
    if (!ltData && useLiveLT && liveApi && typeof liveApi.checkGrammarLT === 'function' && wcInfo.totalWords >= 4) {
      try {
        ltData = await liveApi.checkGrammarLT(text);
      } catch (_) {
        ltData = { ok: false, matches: [] };
      }
    }
    const ltMatches = (ltData && ltData.ok && Array.isArray(ltData.matches)) ? ltData.matches : [];

    // Detected mistakes to push to Dexie.mistakes
    const detectedMistakes = [];
    const hardCaps = []; // { code, maxBand, reason }
    let capAll = 9;
    let capTA = 9;
    let capGRA = 9;

    const lessonKnowId = toKnowId(lesson.knowId || lesson.id);

    // -----------------------------------------------------------------------
    // STEP 1: HARD CAP GATE (QUÉT TRẦN ĐIỂM)
    // -----------------------------------------------------------------------
    if (wcInfo.effectiveWords <= 20) {
      capAll = 1;
      hardCaps.push({
        code: 'ALL ≤ 1',
        maxBand: 1,
        knowId: lessonKnowId,
        reason: `Bài chỉ có ${wcInfo.effectiveWords} từ thực (trừ ${wcInfo.copiedWords} từ chép đề) <= 20 từ: khóa tối đa Band 1 cả 4 tiêu chí.`
      });
    }

    const hasOverview = OVERVIEW_RE.test(text);
    const hasData = DATA_RE.test(text);
    const hasStaticChangeTrap = lesson.id === 'wt1-static' && STATIC_CHANGE_RE.test(text);

    if (isT1) {
      if (!hasOverview) {
        capTA = Math.min(capTA, 5);
        hardCaps.push({
          code: 'TA ≤ 5',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: 'Task 1 thiếu đoạn/tín hiệu Overview (Overall, In general, It is clear that...): khóa TA tối đa Band 5.'
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Thiếu Overview (Task 1)',
          lessonId: lessonKnowId,
          original: (sentences[0] || text).slice(0, 100),
          fix: 'Overall, it is clear that [xu hướng 1] while [xu hướng 2].',
          rule: 'Task 1 Academic bắt buộc có đoạn Overview không ghi số liệu để vượt trần TA Band 5.'
        });
      }
      if (!hasData && lesson.id !== 'wt1-process') {
        capTA = Math.min(capTA, 5);
        hardCaps.push({
          code: 'TA ≤ 5',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: 'Task 1 thiếu số liệu dẫn chứng (con số / %): khóa TA tối đa Band 5.'
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Thiếu số liệu (Task 1)',
          lessonId: lessonKnowId,
          original: (sentences[sentences.length - 1] || text).slice(0, 100),
          fix: 'Minh họa bằng số liệu cụ thể (VD: rose from 20% to 45% in 2020).',
          rule: 'Body Task 1 phải có số liệu dẫn chứng chính xác từ biểu đồ để vượt TA Band 5.'
        });
      }
      if (hasStaticChangeTrap) {
        capTA = Math.min(capTA, 5);
        hardCaps.push({
          code: 'TA ≤ 5',
          maxBand: 5,
          knowId: 'writing-t1-static',
          reason: 'Biểu đồ Static (1 mốc thời gian) nhưng dùng động từ biến đổi (rose/fell/increased): khóa TA tối đa Band 5.'
        });
      }
    }

    // Task 2 dual-part coverage check
    let t2MissingPart = '';
    if (isT2) {
      const lower = text.toLowerCase();
      if (lesson.id === 'wt2-discussion') {
        const hasTwoSides = /\b(on the one hand|some people|supporters|proponents)\b/i.test(lower) && /\b(on the other hand|others|however|critics|opponents|conversely)\b/i.test(lower);
        const hasOwnView = /\b(in my opinion|i believe|i agree|from my perspective|my view|personally)\b/i.test(lower);
        if (!hasTwoSides || !hasOwnView) {
          t2MissingPart = 'Dạng Discussion cần đủ 2 quan điểm (Body 1 & Body 2) VÀ nêu rõ ý kiến cá nhân.';
        }
      } else if (lesson.id === 'wt2-outweigh') {
        const hasPos = /\b(advantage|benefit|positive|merit|convenien|improve|gain)\b/i.test(lower);
        const hasNeg = /\b(disadvantage|drawback|negative|risk|problem|concern|harm)\b/i.test(lower);
        const hasWeigh = /\b(outweigh|greater than|more significant|far more|heavier|exceed)\b/i.test(lower);
        if (!hasPos || !hasNeg || !hasWeigh) {
          t2MissingPart = 'Dạng Outweigh cần phân tích cả mặt lợi + mặt hại và chốt rõ bên nào nặng hơn (outweigh).';
        }
      } else if (lesson.id === 'wt2-problem-solution') {
        const hasProb = /\b(cause|reason|problem|issue|challenge|lead to|result in)\b/i.test(lower);
        const hasSol = /\b(solution|measure|government|should|tackle|address|solve|implement|policy)\b/i.test(lower);
        if (!hasProb || !hasSol) {
          t2MissingPart = 'Dạng Problem-Solution cần đủ cả 2 vế: Nguyên nhân/Vấn đề VÀ Giải pháp khớp 1-1.';
        }
      } else if (lesson.id === 'wt2-two-part') {
        if (paragraphs.length < 2 && sentences.length < 4) {
          t2MissingPart = 'Dạng Two-Part Question cần chia rõ 2 đoạn trả lời đủ cả 2 câu hỏi của đề.';
        }
      } else {
        const hasStance = /\b(agree|disagree|believe|opinion|view|convinced|support|oppose|argue that)\b/i.test(lower);
        if (!hasStance) {
          t2MissingPart = 'Chưa thấy câu nêu lập trường rõ ràng (I completely agree / strongly disagree / I believe that...).';
        }
      }

      if (t2MissingPart) {
        capTA = Math.min(capTA, 5);
        hardCaps.push({
          code: 'TR ≤ 5',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: `Thiếu vế yêu cầu đề bài: ${t2MissingPart} Khóa TR tối đa Band 5.`
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Thiếu vế / Lập trường (Task 2)',
          lessonId: lessonKnowId,
          original: (sentences[0] || text).slice(0, 100),
          fix: t2MissingPart,
          rule: 'Task 2 thiếu 1 vế câu hỏi hoặc thiếu lập trường rõ ràng bị chặn TR tối đa Band 5.'
        });
      }
    }

    // Complex sentence gate (GRA ≤ 4)
    const complexSentences = sentences.filter((s) => COMPLEX_RE.test(s));
    const complexRatio = sentences.length ? complexSentences.length / sentences.length : 0;
    if (sentences.length >= 2 && (complexSentences.length === 0 || complexRatio < 0.25)) {
      capGRA = Math.min(capGRA, 4);
      hardCaps.push({
        code: 'GRA ≤ 4',
        maxBand: 4,
        knowId: 'grammar-concession',
        reason: `Thiếu câu phức (${complexSentences.length}/${sentences.length} câu dùng while, although, which, whereas...): khóa GRA tối đa Band 4.`
      });
      detectedMistakes.push({
        skill: 'writing',
        category: 'Thiếu câu phức (GRA)',
        lessonId: 'grammar-concession',
        original: (sentences[0] || text).slice(0, 100),
        fix: 'Gộp 2 câu đơn bằng Although / Whereas / While / , which / because.',
        rule: 'Ít hơn 25% câu phức khiến điểm Grammatical Range bị khóa ở Band 4.'
      });
    }

    // Offline grammar/style traps
    const contractions = text.match(CONTRACTIONS_RE) || [];
    const informals = text.match(INFORMAL_RE) || [];
    const overgens = isT2 ? (text.match(OVERGEN_RE) || []) : [];
    const badPassives = text.match(BAD_PASSIVE_RE) || [];
    const hasCommaThat = /,\s*that\b/i.test(text);
    const hasAlthoughBut = /\b(although|even though)\b[^.!?]*\bbut\b/i.test(text);

    if (contractions.length || informals.length) {
      const sample = [...new Set([...contractions, ...informals])].slice(0, 4).join(', ');
      detectedMistakes.push({
        skill: 'writing',
        category: 'Văn phong suồng sã / Viết tắt',
        lessonId: 'writing-t2-academic-style',
        original: sample,
        fix: 'Viết đầy đủ (do not, cannot, children, eliminate, factors) và bỏ dấu "!".',
        rule: 'IELTS Writing Academic cấm viết tắt (don’t, it’s) và từ suồng sã (kids, stuff, a lot of).'
      });
    }
    if (overgens.length) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Vơ đũa cả nắm (Thiếu Hedging)',
        lessonId: 'grammar-hedging',
        original: [...new Set(overgens)].join(', '),
        fix: 'Đổi sang Hedging: many people / tend to / often / may.',
        rule: 'Tránh everyone/always/never trong Writing Task 2 bằng ngôn ngữ trung dung (Hedging).'
      });
    }
    if (hasCommaThat) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Mệnh đề quan hệ (, that)',
        lessonId: 'grammar-relative',
        original: ', that',
        fix: ', which',
        rule: 'Tuyệt đối CẤM dùng "that" sau dấu phẩy trong mệnh đề quan hệ không xác định.'
      });
    }
    if (hasAlthoughBut) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Although ... but',
        lessonId: 'grammar-concession',
        original: 'Although ..., but ...',
        fix: 'Although [S+V], [S+V] (bỏ "but").',
        rule: 'Không bao giờ dùng "but" trong cùng câu đã có "Although / Even though".'
      });
    }
    if (badPassives.length) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Bị động Nội động từ',
        lessonId: 'grammar-passive-maps',
        original: badPassives[0],
        fix: 'remained / happened / occurred (chủ động)',
        rule: 'Các nội động từ remain, happen, occur, appear KHÔNG chia bị động.'
      });
    }

    // Add top LanguageTool errors into detectedMistakes
    ltMatches.slice(0, 5).forEach((m) => {
      const mapped = mapLtCategoryToLesson(m.category, m.message);
      detectedMistakes.push({
        skill: 'writing',
        category: mapped.category,
        lessonId: mapped.lessonId,
        original: m.bad || m.contextTarget || '',
        fix: (m.replacements && m.replacements[0]) || 'Kiểm tra lại ngữ pháp câu này',
        rule: m.message
      });
    });

    // -----------------------------------------------------------------------
    // STEP 2: HYBRID 4-CRITERIA SCORING (INTEGERS 1–9)
    // -----------------------------------------------------------------------
    const targetWords = isT1 ? 150 : 250;

    // 2A. TA / TR
    let taRaw = 5.5;
    if (wcInfo.effectiveWords >= targetWords) taRaw += 1.0;
    else if (wcInfo.effectiveWords >= Math.round(targetWords * 0.6)) taRaw += 0.3;
    else if (wcInfo.effectiveWords < 60) taRaw -= 1.0;

    if (isT1) {
      if (hasOverview) taRaw += 0.7;
      if (hasData) taRaw += 0.5;
      if (paragraphs.length >= 3) taRaw += 0.4;
    } else {
      if (!t2MissingPart) taRaw += 0.8;
      if (paragraphs.length >= 4) taRaw += 0.5;
      if (/\b(for example|for instance|such as|this means that|as a result|consequently)\b/i.test(text)) taRaw += 0.5;
    }
    if (overgens.length > 0) taRaw -= 0.4;
    const taBand = Math.max(1, Math.min(9, capAll, capTA, Math.round(taRaw)));

    // 2B. CC (Coherence & Cohesion)
    const cohesiveHits = text.match(COHESIVE_RE) || [];
    const uniqueCohesives = new Set(cohesiveHits.map((x) => x.toLowerCase()));
    const refHits = text.match(REFERENCING_RE) || [];
    let ccRaw = 5.0;
    if (paragraphs.length >= 4) ccRaw += 1.2;
    else if (paragraphs.length >= 2) ccRaw += 0.6;
    if (uniqueCohesives.size >= 4) ccRaw += 1.0;
    else if (uniqueCohesives.size >= 2) ccRaw += 0.5;
    if (refHits.length >= 3) ccRaw += 0.6;
    // Penalize mechanical overuse of linkers (>45% of sentences starting with basic linkers)
    if (sentences.length >= 4 && cohesiveHits.length > sentences.length * 0.9) ccRaw -= 0.5;
    const ccBand = Math.max(1, Math.min(9, capAll, Math.round(ccRaw)));

    // 2C. LR (Lexical Resource — Oxford CEFR B2/C1 + AWL 570 + Curated Vocab)
    let b2c1Count = 0;
    let awlCount = 0;
    const foundAcademicWords = [];
    uniqueTokens.forEach((w) => {
      if (w.length < 4) return;
      const cefr = liveApi ? liveApi.getWordCEFR(w) : '';
      const isAwl = liveApi ? liveApi.isAWLWord(w) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2') {
        b2c1Count += 1;
        if (foundAcademicWords.length < 8) foundAcademicWords.push(`${w} (${cefr})`);
      }
      if (isAwl) {
        awlCount += 1;
        if (!foundAcademicWords.some((x) => x.startsWith(w + ' ')) && foundAcademicWords.length < 8) {
          foundAcademicWords.push(`${w} (AWL)`);
        }
      }
    });
    const curatedHits = vocabBank.filter((v) => {
      const b = String(v.base || '').toLowerCase();
      return b.length >= 5 && text.toLowerCase().includes(b);
    }).length;
    const academicPct = uniqueTokens.size ? Math.round(((b2c1Count + awlCount) / uniqueTokens.size) * 100) : 0;

    let lrRaw = 5.0;
    if (academicPct >= 18 || (awlCount + curatedHits) >= 6) lrRaw += 1.8;
    else if (academicPct >= 10 || (awlCount + curatedHits) >= 3) lrRaw += 1.0;
    else if (awlCount + curatedHits >= 1) lrRaw += 0.4;
    if (ttr >= 0.62 && tokens.length >= 50) lrRaw += 0.6;
    if (contractions.length || informals.length) lrRaw -= 0.8;
    const lrBand = Math.max(1, Math.min(9, capAll, Math.round(lrRaw)));

    // 2D. GRA (Grammatical Range & Accuracy)
    const passiveHedgeHits = text.match(PASSIVE_OR_HEDGE_RE) || [];
    const offlineGramErrs = contractions.length + badPassives.length + (hasCommaThat ? 1 : 0) + (hasAlthoughBut ? 1 : 0);
    const totalGramErrs = ltMatches.length + offlineGramErrs;
    const errPer100 = tokens.length ? (totalGramErrs / tokens.length) * 100 : 0;

    let graRaw = 5.2;
    if (complexRatio >= 0.5) graRaw += 1.4;
    else if (complexRatio >= 0.3) graRaw += 0.7;
    if (passiveHedgeHits.length >= 2) graRaw += 0.6;
    if (errPer100 === 0 && tokens.length >= 40) graRaw += 0.6;
    else if (errPer100 > 8) graRaw -= 1.2;
    else if (errPer100 > 4) graRaw -= 0.6;
    const graBand = Math.max(1, Math.min(9, capAll, capGRA, Math.round(graRaw)));

    // -----------------------------------------------------------------------
    // EVIDENCE SENTENCE & CONCRETE +0.5 BAND ACTION PER CRITERION
    // -----------------------------------------------------------------------
    const firstSent = sentences[0] || text.slice(0, 120);
    const overviewSent = sentences.find((s) => OVERVIEW_RE.test(s)) || firstSent;
    const cohesiveSent = sentences.find((s) => COHESIVE_RE.test(s)) || sentences[Math.min(1, sentences.length - 1)] || firstSent;
    const complexSent = complexSentences[0] || firstSent;
    const vocabSent = sentences.find((s) => foundAcademicWords.some((fw) => s.toLowerCase().includes(fw.split(' ')[0]))) || sentences[Math.min(2, sentences.length - 1)] || firstSent;

    const criteria = [
      {
        code: isT1 ? 'TA' : 'TR',
        name: isT1 ? 'Task Achievement' : 'Task Response',
        band: taBand,
        capped: capAll <= 1 || capTA < 9,
        evidence: isT1 ? overviewSent : firstSent,
        nextAction: capAll <= 1
          ? `Viết tối thiểu ${targetWords} từ tự diễn đạt (tránh chép nguyên đề) để tháo trần Band 1.`
          : isT1
            ? (!hasOverview
                ? 'Thêm ngay đoạn Overview bắt đầu bằng "Overall, it is clear that..." nêu 2 xu hướng lớn nhất (không ghi số liệu) để tháo trần Band 5.'
                : !hasData
                  ? 'Bổ sung số liệu so sánh cụ thể (%, năm, gấp đôi/thấp hơn) vào Body 1 & Body 2 để vượt trần TA Band 5.'
                  : 'So sánh đối chiếu chéo giữa các nhóm (cao nhất vs thấp nhất, vượt mặt nhau ở năm nào) thay vì liệt kê từng số riêng lẻ.')
            : (t2MissingPart
                ? `${t2MissingPart} Hoàn thiện vế này sẽ tháo ngay trần TR Band 5.`
                : 'Mỗi đoạn Body đi trọn 4 bước P–E–E + Result (Luận điểm → Giải thích → Ví dụ cụ thể → Hệ quả) và giữ vững 1 lập trường tới Kết bài.')
      },
      {
        code: 'CC',
        name: 'Coherence & Cohesion',
        band: ccBand,
        capped: capAll <= 1,
        evidence: cohesiveSent,
        nextAction: paragraphs.length < 3
          ? 'Tách rõ 4 đoạn (Intro / Overview hoặc Body 1 / Body 2 / Conclusion) để giám khảo quét mạch ý trong 3 giây.'
          : uniqueCohesives.size < 3
            ? 'Bổ sung 2–3 từ nối chuyển mạch tự nhiên (In contrast, Consequently, Turning to...) kết hợp phép quy chiếu (This trend, These measures).'
            : 'Giảm dùng từ nối đầu câu máy móc (Firstly/Secondly), thay bằng đại từ quy chiếu (This shift, Such policies) để lên CC Band 7.'
      },
      {
        code: 'LR',
        name: 'Lexical Resource',
        band: lrBand,
        capped: capAll <= 1,
        evidence: vocabSent,
        nextAction: (contractions.length || informals.length)
          ? 'Loại bỏ sạch viết tắt (don’t/it’s) và từ văn nói (kids, stuff, a lot of) để đảm bảo chuẩn văn phong học thuật Band 6.0+.'
          : academicPct < 12
            ? 'Thay 3–4 động từ/tính từ Band 4.5 (big, good, increase, bad) bằng Collocation 6.5 (substantial, rose sharply, adverse impact, implement).'
            : 'Kiểm tra lại độ tự nhiên của Collocation (tránh dịch từng từ Việt → Anh) và dùng Paraphrase từ khóa đề bài ở mỗi đoạn.'
      },
      {
        code: 'GRA',
        name: 'Grammatical Range & Accuracy',
        band: graBand,
        capped: capAll <= 1 || capGRA < 9,
        evidence: ltMatches[0] ? `${ltMatches[0].contextBefore}${ltMatches[0].contextTarget}${ltMatches[0].contextAfter}` : complexSent,
        nextAction: capGRA <= 4
          ? 'Gộp ít nhất 30–40% câu đơn thành câu phức dùng Although/Whereas/While hoặc Mệnh đề quan hệ (, which) để tháo trần GRA Band 4.'
          : totalGramErrs > 0
            ? `Sửa dứt điểm ${totalGramErrs} lỗi ngữ pháp/chính tả ở bảng Diff bên dưới (đặc biệt mạo từ, SVA và thì động từ) để kéo GRA lên +0.5.`
            : 'Xen kẽ thêm 1–2 cấu trúc nâng Band (Bị động dự báo, Mệnh đề phân từ V-ing/V3, hoặc Câu nhượng bộ Despite + V-ing) để chạm GRA 7.0.'
      }
    ];

    // -----------------------------------------------------------------------
    // STEP 3: OFFICIAL BAND & CORRECTED DIFF
    // -----------------------------------------------------------------------
    const overallBand = roundIeltsBand((taBand + ccBand + lrBand + graBand) / 4);
    const correctedText = buildCorrectedVersion(text, ltMatches);
    const diffView = buildWordDiffHtml(text, correctedText);

    // -----------------------------------------------------------------------
    // STEP 4: AUTO-LOG TO DEXIE (mistakes + testLogs)
    // -----------------------------------------------------------------------
    if (db && db.isAvailable) {
      for (let i = 0; i < detectedMistakes.length; i += 1) {
        await db.logMistake(detectedMistakes[i]);
      }
      await db.logTestSession({
        skill: 'writing',
        mode: isT1 ? 'rubric-wt1' : 'rubric-wt2',
        rawScore: overallBand,
        band: overallBand.toFixed(1),
        weakTypes: detectedMistakes.map((m) => m.category).slice(0, 4)
      });
    }

    return {
      isT1,
      lessonId: lesson.id,
      overallBand,
      criteria,
      hardCaps,
      wcInfo,
      paragraphsCount: paragraphs.length,
      sentencesCount: sentences.length,
      complexCount: complexSentences.length,
      academicPct,
      awlCount,
      foundAcademicWords,
      ltUsed: Boolean(ltData && ltData.ok),
      ltCount: ltMatches.length,
      ltMatches,
      originalText: text,
      correctedText,
      diffView,
      detectedMistakes
    };
  }

  // =========================================================================
  // SPEAKING VOICE LAB ANALYZER (FC · LR · GRA auto; P strictly audio-only!)
  // =========================================================================
  const FILLERS_RE = /\b(um|uh|er|ah|emm|hmm|like|you know|actually|basically)\b/gi;
  const REPEAT_RE = /\b([a-z]{2,})\s+\1\b/gi;

  function analyzeSpeakingTranscript(transcript, durationSec) {
    const clean = String(transcript || '').trim();
    const tokens = tokenizeWords(clean);
    const wordCount = tokens.length;
    const secs = Math.max(5, Number(durationSec) || 30);
    const wpm = Math.round((wordCount / secs) * 60);

    const fillers = clean.match(FILLERS_RE) || [];
    const repeats = clean.match(REPEAT_RE) || [];
    const liveApi = window.IELTS_LIVE_API || null;

    const unique = new Set(tokens);
    const b2c1List = [];
    unique.forEach((w) => {
      if (w.length < 4) return;
      const cefr = liveApi ? liveApi.getWordCEFR(w) : '';
      const isAwl = liveApi ? liveApi.isAWLWord(w) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2' || isAwl) {
        b2c1List.push({ word: w, tag: cefr || 'AWL' });
      }
    });
    const b2c1Pct = unique.size ? Math.round((b2c1List.length / unique.size) * 100) : 0;

    const sentences = splitSentences(clean);
    const complexCount = sentences.filter((s) => COMPLEX_RE.test(s)).length;
    const discourseMarkers = (clean.match(/\b(well|to be honest|actually|on top of that|for instance|from my perspective|as a result|although|whereas|because)\b/gi) || []).length;

    // FC (Fluency & Coherence)
    let fc = 5;
    if (wordCount < 15) fc = 4;
    else {
      if (wpm >= 105 && wpm <= 165) fc += 1;
      if (discourseMarkers >= 2) fc += 1;
      if (fillers.length + repeats.length >= 5) fc -= 1;
    }
    fc = Math.max(4, Math.min(8, fc));

    // LR (Lexical Resource)
    let lr = 5;
    if (b2c1Pct >= 14 || b2c1List.length >= 5) lr = 7;
    else if (b2c1Pct >= 7 || b2c1List.length >= 2) lr = 6;
    if (wordCount < 15) lr = 4;

    // GRA (Grammatical Range & Accuracy)
    let gra = 5;
    if (complexCount >= 2 && wordCount >= 35) gra = 7;
    else if (complexCount >= 1) gra = 6;
    if (wordCount < 15) gra = 4;

    return {
      wordCount,
      durationSec: secs,
      wpm,
      wpmStatus: wpm < 95 ? 'Hơi chậm / ngập ngừng' : wpm > 170 ? 'Hơi nhanh (dễ nuốt âm cuối)' : 'Nhịp nói tự nhiên (105–165 WPM)',
      fillersCount: fillers.length,
      repeatsCount: repeats.length,
      fillerSamples: [...new Set(fillers.map((f) => f.toLowerCase()))].slice(0, 5),
      b2c1List: b2c1List.slice(0, 12),
      b2c1Pct,
      complexCount,
      scores: {
        fc,
        lr,
        gra,
        p: null // Official rule: NEVER grade Pronunciation from text transcript!
      },
      notes: {
        fc: wpm < 95
          ? 'Tốc độ còn chậm; hãy dùng câu giờ tự nhiên ("That’s an interesting question...") thay vì im lặng hoặc "um/uh".'
          : fillers.length >= 4
            ? `Phát hiện ${fillers.length} lần ngập ngừng (${fillers.slice(0, 3).join(', ')}) — hít thở theo cụm ý (chunking) để mượt hơn.`
            : 'Nhịp nói khá đều! Thử kéo dài câu trả lời bằng khung A–R–E (Answer → Reason → Example).',
        lr: b2c1List.length >= 3
          ? `Đã bật được ${b2c1List.length} từ CEFR B2/C1/AWL (${b2c1Pct}%). Tiếp tục lồng thêm 1–2 Collocation tự nhiên.`
          : 'Từ vựng chủ yếu ở mức A2–B1; hãy chọn trước 2 cụm Band 6.5 ở Tab 3 để cài vào câu trả lời.',
        gra: complexCount >= 2
          ? `Đã dùng ${complexCount} cấu trúc câu phức tự nhiên. Chú ý kiểm tra lại thì Quá khứ / Hiện tại trong lúc nói.`
          : 'Chủ yếu là câu đơn; hãy tập nối câu bằng "although / whereas / because / which" để kéo GRA lên 6.0+.',
        p: 'Theo quy tắc Hội đồng thi IELTS, Pronunciation KHÔNG chấm qua chữ transcript. Hãy bấm Play sóng âm bên trên và tự tích 3 lỗi phát âm người Việt bên dưới!'
      }
    };
  }

  return {
    roundIeltsBand,
    computeWritingComposite,
    computeEffectiveWordCount,
    gradeWriting,
    analyzeSpeakingTranscript,
    toKnowId,
    mapLtCategoryToLesson
  };
})();
