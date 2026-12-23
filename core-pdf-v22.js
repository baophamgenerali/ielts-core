/* ==========================================================================
   IELTS CORE v22 · 3-Screen Multi-Layer Filter Engine (31 Unified Lessons)
   - Matches existing ielts-core Navy (#1E3A5F) UI/UX & 4-tab bottom-nav
   - Replaces cluttered home/knowledge lists with clean 3-screen drill-down:
     Screen 1: 4 Skills (Lis / Read / Wri / Speak) + Core Grammar
     Screen 2: Skill + inline Task/Part filter -> Topic list
     Screen 3: Lesson + 2-layer inline filter (Group -> Sub-part) -> Detail
   - Supports all 17 block types (0 raw JSON leaks), copy button, swipe-back
   ========================================================================== */
(function () {
  'use strict';

  const DATA_URL = './data/ielts_31_lessons.json?v=22';
  const STORAGE_KEY = 'ielts_core_v22_done';

  const SKILL_ICONS = {
    listening: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    reading: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    writing: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    speaking: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>'
  };

  let APP_DATA = null;
  const state = {
    screen: 'home',       // 'home' | 'skill' | 'lesson'
    skillId: null,
    taskFilterId: null,
    lessonId: null,
    sectionId: null,
    itemIndex: 0,
    query: '',
    doneItems: {}
  };

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state.doneItems = JSON.parse(saved) || {};
  } catch (_) {}

  function saveDone() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.doneItems)); } catch (_) {}
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatVocabLine(str) {
    const s = String(str || '');
    const colonIdx = s.indexOf(':');
    if (colonIdx > 0 && colonIdx < 65) {
      return `<strong>${esc(s.slice(0, colonIdx))}</strong>:${esc(s.slice(colonIdx + 1))}`;
    }
    const posMatch = s.match(/^(\d+\.\s+[^()]+?)(\s+(?:n\.|v\.|adj\.|adv\.|phr\.|prep\.|conj\.|idiom)\b.*)$/i);
    if (posMatch) {
      return `<strong>${esc(posMatch[1])}</strong>${esc(posMatch[2])}`;
    }
    return esc(s);
  }

  function getActiveAppTab() {
    const activeBtn = document.querySelector('.bottom-nav .nav-item.active');
    return activeBtn ? activeBtn.getAttribute('data-tab') : 'home';
  }

  function getSkillObj(skillId) {
    if (!APP_DATA) return null;
    if (skillId === 'grammar') return APP_DATA.nav.grammar;
    return APP_DATA.nav.skills.find(s => s.id === skillId);
  }

  function getLessonObj(lessonId) {
    return APP_DATA ? APP_DATA.lessons[lessonId] : null;
  }

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Đã chép ✓';
      setTimeout(() => { btn.textContent = orig; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById('coreV22Styles')) return;
    const style = document.createElement('style');
    style.id = 'coreV22Styles';
    style.textContent = `
      #coreV22Root {
        --c-navy: var(--navy, #1E3A5F);
        --c-navy-soft: #EFF6FF;
        --c-bg: #FFFFFF;
        --c-surface: #F8FAFC;
        --c-ink: #0F172A;
        --c-muted: #64748B;
        --c-line: #E2E8F0;
        color: var(--c-ink);
        background: var(--c-bg);
        padding-bottom: 72px;
      }
      .cv22-sticky-top {
        position: sticky;
        top: 0;
        z-index: 15;
        background: var(--c-bg);
        margin: -12px -16px 14px;
        padding: 4px 16px 0;
        border-bottom: 1px solid var(--c-line);
      }
      .cv22-topbar-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 44px;
        gap: 8px;
      }
      .cv22-back-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--c-navy);
        font-family: inherit;
        font-size: 14px;
        font-weight: 700;
        min-height: 44px;
        padding: 8px 8px 8px 0;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv22-context {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cv22-filter-strip {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        white-space: nowrap;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 0 16px;
        border-top: 1px solid var(--c-line);
        background: var(--c-bg);
      }
      .cv22-filter-strip::-webkit-scrollbar { display: none; }
      .cv22-filter-tab {
        appearance: none;
        border: none;
        border-bottom: 2px solid transparent;
        background: transparent;
        color: var(--c-muted);
        font-family: inherit;
        font-size: 14px;
        font-weight: 400;
        min-height: 44px;
        padding: 10px 10px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv22-filter-tab.active {
        color: var(--c-navy);
        font-weight: 700;
        border-bottom-color: var(--c-navy);
      }
      .cv22-subfilter-strip {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        white-space: nowrap;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 8px 16px;
        background: var(--c-surface);
        border-top: 1px solid var(--c-line);
      }
      .cv22-subfilter-strip::-webkit-scrollbar { display: none; }
      .cv22-subfilter-btn {
        appearance: none;
        border: none;
        border-bottom: 2px solid transparent;
        background: transparent;
        color: var(--c-muted);
        font-family: inherit;
        font-size: 12px;
        font-weight: 400;
        min-height: 36px;
        padding: 6px 8px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv22-subfilter-btn.active {
        color: var(--c-ink);
        font-weight: 700;
        border-bottom-color: var(--c-navy);
        background: var(--c-bg);
      }
      .cv22-subfilter-btn.is-done::after {
        content: ' ✓';
        color: var(--c-navy);
      }
      .cv22-home-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
        margin-bottom: 4px;
      }
      .cv22-title {
        margin: 0 0 4px;
        font-size: 22px;
        font-weight: 700;
        line-height: 1.25;
        letter-spacing: -0.02em;
        color: var(--c-navy);
      }
      .cv22-sub {
        margin: 0 0 14px;
        font-size: 12px;
        color: var(--c-muted);
        line-height: 1.45;
      }
      .cv22-stat {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-navy);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .cv22-track {
        width: 100%;
        height: 3px;
        background: var(--c-line);
        margin-bottom: 14px;
        overflow: hidden;
      }
      .cv22-fill { height: 100%; background: var(--c-navy); }
      .cv22-search-wrap {
        display: flex;
        align-items: center;
        border-bottom: 1px solid var(--c-line);
        margin-bottom: 18px;
      }
      .cv22-search-wrap:focus-within { border-bottom-color: var(--c-navy); }
      .cv22-search {
        width: 100%;
        min-height: 44px;
        padding: 10px 0 10px 8px;
        border: none;
        font-family: inherit;
        font-size: 14px;
        color: var(--c-ink);
        background: transparent;
        outline: none;
      }
      .cv22-kicker {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-muted);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin: 16px 0 8px;
      }
      .cv22-skill-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px 14px;
        margin-bottom: 18px;
      }
      .cv22-skill-btn {
        appearance: none;
        border: 1px solid var(--c-line);
        border-radius: 14px;
        background: var(--c-bg);
        text-align: left;
        padding: 14px 12px;
        min-height: 96px;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .cv22-skill-btn:active { background: var(--c-navy-soft); }
      .cv22-skill-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        color: var(--c-navy);
        margin-bottom: 8px;
      }
      .cv22-skill-bar { width: 22px; height: 2px; background: var(--c-navy); }
      .cv22-skill-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        width: 100%;
      }
      .cv22-skill-name { font-size: 16px; font-weight: 700; color: var(--c-ink); }
      .cv22-skill-arrow { font-size: 16px; font-weight: 700; color: var(--c-navy); }
      .cv22-skill-micro { font-size: 12px; color: var(--c-muted); margin-top: 3px; line-height: 1.35; }
      .cv22-row-list { display: flex; flex-direction: column; }
      .cv22-row-btn {
        appearance: none;
        border: none;
        border-bottom: 1px solid var(--c-line);
        background: var(--c-bg);
        width: 100%;
        text-align: left;
        padding: 14px 0;
        min-height: 58px;
        cursor: pointer;
        font-family: inherit;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .cv22-row-btn:active { background: var(--c-navy-soft); }
      .cv22-row-num {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-muted);
        font-variant-numeric: tabular-nums;
        min-width: 20px;
        padding-top: 2px;
      }
      .cv22-row-main { flex: 1; min-width: 0; }
      .cv22-row-title { font-size: 16px; font-weight: 700; color: var(--c-ink); line-height: 1.3; }
      .cv22-row-micro { font-size: 12px; color: var(--c-muted); margin-top: 3px; line-height: 1.35; }
      .cv22-row-meta {
        font-size: 12px;
        font-weight: 700;
        color: var(--c-navy);
        white-space: nowrap;
        padding-top: 2px;
        font-variant-numeric: tabular-nums;
      }
      .cv22-row-meta.muted { color: var(--c-muted); font-weight: 400; }
      .cv22-item-heading { margin: 4px 0 2px; font-size: 16px; font-weight: 700; color: var(--c-ink); line-height: 1.35; }
      .cv22-item-meta { margin: 0 0 12px; font-size: 12px; color: var(--c-muted); }
      .cv22-block { padding: 14px 0; border-bottom: 1px solid var(--c-line); }
      .cv22-block:last-child { border-bottom: none; }
      .cv22-block-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
      .cv22-block-label { font-size: 12px; font-weight: 700; color: var(--c-navy); text-transform: uppercase; letter-spacing: 0.03em; margin: 0; }
      .cv22-copy-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--c-navy);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        padding: 4px 0;
        cursor: pointer;
      }
      .cv22-text { margin: 0; font-size: 14px; color: var(--c-ink); white-space: pre-line; line-height: 1.6; }
      .cv22-concept { padding-left: 12px; border-left: 3px solid var(--c-navy); font-size: 14px; color: var(--c-ink); line-height: 1.6; white-space: pre-line; }
      .cv22-sheet { padding: 14px; background: var(--c-surface); border-left: 3px solid var(--c-navy); margin-top: 6px; font-size: 14px; color: var(--c-ink); line-height: 1.65; white-space: pre-line; }
      .cv22-sheet p { margin: 0 0 10px; }
      .cv22-sheet p:last-child { margin-bottom: 0; }
      .cv22-tip { padding: 12px 14px; background: var(--c-navy-soft); border-left: 3px solid var(--c-navy); font-size: 14px; color: var(--c-ink); line-height: 1.55; white-space: pre-line; }
      .cv22-list { margin: 6px 0 0; padding-left: 18px; }
      .cv22-list li { margin-bottom: 10px; font-size: 14px; color: var(--c-ink); line-height: 1.55; }
      .cv22-table-scroll { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 6px; }
      .cv22-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .cv22-table th { text-align: left; font-weight: 700; color: var(--c-ink); padding: 8px 10px 8px 0; border-bottom: 2px solid var(--c-navy); white-space: nowrap; }
      .cv22-table td { padding: 9px 10px 9px 0; border-bottom: 1px solid var(--c-line); color: var(--c-ink); vertical-align: top; line-height: 1.45; }
      .cv22-pair { padding: 10px 0; border-bottom: 1px solid var(--c-line); }
      .cv22-pair:last-child { border-bottom: none; padding-bottom: 0; }
      .cv22-bad { font-size: 14px; color: var(--c-muted); margin-bottom: 6px; line-height: 1.5; }
      .cv22-good { font-size: 14px; color: var(--c-ink); font-weight: 700; padding-left: 10px; border-left: 3px solid var(--c-navy); line-height: 1.5; }
      .cv22-note { font-size: 12px; color: var(--c-muted); margin-top: 6px; line-height: 1.45; }
      .cv22-vgroup { margin-bottom: 14px; }
      .cv22-vgroup-title { font-size: 14px; font-weight: 700; color: var(--c-ink); margin: 0 0 6px; }
      .cv22-vlist { margin: 0; padding: 0; list-style: none; }
      .cv22-vlist li { padding: 7px 0; border-bottom: 1px solid var(--c-line); font-size: 14px; line-height: 1.45; color: var(--c-ink); }
      .cv22-vlist li:last-child { border-bottom: none; }
      .cv22-thumb-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 12px 0 4px;
        margin-top: 16px;
        border-top: 1px solid var(--c-line);
      }
      .cv22-foot-nav {
        appearance: none;
        border: 1px solid var(--c-line);
        border-radius: 10px;
        background: var(--c-bg);
        color: var(--c-ink);
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        min-height: 44px;
        padding: 0 10px;
        cursor: pointer;
        white-space: nowrap;
      }
      .cv22-foot-nav.accent { color: var(--c-navy); border-color: var(--c-navy); }
      .cv22-foot-nav:disabled { opacity: 0.3; cursor: default; }
      .cv22-foot-done {
        appearance: none;
        border: none;
        border-radius: 10px;
        background: var(--c-ink);
        color: #FFFFFF;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        min-height: 44px;
        padding: 0 10px;
        flex: 1;
        cursor: pointer;
        text-align: center;
      }
      .cv22-foot-done.is-done { background: var(--c-navy); }
    `;
    document.head.appendChild(style);
  }

  function renderBlock(b) {
    const type = b.type || 'concept';
    const titleText = b.heading || b.label || b.stage || '';
    const headHtml = titleText ? `<div class="cv22-block-head"><div class="cv22-block-label">${esc(titleText)}</div></div>` : '';

    if (type === 'concept') {
      return `<div class="cv22-block">${headHtml}<div class="cv22-concept">${esc(b.text || b.content || '')}</div></div>`;
    }
    if (type === 'tip') {
      return `<div class="cv22-block">${headHtml}<div class="cv22-tip">${esc(b.text || b.content || '')}</div></div>`;
    }
    if (type === 'example') {
      const parts = [];
      if (b.en) parts.push(`<div class="cv22-sheet">${esc(b.en)}</div>`);
      if (b.text) parts.push(`<p class="cv22-text" style="margin-top:8px">${esc(b.text)}</p>`);
      if (b.dataPoints && b.dataPoints.length) {
        parts.push(`<ul class="cv22-list">${b.dataPoints.map(dp => `<li>${esc(dp)}</li>`).join('')}</ul>`);
      }
      return `<div class="cv22-block">${headHtml}${parts.join('')}</div>`;
    }
    if (type === 'examples' || type === 'transformations') {
      return `<div class="cv22-block">${headHtml}<ul class="cv22-list">${(b.items || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    }
    if (type === 'method' || type === 'checklist') {
      const items = b.steps || b.items || b.points || [];
      const tag = type === 'checklist' ? 'ul' : 'ol';
      return `
        <div class="cv22-block">
          ${headHtml}
          ${b.text ? `<p class="cv22-text">${esc(b.text)}</p>` : ''}
          <${tag} class="cv22-list">
            ${items.map(x => {
              if (typeof x === 'string') return `<li>${esc(x)}</li>`;
              const head = x.title || x.step || x.en || x.q || '';
              const body = x.desc || x.detail || x.vi || x.a || x.text || '';
              return `<li>${head ? `<strong>${esc(head)}</strong>` : ''}${head && body ? ': ' : ''}${esc(body)}</li>`;
            }).join('')}
          </${tag}>
        </div>
      `;
    }
    if (type === 'model' || type === 'fullModel') {
      const copyChunks = [];
      const bodyParts = [];
      if (b.en) { copyChunks.push(b.en); bodyParts.push(`<div class="cv22-sheet">${esc(b.en)}</div>`); }
      if (b.sample) { copyChunks.push(b.sample); bodyParts.push(`<div class="cv22-sheet">${esc(b.sample)}</div>`); }
      if (b.formula) { copyChunks.push(b.formula); bodyParts.push(`<div class="cv22-sheet">${esc(b.formula)}</div>`); }
      if (b.template) { copyChunks.push(b.template); bodyParts.push(`<div class="cv22-sheet">${esc(b.template)}</div>`); }
      if (b.templates && b.templates.length) {
        copyChunks.push(b.templates.join('\n'));
        bodyParts.push(`<div class="cv22-sheet">${b.templates.map(t => `<p>${esc(t)}</p>`).join('')}</div>`);
      }
      if (b.paragraphs && b.paragraphs.length) {
        copyChunks.push(b.paragraphs.join('\n\n'));
        bodyParts.push(`<div class="cv22-sheet">${b.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>`);
      }
      if (b.note) bodyParts.push(`<div class="cv22-note">${esc(b.note)}</div>`);
      if (b.notes && b.notes.length) bodyParts.push(`<ul class="cv22-list">${b.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
      const copyPayload = copyChunks.join('\n');
      const copyBtn = copyPayload ? `<button type="button" class="cv22-copy-btn" data-cv22-copy="${esc(copyPayload)}">Sao chép</button>` : '';
      return `
        <div class="cv22-block">
          <div class="cv22-block-head">
            <div class="cv22-block-label">${esc(titleText || 'Mẫu tham khảo')}</div>
            ${copyBtn}
          </div>
          ${bodyParts.join('')}
        </div>
      `;
    }
    if (type === 'table') {
      const headers = b.headers || b.columns || [];
      const rows = b.rows || [];
      return `
        <div class="cv22-block">
          ${headHtml}
          ${b.text ? `<p class="cv22-text">${esc(b.text)}</p>` : ''}
          <div class="cv22-table-scroll">
            <table class="cv22-table">
              ${headers.length ? `<thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
              <tbody>
                ${rows.map(r => `<tr>${(Array.isArray(r) ? r : Object.values(r)).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (type === 'comparison') {
      return `
        <div class="cv22-block">
          ${headHtml}
          ${(b.rows || []).map(r => {
            if (Array.isArray(r)) {
              const title = r[0] || '';
              const desc = r[1] || '';
              const extra = r.slice(2).filter(Boolean).join(' · ');
              return `<div class="cv22-pair"><div class="cv22-good">${esc(title)}</div>${desc ? `<div class="cv22-text" style="margin-top:4px">${esc(desc)}</div>` : ''}${extra ? `<div class="cv22-note">${esc(extra)}</div>` : ''}</div>`;
            }
            return `<div class="cv22-pair"><div class="cv22-text">${esc(r.text || '')}</div></div>`;
          }).join('')}
        </div>
      `;
    }
    if (type === 'bridging') {
      const items = b.items || (b.before || b.after ? [b] : []);
      return `
        <div class="cv22-block">
          ${headHtml}
          ${items.map(r => `
            <div class="cv22-pair">
              ${r.before || r.bad ? `<div class="cv22-bad">Chưa nâng: ${esc(r.before || r.bad)}</div>` : ''}
              ${r.after || r.good ? `<div class="cv22-good">Nâng cấp: ${esc(r.after || r.good)}</div>` : ''}
              ${r.why ? `<div class="cv22-note">${esc(r.why)}</div>` : ''}
              ${r.moves && r.moves.length ? `<ul class="cv22-list">${r.moves.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
    if (type === 'rulePair') {
      const parts = [];
      if (b.wrong || b.right || b.why) {
        parts.push(`<div class="cv22-pair">${b.wrong ? `<div class="cv22-bad">Lỗi sai: ${esc(b.wrong)}</div>` : ''}${b.right ? `<div class="cv22-good">Cách chuẩn: ${esc(b.right)}</div>` : ''}${b.why ? `<div class="cv22-note">${esc(b.why)}</div>` : ''}</div>`);
      }
      if (b.pairs && b.pairs.length) {
        parts.push(b.pairs.map(r => `<div class="cv22-pair">${r.bad || r.wrong ? `<div class="cv22-bad">Lỗi sai: ${esc(r.bad || r.wrong)}</div>` : ''}${r.good || r.right ? `<div class="cv22-good">Cách chuẩn: ${esc(r.good || r.right)}</div>` : ''}${r.why ? `<div class="cv22-note">${esc(r.why)}</div>` : ''}</div>`).join(''));
      }
      if (b.items && b.items.length) {
        parts.push(`<ul class="cv22-list">${b.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
      }
      return `<div class="cv22-block">${headHtml}${parts.join('')}</div>`;
    }
    if (type === 'caseStudy') {
      return `
        <div class="cv22-block">
          ${headHtml}
          ${b.data ? `<div class="cv22-sheet"><strong>Dữ liệu:</strong> ${esc(b.data)}</div>` : ''}
          ${b.plan ? `<p class="cv22-text" style="margin-top:8px"><strong>Lập dàn ý:</strong> ${esc(b.plan)}</p>` : ''}
          ${b.guidance ? `<div class="cv22-note">${esc(b.guidance)}</div>` : ''}
        </div>
      `;
    }
    if (type === 'vocabGroups') {
      return `
        <div class="cv22-block">
          ${headHtml}
          ${(b.groups || []).map(g => `<div class="cv22-vgroup"><div class="cv22-vgroup-title">${esc(g.label || '')}</div><ul class="cv22-vlist">${(g.items || []).map(it => `<li>${formatVocabLine(it)}</li>`).join('')}</ul></div>`).join('')}
        </div>
      `;
    }
    if (type === 'vocab' || type === 'vocabList') {
      const items = b.items || b.words || [];
      if (items.length && typeof items[0] === 'string') {
        return `<div class="cv22-block">${headHtml}<ul class="cv22-vlist">${items.map(it => `<li>${formatVocabLine(it)}</li>`).join('')}</ul></div>`;
      }
      return `
        <div class="cv22-block">
          ${headHtml}
          <div class="cv22-table-scroll">
            <table class="cv22-table">
              <thead><tr><th>Từ / Cụm từ</th><th>Nghĩa &amp; Ghi chú</th></tr></thead>
              <tbody>
                ${items.map(w => {
                  const term = w.word || w.term || w.en || w.phrase || '';
                  const mean = [w.ipa, w.pos, w.vi || w.meaning, w.example].filter(Boolean).join(' · ');
                  return `<tr><td><strong>${esc(term)}</strong></td><td>${esc(mean)}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    const fallbackText = b.text || b.content || b.body || b.note || '';
    return fallbackText ? `<div class="cv22-block">${headHtml}<div class="cv22-text">${esc(fallbackText)}</div></div>` : '';
  }

  function renderTopicRow(lessonId, idx) {
    const l = getLessonObj(lessonId);
    if (!l) return '';
    const countParts = l.sections.reduce((acc, s) => acc + s.items.length, 0);
    const doneParts = l.sections.reduce((acc, s) => acc + s.items.filter(it => state.doneItems[it.id]).length, 0);
    const numStr = String(idx + 1).padStart(2, '0');
    const metaText = doneParts > 0 ? `${doneParts}/${countParts} ›` : `${countParts} mục ›`;
    return `
      <button type="button" class="cv22-row-btn" data-cv22-lesson="${esc(l.id)}">
        <span class="cv22-row-num">${numStr}</span>
        <div class="cv22-row-main">
          <div class="cv22-row-title">${esc(l.title)}</div>
          <div class="cv22-row-micro">${esc(l.summary || l.pages)}</div>
        </div>
        <span class="cv22-row-meta ${doneParts === countParts && countParts > 0 ? '' : 'muted'}">${metaText}</span>
      </button>
    `;
  }

  function renderHomeView() {
    const doneCount = Object.values(state.doneItems).filter(Boolean).length;
    const pct = APP_DATA.totalItems ? Math.round((doneCount / APP_DATA.totalItems) * 100) : 0;
    const q = state.query.trim().toLowerCase();

    let searchResultsHtml = '';
    if (q.length >= 2) {
      const matches = Object.values(APP_DATA.lessons).filter(l =>
        l.title.toLowerCase().includes(q) || (l.summary || '').toLowerCase().includes(q)
      );
      searchResultsHtml = `
        <div class="cv22-kicker">Kết quả tìm nhanh (${matches.length})</div>
        <div class="cv22-row-list">
          ${matches.length ? matches.map((l, i) => renderTopicRow(l.id, i)).join('') : '<p class="cv22-sub">Không tìm thấy dạng đề khớp từ khóa.</p>'}
        </div>
      `;
    }

    const skillGridHtml = APP_DATA.nav.skills.map(sk => `
      <button type="button" class="cv22-skill-btn" data-cv22-skill="${esc(sk.id)}">
        <div class="cv22-skill-top">
          <span class="cv22-skill-bar"></span>
          ${SKILL_ICONS[sk.id] || ''}
        </div>
        <div>
          <div class="cv22-skill-head">
            <span class="cv22-skill-name">${esc(sk.title)}</span>
            <span class="cv22-skill-arrow">›</span>
          </div>
          <div class="cv22-skill-micro">${esc(sk.sub)}</div>
        </div>
      </button>
    `).join('');

    const gr = APP_DATA.nav.grammar;

    return `
      <div class="cv22-home-head">
        <h1 class="cv22-title">IELTS Core</h1>
        <span class="cv22-stat">${doneCount}/${APP_DATA.totalItems} mục</span>
      </div>
      <p class="cv22-sub">31 chuyên đề chuẩn Band 6.0+ · Chọn kỹ năng để mở bài học ngay</p>
      <div class="cv22-track"><div class="cv22-fill" style="width:${pct}%"></div></div>

      <div class="cv22-search-wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="search" id="cv22Search" class="cv22-search" placeholder="Tìm nhanh dạng đề (Dynamic, Process, TFNG)..." value="${esc(state.query)}">
      </div>

      ${q.length >= 2 ? searchResultsHtml : `
        <div class="cv22-kicker">4 Kỹ năng chính</div>
        <div class="cv22-skill-grid">${skillGridHtml}</div>

        <div class="cv22-kicker">Nền tảng dùng chung</div>
        <div class="cv22-row-list">
          <button type="button" class="cv22-row-btn" data-cv22-skill="grammar">
            <span class="cv22-row-num">04</span>
            <div class="cv22-row-main">
              <div class="cv22-row-title">${esc(gr.title)}</div>
              <div class="cv22-row-micro">${esc(gr.sub)}</div>
            </div>
            <span class="cv22-row-meta">Mở ›</span>
          </button>
        </div>
      `}
    `;
  }

  function renderSkillView() {
    const sk = getSkillObj(state.skillId);
    let topics = sk.topics || [];
    let subLine = sk.sub;
    let filterHtml = '';

    if (sk.filters) {
      const activeF = sk.filters.find(f => f.id === state.taskFilterId) || sk.filters[0];
      state.taskFilterId = activeF.id;
      topics = activeF.topics;
      subLine = `${activeF.label} · ${topics.length} dạng đề`;
      filterHtml = `
        <div class="cv22-filter-strip">
          ${sk.filters.map(f => `
            <button type="button" class="cv22-filter-tab ${state.taskFilterId === f.id ? 'active' : ''}" data-cv22-task="${esc(f.id)}">
              ${esc(f.label)}
            </button>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="cv22-sticky-top">
        <div class="cv22-topbar-row">
          <button type="button" class="cv22-back-btn" data-cv22-back="1">‹ Trang chủ</button>
          <span class="cv22-context">${esc(sk.title)}</span>
        </div>
        ${filterHtml}
      </div>
      <h1 class="cv22-title">${esc(sk.title)}</h1>
      <p class="cv22-sub">${esc(subLine)} · Bấm vào 1 dạng đề để mở bộ lọc kiến thức</p>
      <div class="cv22-row-list">${topics.map((id, i) => renderTopicRow(id, i)).join('')}</div>
    `;
  }

  function renderLessonView() {
    const l = getLessonObj(state.lessonId);
    const sec = l.sections.find(s => s.id === state.sectionId) || l.sections[0];
    state.sectionId = sec.id;
    const it = sec.items[state.itemIndex] || sec.items[0];
    const backLabel = state.skillId ? getSkillObj(state.skillId).title : 'Trang chủ';
    const isDone = !!state.doneItems[it.id];
    const hasPrev = state.itemIndex > 0;
    const hasNext = state.itemIndex < sec.items.length - 1;

    const layer1Html = `
      <div class="cv22-filter-strip">
        ${l.sections.map(s => `
          <button type="button" class="cv22-filter-tab ${s.id === sec.id ? 'active' : ''}" data-cv22-section="${esc(s.id)}">
            ${esc(s.short)} (${s.items.length})
          </button>
        `).join('')}
      </div>
    `;

    const layer2Html = sec.items.length > 1 ? `
      <div class="cv22-subfilter-strip">
        ${sec.items.map((item, idx) => `
          <button type="button" class="cv22-subfilter-btn ${idx === state.itemIndex ? 'active' : ''} ${state.doneItems[item.id] ? 'is-done' : ''}" data-cv22-item="${idx}">
            ${esc(item.short)}
          </button>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="cv22-sticky-top">
        <div class="cv22-topbar-row">
          <button type="button" class="cv22-back-btn" data-cv22-back="1">‹ ${esc(backLabel)}</button>
          <span class="cv22-context">${esc(l.title)}</span>
        </div>
        ${layer1Html}
        ${layer2Html}
      </div>

      <h2 class="cv22-item-heading">${esc(it.title)}</h2>
      <p class="cv22-item-meta">${esc(sec.title)} · Phần ${state.itemIndex + 1} / ${sec.items.length}</p>
      <div>${(it.blocks || []).map(renderBlock).join('')}</div>

      <div class="cv22-thumb-bar">
        <button type="button" class="cv22-foot-nav accent" data-cv22-back="1">‹ Dạng đề</button>
        <button type="button" class="cv22-foot-nav" data-cv22-prev="1" ${hasPrev ? '' : 'disabled'}>‹ Trước</button>
        <button type="button" class="cv22-foot-done ${isDone ? 'is-done' : ''}" data-cv22-done="${esc(it.id)}">
          ${isDone ? 'Đã đọc ✓' : 'Đã đọc'}
        </button>
        <button type="button" class="cv22-foot-nav" data-cv22-next="1" ${hasNext ? '' : 'disabled'}>Tiếp ›</button>
      </div>
    `;
  }

  let rendering = false;
  function renderIntoAppMain() {
    if (!APP_DATA || rendering) return;
    const tab = getActiveAppTab();
    if (tab !== 'home' && tab !== 'knowledge') return;

    const appMain = document.getElementById('appMain');
    if (!appMain) return;

    rendering = true;
    try {
      let root = document.getElementById('coreV22Root');
      if (!root) {
        appMain.innerHTML = '';
        root = document.createElement('div');
        root.id = 'coreV22Root';
        appMain.appendChild(root);
      }

      if (state.screen === 'home') root.innerHTML = renderHomeView();
      else if (state.screen === 'skill') root.innerHTML = renderSkillView();
      else if (state.screen === 'lesson') root.innerHTML = renderLessonView();

      const searchEl = document.getElementById('cv22Search');
      if (searchEl) {
        searchEl.addEventListener('input', e => {
          state.query = e.target.value;
          renderIntoAppMain();
          const ni = document.getElementById('cv22Search');
          if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
        });
      }
    } finally {
      rendering = false;
    }
  }

  function goBack() {
    if (state.screen === 'lesson') {
      state.screen = state.skillId ? 'skill' : 'home';
      state.lessonId = null;
      renderIntoAppMain();
      window.scrollTo(0, 0);
    } else if (state.screen === 'skill') {
      state.screen = 'home';
      state.skillId = null;
      renderIntoAppMain();
      window.scrollTo(0, 0);
    }
  }

  function bindGlobalEvents() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;

      // Bottom nav tab clicks: reset to home when tapping active home/knowledge tab
      if (btn.classList.contains('nav-item')) {
        const t = btn.getAttribute('data-tab');
        if (t === 'home' || t === 'knowledge') {
          state.screen = 'home';
          state.skillId = null;
          state.lessonId = null;
          setTimeout(renderIntoAppMain, 30);
        }
        return;
      }

      if (!btn.closest('#coreV22Root')) return;

      if (btn.dataset.cv22Copy !== undefined) { copyText(btn.dataset.cv22Copy, btn); return; }
      if (btn.dataset.cv22Back) { goBack(); return; }
      if (btn.dataset.cv22Skill) {
        const sk = getSkillObj(btn.dataset.cv22Skill);
        state.screen = 'skill';
        state.skillId = btn.dataset.cv22Skill;
        state.lessonId = null;
        state.taskFilterId = (sk && sk.filters && sk.filters.length) ? sk.filters[0].id : null;
        renderIntoAppMain();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv22Task) {
        state.taskFilterId = btn.dataset.cv22Task;
        renderIntoAppMain();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv22Lesson) {
        const l = getLessonObj(btn.dataset.cv22Lesson);
        if (!l) return;
        state.screen = 'lesson';
        state.lessonId = l.id;
        state.sectionId = l.sections[0].id;
        state.itemIndex = 0;
        renderIntoAppMain();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv22Section) {
        state.sectionId = btn.dataset.cv22Section;
        state.itemIndex = 0;
        renderIntoAppMain();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv22Item !== undefined) {
        state.itemIndex = Number(btn.dataset.cv22Item);
        renderIntoAppMain();
        window.scrollTo(0, 0);
        return;
      }
      if (btn.dataset.cv22Done) {
        const id = btn.dataset.cv22Done;
        state.doneItems[id] = !state.doneItems[id];
        saveDone();
        renderIntoAppMain();
        return;
      }
      if (btn.dataset.cv22Prev) {
        if (state.itemIndex > 0) { state.itemIndex -= 1; renderIntoAppMain(); window.scrollTo(0, 0); }
        return;
      }
      if (btn.dataset.cv22Next) {
        const l = getLessonObj(state.lessonId);
        const sec = l.sections.find(s => s.id === state.sectionId) || l.sections[0];
        if (state.itemIndex < sec.items.length - 1) { state.itemIndex += 1; renderIntoAppMain(); window.scrollTo(0, 0); }
        return;
      }
    });

    // Native iOS swipe-right from left edge to go back
    let sx = 0, sy = 0;
    document.addEventListener('touchstart', e => {
      if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = Math.abs(e.changedTouches[0].clientY - sy);
        if (sx < 55 && dx > 65 && dy < 50 && state.screen !== 'home') goBack();
      }
    }, { passive: true });
  }

  function startObserver() {
    const appMain = document.getElementById('appMain');
    if (!appMain) return;
    const obs = new MutationObserver(() => {
      if (rendering) return;
      const tab = getActiveAppTab();
      if ((tab === 'home' || tab === 'knowledge') && !document.getElementById('coreV22Root')) {
        renderIntoAppMain();
      }
    });
    obs.observe(appMain, { childList: true });
  }

  function init() {
    injectStyles();
    bindGlobalEvents();
    fetch(DATA_URL, { cache: 'no-cache' })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(data => {
        APP_DATA = data;
        startObserver();
        renderIntoAppMain();
      })
      .catch(err => console.error('[core-pdf-v22] Failed to load dataset:', err));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
