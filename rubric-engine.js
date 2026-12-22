/* ==========================================================================
   IELTS CORE — Bộ chấm điểm & sửa bài bằng ngôn ngữ đời thường (Không viết tắt)
   4 mục nhận xét rõ ràng:
     1. Mức độ trả lời đúng yêu cầu đề
     2. Mạch lạc và liên kết câu
     3. Từ vựng và cách diễn đạt (phát hiện từ lặp + gợi ý thay thế tự nhiên)
     4. Ngữ pháp và độ chính xác (chỉ rõ lỗi + viết lại 1 câu mẫu chuẩn đối chiếu)
   Tự động lưu câu sai vào Sổ Lỗi theo lịch nhắc ôn 1 ngày – 3 ngày – 7 ngày.
   ========================================================================== */

window.IELTS_RUBRIC = (function () {
  'use strict';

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
  const DESPITE_CLAUSE_RE = /\bdespite\s+(?:the\s+)?(?:people|it|they|he|she|we|apartments|houses|cities)\s+(?:is|are|was|were|have|has|had|rains|work|live)\b/i;

  // Natural everyday -> academic replacement hints for Criterion 3 (Từ vựng và cách diễn đạt)
  const NATURAL_UPGRADES = {
    important: 'crucial / essential',
    relax: 'unwind / recharge',
    good: 'beneficial / effective',
    bad: 'harmful / detrimental',
    big: 'significant / spacious',
    quiet: 'tranquil / peaceful',
    busy: 'hectic / demanding',
    cheap: 'affordable / cost-effective',
    help: 'support / enable',
    show: 'illustrate / compare',
    shows: 'illustrates / compares',
    people: 'residents / households / workers',
    kids: 'children / youngsters',
    nice: 'pleasant / considerate',
    very: 'noticeably / significantly'
  };

  const COMMON_STOP = new Set([
    'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'has', 'had', 'are', 'was',
    'were', 'been', 'will', 'would', 'could', 'should', 'their', 'there', 'they', 'them',
    'about', 'into', 'than', 'then', 'more', 'most', 'some', 'many', 'much', 'also', 'only',
    'over', 'such', 'when', 'while', 'which', 'where', 'what', 'because', 'however', 'overall'
  ]);

  function findRepeatedAndUpgradeableWords(alphaTokens) {
    const counts = {};
    alphaTokens.forEach((w) => {
      if (w.length < 3 || COMMON_STOP.has(w)) return;
      counts[w] = (counts[w] || 0) + 1;
    });
    const repeated = Object.entries(counts)
      .filter(([, c]) => c >= 3)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([w, c]) => `"${w}" (${c} lần)`);

    const upgradeSuggestions = [];
    Object.keys(NATURAL_UPGRADES).forEach((w) => {
      if (counts[w] && upgradeSuggestions.length < 3) {
        upgradeSuggestions.push(`thay "${w}" bằng "${NATURAL_UPGRADES[w]}"`);
      }
    });
    return { repeated, upgradeSuggestions };
  }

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
      if (p.removed) origHtml += `<mark class="rubric-del">${safe}</mark>`;
      else if (p.added) corrHtml += `<mark class="rubric-add">${safe}</mark>`;
      else { origHtml += safe; corrHtml += safe; }
    });
    return { origHtml, corrHtml, hasChanges: true };
  }

  const LEGACY_TO_KNOW_ID = {
    'wt1-dynamic': 'w-line', 'wt1-static': 'w-static', 'wt1-process': 'w-process',
    'wt1-maps': 'w-maps', 'wt1-mixed': 'w-mixed', 'wt1-future': 'w-future',
    'wt1-table-pie': 'w-static', 'wt2-opinion': 'w-opinion', 'wt2-discussion': 'w-discuss',
    'wt2-outweigh': 'w-outweigh', 'wt2-problem-solution': 'w-probsol',
    'wt2-two-part': 'w-twopart', 'wt2-paragraph-style': 'g-hedging',
    'gram-relative': 'g3', 'gram-although-despite': 'g2', 'gram-concession': 'g2',
    'gram-stative': 'g-tenses', 'gram-passive': 'g1', 'gram-hedging': 'g-hedging',
    'gram-usedto-would': 'g-usedto', 'gram-sva': 'g-articles', 'gram-present-tenses': 'g-tenses',
    'gram-conditionals': 'g-conditionals', 'gram-participle': 'g-sequencers',
    'gram-articles': 'g-articles', 'gram-comparisons': 'g4', 'gram-past-perfect': 'g-tenses'
  };

  function toKnowId(id) {
    return LEGACY_TO_KNOW_ID[id] || id || 'w-opinion';
  }

  function mapLtCategoryToLesson(cat, msg) {
    const blob = `${cat || ''} ${msg || ''}`.toLowerCase();
    if (/article|determiner|\ba\b|\ban\b|\bthe\b/.test(blob)) return { category: 'Lỗi mạo từ và số nhiều', lessonId: 'g-articles' };
    if (/agreement|subject|singular|plural|verb/.test(blob)) return { category: 'Lỗi hòa hợp chủ ngữ và động từ', lessonId: 'g-articles' };
    if (/passive|participle/.test(blob)) return { category: 'Lỗi dạng chủ động và bị động', lessonId: 'g1' };
    if (/tense|past|present|perfect/.test(blob)) return { category: 'Lỗi chọn thì động từ', lessonId: 'g-tenses' };
    if (/relative|which|that|who/.test(blob)) return { category: 'Lỗi mệnh đề quan hệ', lessonId: 'g3' };
    if (/spelling|typo/.test(blob)) return { category: 'Lỗi chính tả', lessonId: 'g-hedging' };
    return { category: 'Lỗi ngữ pháp câu', lessonId: 'g-articles' };
  }

  async function gradeWriting(opts) {
    const text = String((opts && opts.text) || '').trim();
    const lesson = (opts && opts.lesson) || { id: 'wt2-opinion', category: 'wt2', title: 'Viết' };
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
    const lexCheck = findRepeatedAndUpgradeableWords(alphaTokens);

    let ltData = opts && opts.ltResult ? opts.ltResult : null;
    if (!ltData && useLiveLT && liveApi && typeof liveApi.checkGrammarLT === 'function' && wcInfo.totalWords >= 4) {
      try {
        ltData = await liveApi.checkGrammarLT(text);
      } catch (_) {
        ltData = { ok: false, matches: [] };
      }
    }
    const ltMatches = (ltData && ltData.ok && Array.isArray(ltData.matches)) ? ltData.matches : [];

    const detectedMistakes = [];
    const hardCaps = [];
    let capAll = 9;
    let capTask = 9;
    let capGram = 9;
    const lessonKnowId = toKnowId(lesson.knowId || lesson.id);

    // 1. Giới hạn điểm cần khắc phục trước (ngôn ngữ nhẹ nhàng, chẩn đoán rõ ràng)
    if (wcInfo.effectiveWords <= 20) {
      capAll = 1;
      hardCaps.push({
        code: 'Độ dài bài viết',
        maxBand: 1,
        knowId: lessonKnowId,
        reason: `Bài mới có ${wcInfo.effectiveWords} từ tự viết (từ 20 từ trở xuống). Bạn cần triển khai thêm ý để giám khảo có đủ dữ liệu chấm điểm.`
      });
    }

    const hasOverview = OVERVIEW_RE.test(text);
    const hasData = DATA_RE.test(text);
    const hasStaticChangeTrap = lesson.id === 'wt1-static' && STATIC_CHANGE_RE.test(text);

    if (isT1) {
      if (!hasOverview) {
        capTask = Math.min(capTask, 5);
        hardCaps.push({
          code: 'Đúng yêu cầu đề',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: 'Bài biểu đồ chưa có đoạn Tổng quan (ví dụ: Overall, ...). Thêm 2 câu tổng quan không ghi số liệu sẽ giúp điểm tăng rõ rệt.'
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Thiếu đoạn Tổng quan (Viết Phần 1)',
          lessonId: lessonKnowId,
          original: (sentences[0] || text).slice(0, 100),
          fix: 'Overall, while [đối tượng 1] declined, [đối tượng 2] followed the opposite trend.',
          rule: 'Bài mô tả biểu đồ luôn cần đoạn Tổng quan nêu 2 xu hướng lớn nhất mà không chèn số lẻ.'
        });
      }
      if (!hasData && lesson.id !== 'wt1-process') {
        capTask = Math.min(capTask, 5);
        hardCaps.push({
          code: 'Đúng yêu cầu đề',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: 'Bài chưa có số liệu minh họa (con số hoặc phần trăm). Hãy thêm mốc số liệu cụ thể để chứng minh nhận xét.'
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Thiếu số liệu minh họa (Viết Phần 1)',
          lessonId: lessonKnowId,
          original: (sentences[sentences.length - 1] || text).slice(0, 100),
          fix: 'Bổ sung số liệu cụ thể từ biểu đồ (ví dụ: fell from 140 grams to 50 grams).',
          rule: 'Các đoạn thân bài mô tả biểu đồ cần có con số so sánh chính xác.'
        });
      }
      if (hasStaticChangeTrap) {
        capTask = Math.min(capTask, 5);
        hardCaps.push({
          code: 'Đúng yêu cầu đề',
          maxBand: 5,
          knowId: 'w-static',
          reason: 'Đây là biểu đồ tĩnh nên không dùng động từ tăng giảm (rose, fell, increased). Hãy đổi sang ngôn ngữ so sánh (accounted for, twice as high as).'
        });
      }
    }

    let t2MissingPart = '';
    if (isT2) {
      const lower = text.toLowerCase();
      if (lesson.id === 'wt2-discussion') {
        const hasTwoSides = /\b(on the one hand|some people|supporters|proponents)\b/i.test(lower) && /\b(on the other hand|others|however|critics|opponents|conversely)\b/i.test(lower);
        const hasOwnView = /\b(in my opinion|i believe|i agree|from my perspective|my view|personally)\b/i.test(lower);
        if (!hasTwoSides || !hasOwnView) {
          t2MissingPart = 'Bài thảo luận hai chiều cần phân tích đủ cả hai quan điểm và nêu rõ quan điểm của chính bạn.';
        }
      } else if (lesson.id === 'wt2-outweigh') {
        const hasPos = /\b(advantage|benefit|positive|merit|convenien|improve|gain)\b/i.test(lower);
        const hasNeg = /\b(disadvantage|drawback|negative|risk|problem|concern|harm)\b/i.test(lower);
        const hasWeigh = /\b(outweigh|greater than|more significant|far more|heavier|exceed)\b/i.test(lower);
        if (!hasPos || !hasNeg || !hasWeigh) {
          t2MissingPart = 'Bài so sánh lợi và hại cần nêu đủ cả hai mặt rồi chốt rõ bên nào nặng ký hơn.';
        }
      } else if (lesson.id === 'wt2-problem-solution') {
        const hasProb = /\b(cause|reason|problem|issue|challenge|lead to|result in)\b/i.test(lower);
        const hasSol = /\b(solution|measure|government|should|tackle|address|solve|implement|policy)\b/i.test(lower);
        if (!hasProb || !hasSol) {
          t2MissingPart = 'Bài Nguyên nhân và Giải pháp cần trả lời đủ cả hai vế và khớp trực tiếp từng giải pháp với nguyên nhân đã nêu.';
        }
      } else if (lesson.id === 'wt2-two-part') {
        if (paragraphs.length < 2 && sentences.length < 4) {
          t2MissingPart = 'Bài Hai câu hỏi trực tiếp nên chia rõ hai đoạn thân bài để trả lời cân đối cả hai dấu chấm hỏi.';
        }
      } else {
        const hasStance = /\b(agree|disagree|believe|opinion|view|convinced|support|oppose|argue that)\b/i.test(lower);
        if (!hasStance) {
          t2MissingPart = 'Bài chưa có câu nêu rõ lập trường (ví dụ: I completely agree / strongly disagree because...).';
        }
      }

      if (t2MissingPart) {
        capTask = Math.min(capTask, 5);
        hardCaps.push({
          code: 'Đúng yêu cầu đề',
          maxBand: 5,
          knowId: lessonKnowId,
          reason: t2MissingPart
        });
        detectedMistakes.push({
          skill: 'writing',
          category: 'Chưa trả lời đủ vế đề bài',
          lessonId: lessonKnowId,
          original: (sentences[0] || text).slice(0, 100),
          fix: t2MissingPart,
          rule: 'Đọc kỹ yêu cầu đề để đảm bảo không bỏ sót quan điểm hay vế câu hỏi nào.'
        });
      }
    }

    const complexSentences = sentences.filter((s) => COMPLEX_RE.test(s));
    const complexRatio = sentences.length ? complexSentences.length / sentences.length : 0;
    if (sentences.length >= 2 && (complexSentences.length === 0 || complexRatio < 0.25)) {
      capGram = Math.min(capGram, 4);
      hardCaps.push({
        code: 'Ngữ pháp',
        maxBand: 4,
        knowId: 'g2',
        reason: `Bài chủ yếu là câu đơn (${complexSentences.length}/${sentences.length} câu phức). Hãy nối thêm câu bằng although, whereas, while hoặc which để câu giàu nhịp điệu hơn.`
      });
      detectedMistakes.push({
        skill: 'writing',
        category: 'Thiếu câu phức mở rộng ý',
        lessonId: 'g2',
        original: (sentences[0] || text).slice(0, 100),
        fix: 'Nối hai ý liên quan bằng Although / Whereas / While / , which / because.',
        rule: 'Kết hợp xen kẽ câu đơn và câu phức giúp điểm Ngữ pháp cải thiện rõ rệt.'
      });
    }

    const contractions = text.match(CONTRACTIONS_RE) || [];
    const informals = text.match(INFORMAL_RE) || [];
    const overgens = isT2 ? (text.match(OVERGEN_RE) || []) : [];
    const badPassives = text.match(BAD_PASSIVE_RE) || [];
    const hasCommaThat = /,\s*that\b/i.test(text);
    const hasAlthoughBut = /\b(although|even though)\b[^.!?]*\bbut\b/i.test(text);
    const hasDespiteClause = DESPITE_CLAUSE_RE.test(text);

    if (contractions.length || informals.length) {
      const sample = [...new Set([...contractions, ...informals])].slice(0, 4).join(', ');
      detectedMistakes.push({
        skill: 'writing',
        category: 'Lỗi văn phong trang trọng (viết tắt hoặc từ suồng sã)',
        lessonId: 'g-hedging',
        original: sample,
        fix: 'Viết đầy đủ (do not, it is, children, eliminate) và bỏ dấu chấm than.',
        rule: 'Văn viết trang trọng không dùng viết tắt (don’t, it’s) hay từ văn nói (kids, stuff, a lot of).'
      });
    }
    if (overgens.length) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Khẳng định quá tuyệt đối (vơ đũa cả nắm)',
        lessonId: 'g-hedging',
        original: [...new Set(overgens)].join(', '),
        fix: 'Đổi sang diễn đạt chừng mực: many people, tend to, often, may.',
        rule: 'Dùng ngôn ngữ chừng mực thay cho everyone/always để lập luận thuyết phục hơn.'
      });
    }
    if (hasCommaThat) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Lỗi mệnh đề quan hệ sau dấu phẩy',
        lessonId: 'g3',
        original: ', that',
        fix: ', which',
        rule: 'Sau dấu phẩy để bổ sung ý cho sự vật hoặc cả câu, luôn dùng which thay cho that.'
      });
    }
    if (hasAlthoughBut) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Lỗi thừa chữ but sau Although',
        lessonId: 'g2',
        original: 'Although ..., but ...',
        fix: 'Although [mệnh đề 1], [mệnh đề 2] (bỏ chữ but).',
        rule: 'Trong tiếng Anh, khi đã mở đầu bằng Although thì không thêm chữ but ở vế sau.'
      });
    }
    if (hasDespiteClause) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Lỗi dùng nhầm Despite với mệnh đề',
        lessonId: 'g2',
        original: 'Despite + câu đủ chủ vị',
        fix: 'Đổi thành Despite + cụm danh từ, hoặc dùng Although + câu đủ chủ vị.',
        rule: 'Despite là giới từ nên đi cùng cụm danh từ hoặc động từ đuôi -ing.'
      });
    }
    if (badPassives.length) {
      detectedMistakes.push({
        skill: 'writing',
        category: 'Lỗi chia bị động cho động từ trạng thái',
        lessonId: 'g1',
        original: badPassives[0],
        fix: 'remained / happened / occurred (giữ dạng chủ động)',
        rule: 'Các động từ remain, happen, occur tự diễn tả trạng thái nên không thêm was hay were.'
      });
    }

    ltMatches.slice(0, 5).forEach((m) => {
      const mapped = mapLtCategoryToLesson(m.category, m.message);
      detectedMistakes.push({
        skill: 'writing',
        category: mapped.category,
        lessonId: mapped.lessonId,
        original: m.bad || m.contextTarget || '',
        fix: (m.replacements && m.replacements[0]) || 'Xem lại cấu trúc câu này',
        rule: m.message
      });
    });

    // 2. Chấm 4 mục theo thang điểm 1–9
    const targetWords = isT1 ? 150 : 250;

    let taskRaw = 5.5;
    if (wcInfo.effectiveWords >= targetWords) taskRaw += 1.0;
    else if (wcInfo.effectiveWords >= Math.round(targetWords * 0.6)) taskRaw += 0.3;
    else if (wcInfo.effectiveWords < 60) taskRaw -= 1.0;
    if (isT1) {
      if (hasOverview) taskRaw += 0.7;
      if (hasData) taskRaw += 0.5;
      if (paragraphs.length >= 3) taskRaw += 0.4;
    } else {
      if (!t2MissingPart) taskRaw += 0.8;
      if (paragraphs.length >= 4) taskRaw += 0.5;
      if (/\b(for example|for instance|such as|this means that|as a result|consequently)\b/i.test(text)) taskRaw += 0.5;
    }
    if (overgens.length > 0) taskRaw -= 0.4;
    const taskBand = Math.max(1, Math.min(9, capAll, capTask, Math.round(taskRaw)));

    const cohesiveHits = text.match(COHESIVE_RE) || [];
    const uniqueCohesives = new Set(cohesiveHits.map((x) => x.toLowerCase()));
    const refHits = text.match(REFERENCING_RE) || [];
    let cohRaw = 5.0;
    if (paragraphs.length >= 4) cohRaw += 1.2;
    else if (paragraphs.length >= 2) cohRaw += 0.6;
    if (uniqueCohesives.size >= 4) cohRaw += 1.0;
    else if (uniqueCohesives.size >= 2) cohRaw += 0.5;
    if (refHits.length >= 3) cohRaw += 0.6;
    if (sentences.length >= 4 && cohesiveHits.length > sentences.length * 0.9) cohRaw -= 0.5;
    const cohBand = Math.max(1, Math.min(9, capAll, Math.round(cohRaw)));

    let advancedCount = 0;
    uniqueTokens.forEach((w) => {
      if (w.length < 4) return;
      const cefr = liveApi ? liveApi.getWordCEFR(w) : '';
      const isAwl = liveApi ? liveApi.isAWLWord(w) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2' || isAwl) advancedCount += 1;
    });
    const curatedHits = vocabBank.filter((v) => {
      const b = String(v.base || '').toLowerCase();
      return b.length >= 5 && text.toLowerCase().includes(b);
    }).length;
    const academicPct = uniqueTokens.size ? Math.round((advancedCount / uniqueTokens.size) * 100) : 0;

    let lexRaw = 5.0;
    if (academicPct >= 18 || (advancedCount + curatedHits) >= 6) lexRaw += 1.8;
    else if (academicPct >= 10 || (advancedCount + curatedHits) >= 3) lexRaw += 1.0;
    else if (advancedCount + curatedHits >= 1) lexRaw += 0.4;
    if (ttr >= 0.62 && tokens.length >= 50) lexRaw += 0.6;
    if (contractions.length || informals.length) lexRaw -= 0.8;
    const lexBand = Math.max(1, Math.min(9, capAll, Math.round(lexRaw)));

    const passiveHedgeHits = text.match(PASSIVE_OR_HEDGE_RE) || [];
    const offlineGramErrs = contractions.length + badPassives.length + (hasCommaThat ? 1 : 0) + (hasAlthoughBut ? 1 : 0) + (hasDespiteClause ? 1 : 0);
    const totalGramErrs = ltMatches.length + offlineGramErrs;
    const errPer100 = tokens.length ? (totalGramErrs / tokens.length) * 100 : 0;

    let gramRaw = 5.2;
    if (complexRatio >= 0.5) gramRaw += 1.4;
    else if (complexRatio >= 0.3) gramRaw += 0.7;
    if (passiveHedgeHits.length >= 2) gramRaw += 0.6;
    if (errPer100 === 0 && tokens.length >= 40) gramRaw += 0.6;
    else if (errPer100 > 8) gramRaw -= 1.2;
    else if (errPer100 > 4) gramRaw -= 0.6;
    const gramBand = Math.max(1, Math.min(9, capAll, capGram, Math.round(gramRaw)));

    // Build 1 concrete corrected model sentence for Criterion 4 (Ngữ pháp và độ chính xác)
    const correctedText = buildCorrectedVersion(text, ltMatches);
    const correctedSents = splitSentences(correctedText);
    const sampleFixSentence = correctedSents[0] || (isT1
      ? 'Overall, while butter consumption declined steadily, low-fat spreads rose rapidly to become the leading choice by 2007.'
      : 'Although financial penalties may feel strict at first, they tend to encourage many households to sort waste consistently.');

    // Build concrete plain-Vietnamese feedback for all 4 sections (Phần 4)
    const vocabAdviceParts = [];
    if (lexCheck.repeated.length) {
      vocabAdviceParts.push(`Bạn đang lặp lại ${lexCheck.repeated.join(', ')}.`);
    }
    if (lexCheck.upgradeSuggestions.length) {
      vocabAdviceParts.push(`Gợi ý thay thế tự nhiên hơn: ${lexCheck.upgradeSuggestions.join('; ')}.`);
    }
    if (contractions.length || informals.length) {
      vocabAdviceParts.push('Hãy bỏ từ viết tắt và từ suồng sã (như kids, stuff, a lot of) để giữ văn phong trang trọng.');
    }
    if (!vocabAdviceParts.length) {
      vocabAdviceParts.push('Từ vựng khá ổn định; bạn có thể thay thêm 2–3 tính từ quen (như important thành crucial, relax thành unwind) để bài sắc nét hơn.');
    }

    const firstSent = sentences[0] || text.slice(0, 120);
    const overviewSent = sentences.find((s) => OVERVIEW_RE.test(s)) || firstSent;
    const cohesiveSent = sentences.find((s) => COHESIVE_RE.test(s)) || sentences[Math.min(1, sentences.length - 1)] || firstSent;
    const complexSent = complexSentences[0] || firstSent;

    const criteria = [
      {
        code: 'Đúng yêu cầu',
        name: '1. Mức độ trả lời đúng yêu cầu đề',
        band: taskBand,
        capped: capAll <= 1 || capTask < 9,
        evidence: isT1 ? overviewSent : firstSent,
        nextAction: capAll <= 1
          ? `Hãy viết tối thiểu ${targetWords} từ bằng cách diễn đạt của riêng bạn để đủ ý.`
          : isT1
            ? (!hasOverview
                ? 'Thêm 2 câu Tổng quan ngay sau Mở bài (bắt đầu bằng Overall,...) nêu xu hướng chính mà không ghi số liệu.'
                : !hasData
                  ? 'Bổ sung số liệu so sánh cụ thể từ biểu đồ (phần trăm, năm, gấp đôi) vào hai đoạn thân bài.'
                  : 'So sánh đối chiếu chéo giữa các nhóm số liệu (cao nhất với thấp nhất, điểm vượt nhau) thay vì kể rời từng mốc.')
            : (t2MissingPart
                ? t2MissingPart
                : 'Mỗi đoạn thân bài giữ đúng 1 luận điểm chính, đi trọn chuỗi Luận điểm, Giải thích, Ví dụ cụ thể và Hệ quả, không đổi lập trường ở Kết bài.')
      },
      {
        code: 'Mạch lạc',
        name: '2. Mạch lạc và liên kết câu',
        band: cohBand,
        capped: capAll <= 1,
        evidence: cohesiveSent,
        nextAction: paragraphs.length < 3
          ? 'Tách rõ 4 đoạn (Mở bài, Tổng quan hoặc Thân bài 1, Thân bài 2, và Kết bài với Phần 2) để người đọc theo dõi mượt mắt.'
          : uniqueCohesives.size < 3
            ? 'Câu văn còn hơi rời rạc; hãy chèn thêm từ nối phù hợp như Tuy nhiên (However), Bên cạnh đó (In addition), hoặc Ngược lại (In contrast).'
            : 'Các đoạn nối mạch ổn định; hãy dùng thêm đại từ thay thế (This trend, These measures) thay vì mở đầu câu nào cũng bằng từ nối.'
      },
      {
        code: 'Từ vựng',
        name: '3. Từ vựng và cách diễn đạt',
        band: lexBand,
        capped: capAll <= 1,
        evidence: lexCheck.repeated.length ? `Từ lặp trong bài: ${lexCheck.repeated.join(', ')}` : firstSent,
        nextAction: vocabAdviceParts.join(' ')
      },
      {
        code: 'Ngữ pháp',
        name: '4. Ngữ pháp và độ chính xác',
        band: gramBand,
        capped: capAll <= 1 || capGram < 9,
        evidence: ltMatches[0] ? `${ltMatches[0].contextBefore}${ltMatches[0].contextTarget}${ltMatches[0].contextAfter}` : complexSent,
        sampleFix: sampleFixSentence,
        nextAction: capGram <= 4
          ? 'Hãy ghép một số câu đơn thành câu phức bằng although, whereas, while hoặc mệnh đề quan hệ (, which).'
          : totalGramErrs > 0
            ? `Phát hiện ${totalGramErrs} chỗ cần chỉnh (xem phần đối chiếu màu đỏ/xanh và câu mẫu chuẩn bên dưới).`
            : 'Độ chính xác ngữ pháp tốt; bạn có thể xen thêm 1–2 câu nhượng bộ (Despite + cụm danh từ) hoặc bị động dự báo.'
      }
    ];

    const overallBand = roundIeltsBand((taskBand + cohBand + lexBand + gramBand) / 4);
    const diffView = buildWordDiffHtml(text, correctedText);

    if (db && db.isAvailable) {
      for (let i = 0; i < detectedMistakes.length; i += 1) {
        await db.logMistake(detectedMistakes[i]);
      }
      await db.logTestSession({
        skill: 'writing',
        mode: isT1 ? 'writing-part1' : 'writing-part2',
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
  // PHÂN TÍCH BÀI NÓI BẰNG NGÔN NGỮ ĐỜI THƯỜNG (4 MỤC, KHÔNG VIẾT TẮT)
  // =========================================================================
  const FILLERS_RE = /\b(um|uh|er|ah|emm|hmm|like|you know|actually|basically)\b/gi;
  const REPEAT_RE = /\b([a-z]{2,})\s+\1\b/gi;

  function analyzeSpeakingTranscript(transcript, durationSec) {
    const clean = String(transcript || '').trim();
    const tokens = tokenizeWords(clean);
    const alphaTokens = tokenizeAlphaWords(clean);
    const wordCount = tokens.length;
    const secs = Math.max(5, Number(durationSec) || 30);
    const wpm = Math.round((wordCount / secs) * 60);

    const fillers = clean.match(FILLERS_RE) || [];
    const repeats = clean.match(REPEAT_RE) || [];
    const liveApi = window.IELTS_LIVE_API || null;
    const lexCheck = findRepeatedAndUpgradeableWords(alphaTokens);

    const unique = new Set(tokens);
    const advancedList = [];
    unique.forEach((w) => {
      if (w.length < 4) return;
      const cefr = liveApi ? liveApi.getWordCEFR(w) : '';
      const isAwl = liveApi ? liveApi.isAWLWord(w) : false;
      if (cefr === 'B2' || cefr === 'C1' || cefr === 'C2' || isAwl) {
        advancedList.push({ word: w });
      }
    });
    const advancedPct = unique.size ? Math.round((advancedList.length / unique.size) * 100) : 0;

    const sentences = splitSentences(clean);
    const complexCount = sentences.filter((s) => COMPLEX_RE.test(s)).length;
    const discourseMarkers = (clean.match(/\b(well|to be honest|actually|on top of that|for instance|from my perspective|as a result|although|whereas|because)\b/gi) || []).length;

    let fluency = 5;
    if (wordCount < 15) fluency = 4;
    else {
      if (wpm >= 105 && wpm <= 165) fluency += 1;
      if (discourseMarkers >= 2) fluency += 1;
      if (fillers.length + repeats.length >= 5) fluency -= 1;
    }
    fluency = Math.max(4, Math.min(8, fluency));

    let vocab = 5;
    if (advancedPct >= 14 || advancedList.length >= 5) vocab = 7;
    else if (advancedPct >= 7 || advancedList.length >= 2) vocab = 6;
    if (wordCount < 15) vocab = 4;

    let grammar = 5;
    if (complexCount >= 2 && wordCount >= 35) grammar = 7;
    else if (complexCount >= 1) grammar = 6;
    if (wordCount < 15) grammar = 4;

    const vocabNote = lexCheck.upgradeSuggestions.length
      ? `Gợi ý diễn đạt tự nhiên hơn: ${lexCheck.upgradeSuggestions.join('; ')}.`
      : (advancedList.length >= 3
          ? `Bạn đã dùng được ${advancedList.length} từ vựng học thuật khá tự nhiên. Tiếp tục giữ thói quen dùng cụm từ thay vì từ đơn.`
          : 'Từ vựng còn khá đơn giản; hãy chọn sẵn 2 cụm trong Sổ từ (như unwind, approachable, modern amenities) để đưa vào bài nói.');

    return {
      wordCount,
      durationSec: secs,
      wpm,
      fillersCount: fillers.length,
      repeatsCount: repeats.length,
      b2c1Pct: advancedPct,
      complexCount,
      scores: {
        fc: fluency,
        lr: vocab,
        gra: grammar,
        p: null
      },
      notes: {
        fc: wpm < 95
          ? 'Nhịp nói hơi chậm; bạn có thể dùng câu đệm tự nhiên ("That is an interesting question...") trong lúc nghĩ ý thay vì im lặng.'
          : fillers.length >= 4
            ? `Phát hiện ${fillers.length} lần ngập ngừng (${fillers.slice(0, 3).join(', ')}). Hãy tập ngắt hơi theo từng cụm ý để câu mượt hơn.`
            : 'Nhịp nói đều và dễ nghe. Hãy triển khai đủ 3 phần: Trả lời trực tiếp, Lý do và Ví dụ thực tế.',
        lr: vocabNote,
        gra: complexCount >= 2
          ? `Bạn đã nối được ${complexCount} câu phức tự nhiên. Hãy chú ý chia đúng thì quá khứ khi kể lại kỷ niệm.`
          : 'Bài nói chủ yếu dùng câu đơn; hãy tập nối ý bằng because, although, whereas hoặc since để câu sâu hơn.',
        p: 'Độ rõ phát âm chỉ đánh giá được khi nghe âm thanh thực tế, không chấm qua chữ viết. Hãy bấm phát lại bản ghi âm ở trên và tự kiểm tra 3 mục bên dưới.'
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
