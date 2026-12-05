/* ==========================================================================
   未解決の境界 — アプリケーションロジック
   検索・多軸フィルター・KaTeX数式組版・詳細リーダーモーダル・読了/保存・体験ラボ
   ========================================================================== */

(function () {
  'use strict';

  var ALL_PROBLEMS = [].concat(window.MATH_PROBLEMS || [], window.PHYSICS_PROBLEMS || []);
  var WALLS = window.UNSOLVED_WALLS || {};

  var STORAGE_READ = 'unsolved_frontier_read_v1';
  var STORAGE_SAVED = 'unsolved_frontier_saved_v1';
  var STORAGE_THEME = 'unsolved_frontier_theme';

  var state = {
    field: 'all', // 'all' | 'math' | 'physics' | 'millennium' | 'saved'
    wall: 'all',  // 'all' | wallType key
    query: '',
    sort: 'default',
    readIds: loadIdSet(STORAGE_READ),
    savedIds: loadIdSet(STORAGE_SAVED),
    activeProblemId: null
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function loadIdSet(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return new Set();
      var arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveIdSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderLatexInto(container) {
    if (!container) return;
    var mathNodes = container.querySelectorAll('[data-latex]');
    mathNodes.forEach(function (el) {
      var tex = el.getAttribute('data-latex') || '';
      var isDisplay = el.getAttribute('data-display') === 'true';
      if (window.katex && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, el, {
            displayMode: isDisplay,
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          el.textContent = tex;
        }
      } else {
        // KaTeX読み込み前またはオフライン時のクリーンなテキスト表示
        el.textContent = tex.replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, '');
      }
    });
  }

  function getProblemById(id) {
    for (var i = 0; i < ALL_PROBLEMS.length; i++) {
      if (ALL_PROBLEMS[i].id === id) return ALL_PROBLEMS[i];
    }
    return null;
  }

  /* ------------------------------------------------------------------------
     Filtering & Sorting
     ------------------------------------------------------------------------ */
  function getFilteredProblems() {
    var needle = state.query.trim().toLowerCase();

    var list = ALL_PROBLEMS.filter(function (p) {
      if (state.field === 'math' && p.field !== 'math') return false;
      if (state.field === 'physics' && p.field !== 'physics') return false;
      if (state.field === 'millennium' && !p.millennium) return false;
      if (state.field === 'saved' && !state.savedIds.has(p.id)) return false;

      if (state.wall !== 'all') {
        var matchesPrimary = p.wallType === state.wall;
        var matchesSecondary =
          Array.isArray(p.wallSecondary) && p.wallSecondary.indexOf(state.wall) !== -1;
        if (!matchesPrimary && !matchesSecondary) return false;
      }

      if (needle) {
        var haystack = [
          p.code,
          p.title,
          p.englishTitle,
          p.proposer,
          p.tagline,
          p.fieldLabel,
          p.statusLabel,
          (p.subfields || []).join(' '),
          (p.keywords || []).join(' '),
          (p.overview || []).join(' '),
          (p.hardPoints || [])
            .map(function (h) {
              return h.title + ' ' + h.category + ' ' + h.detail;
            })
            .join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.indexOf(needle) === -1) return false;
      }

      return true;
    });

    if (state.sort === 'oldest') {
      list.sort(function (a, b) {
        return a.year - b.year;
      });
    } else if (state.sort === 'newest') {
      list.sort(function (a, b) {
        return b.year - a.year;
      });
    } else if (state.sort === 'unread') {
      list.sort(function (a, b) {
        var ra = state.readIds.has(a.id) ? 1 : 0;
        var rb = state.readIds.has(b.id) ? 1 : 0;
        if (ra !== rb) return ra - rb;
        return ALL_PROBLEMS.indexOf(a) - ALL_PROBLEMS.indexOf(b);
      });
    }

    return list;
  }

  /* ------------------------------------------------------------------------
     Render Counters & Progress
     ------------------------------------------------------------------------ */
  function updateCountsUI() {
    var readEl = document.getElementById('header-read-count');
    if (readEl) {
      readEl.textContent = state.readIds.size + ' / ' + ALL_PROBLEMS.length;
    }
    var savedCountEl = document.getElementById('count-saved');
    if (savedCountEl) {
      savedCountEl.textContent = String(state.savedIds.size);
    }
  }

  /* ------------------------------------------------------------------------
     Render Catalog Cards
     ------------------------------------------------------------------------ */
  function renderCatalog() {
    var grid = document.getElementById('problems-grid');
    var statusEl = document.getElementById('catalog-result-status');
    var resetBtn = document.getElementById('reset-all-filters-btn');
    if (!grid) return;

    var list = getFilteredProblems();
    var hasActiveFilter =
      state.field !== 'all' || state.wall !== 'all' || state.query.trim() !== '';

    if (resetBtn) {
      resetBtn.hidden = !hasActiveFilter;
    }

    if (statusEl) {
      if (hasActiveFilter) {
        statusEl.innerHTML =
          '該当 <strong>' +
          list.length +
          '</strong> 問（全 ' +
          ALL_PROBLEMS.length +
          ' 問中）';
      } else {
        statusEl.innerHTML = '全 <strong>' + list.length + '</strong> 問を表示中';
      }
    }

    if (list.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '<h3>条件に一致する未解決問題が見つかりませんでした</h3>' +
        '<p>検索キーワードを変えるか、分野・難しさの壁フィルターをリセットしてみてください。</p>' +
        '<button type="button" class="btn btn-secondary" id="empty-reset-btn">絞り込みをリセット</button>' +
        '</div>';
      var emptyReset = document.getElementById('empty-reset-btn');
      if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);
      return;
    }

    var html = list
      .map(function (p) {
        var wall = WALLS[p.wallType] || { shortLabel: '' };
        var isRead = state.readIds.has(p.id);
        var isSaved = state.savedIds.has(p.id);
        var firstHard = p.hardPoints && p.hardPoints[0] ? p.hardPoints[0].title : '';
        var cardYear = (p.yearDisplay || '').split('（')[0];
        var cardFormula = p.cardFormulaLatex || p.formulaLatex;

        return (
          '<article class="problem-card" data-problem-id="' +
          escapeHtml(p.id) +
          '" data-field="' +
          escapeHtml(p.field) +
          '" tabindex="0" role="button" aria-label="' +
          escapeHtml(p.title + ' の詳細解説を開く') +
          '">' +
          '<div class="card-top-meta">' +
          '<div class="card-badges">' +
          '<span class="code-badge code-badge--' +
          escapeHtml(p.field) +
          '">' +
          escapeHtml(p.code + ' · ' + p.fieldLabel) +
          '</span>' +
          (p.millennium ? '<span class="millennium-tag">ミレニアム懸賞</span>' : '') +
          '</div>' +
          '<span class="card-year">' +
          escapeHtml(cardYear) +
          '</span>' +
          '</div>' +
          '<h3 class="card-title">' +
          escapeHtml(p.title) +
          '</h3>' +
          '<p class="card-en-title">' +
          escapeHtml(p.englishTitle) +
          '</p>' +
          '<p class="card-tagline">' +
          escapeHtml(p.tagline) +
          '</p>' +
          '<div class="card-formula-preview" aria-label="象徴的な数式">' +
          '<span data-latex="' +
          escapeHtml(cardFormula) +
          '" data-display="false"></span>' +
          '</div>' +
          '<div class="card-hard-teaser">' +
          '<span class="card-hard-label">ここが難しい（壁の核心）</span><br />' +
          escapeHtml(firstHard) +
          '</div>' +
          '<div class="card-footer">' +
          '<span class="wall-pill">' +
          escapeHtml(wall.shortLabel) +
          '</span>' +
          '<div class="card-footer-right">' +
          (isRead ? '<span class="read-badge">✓ 読了</span>' : '') +
          '<button type="button" class="bookmark-mini-btn ' +
          (isSaved ? 'is-saved' : '') +
          '" data-bookmark-id="' +
          escapeHtml(p.id) +
          '" aria-label="' +
          escapeHtml(isSaved ? '保存を解除' : '後で読むために保存') +
          '" title="' +
          escapeHtml(isSaved ? '保存済み（クリックで解除）' : '保存する') +
          '">' +
          (isSaved ? '★' : '☆') +
          '</button>' +
          '<span class="card-open-cta">解説を読む →</span>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.innerHTML = html;
    renderLatexInto(grid);
  }

  /* ------------------------------------------------------------------------
     Render Five Walls Map
     ------------------------------------------------------------------------ */
  function renderWallsMap() {
    var container = document.getElementById('walls-grid');
    if (!container) return;

    var order = ['machinery', 'clash', 'nonlinear', 'barrier', 'infinite'];
    var numerals = ['I', 'II', 'III', 'IV', 'V'];

    container.innerHTML = order
      .map(function (key, idx) {
        var w = WALLS[key];
        if (!w) return '';
        var count = ALL_PROBLEMS.filter(function (p) {
          return (
            p.wallType === key ||
            (Array.isArray(p.wallSecondary) && p.wallSecondary.indexOf(key) !== -1)
          );
        }).length;

        return (
          '<article class="wall-card">' +
          '<span class="wall-card-num">' +
          numerals[idx] +
          '</span>' +
          '<h3 class="wall-card-title">' +
          escapeHtml(w.label) +
          '</h3>' +
          '<span class="wall-card-sig">' +
          escapeHtml(w.signature) +
          '</span>' +
          '<p class="wall-card-desc">' +
          escapeHtml(w.description) +
          '</p>' +
          '<button type="button" class="wall-card-filter-btn" data-jump-wall="' +
          escapeHtml(key) +
          '">該当する ' +
          count +
          ' 問を見る →</button>' +
          '</article>'
        );
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Detail Reader Modal
     ------------------------------------------------------------------------ */
  var modalEl = document.getElementById('problem-reader-modal');
  var readerBodyEl = document.getElementById('reader-body');
  var readerBadgesEl = document.getElementById('reader-topbar-badges');
  var readerNavEl = document.getElementById('reader-footer-nav');
  var readerBookmarkBtn = document.getElementById('reader-bookmark-btn');
  var readerShareBtn = document.getElementById('reader-share-btn');
  var lastFocusedBeforeModal = null;

  function updateModalBookmarkBtn(id) {
    if (!readerBookmarkBtn) return;
    var saved = state.savedIds.has(id);
    readerBookmarkBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    readerBookmarkBtn.textContent = saved ? '★ 保存済み' : '☆ 保存';
  }

  function openProblemModal(id, options) {
    var p = getProblemById(id);
    if (!p || !modalEl || !readerBodyEl) return;

    if (!state.activeProblemId) {
      lastFocusedBeforeModal = document.activeElement;
    }

    state.activeProblemId = p.id;
    state.readIds.add(p.id);
    saveIdSet(STORAGE_READ, state.readIds);
    updateCountsUI();

    if (!(options && options.skipHash)) {
      try {
        history.replaceState(null, '', '#problem=' + encodeURIComponent(p.id));
      } catch (e) {}
    }

    var primaryWall = WALLS[p.wallType] || { label: '' };
    var secondaryWalls = (p.wallSecondary || [])
      .map(function (k) {
        return WALLS[k] ? WALLS[k].shortLabel : '';
      })
      .filter(Boolean);

    readerBadgesEl.innerHTML =
      '<span class="code-badge code-badge--' +
      escapeHtml(p.field) +
      '">' +
      escapeHtml(p.code + ' · ' + p.fieldLabel) +
      '</span>' +
      (p.millennium ? '<span class="millennium-tag">' + escapeHtml(p.prize || 'ミレニアム懸賞問題') + '</span>' : '') +
      '<span class="wall-pill">' +
      escapeHtml(primaryWall.label) +
      '</span>';

    updateModalBookmarkBtn(p.id);

    var diagramHtml =
      window.UnsolvedDiagrams && typeof window.UnsolvedDiagrams.render === 'function'
        ? window.UnsolvedDiagrams.render(p.diagramType)
        : '';

    var hardPointsHtml = (p.hardPoints || [])
      .map(function (h, idx) {
        return (
          '<div class="hard-point-item">' +
          '<div class="hard-point-head">' +
          '<span class="hard-point-index">壁 0' +
          (idx + 1) +
          '</span>' +
          '<span class="hard-point-cat">' +
          escapeHtml(h.category) +
          '</span>' +
          '</div>' +
          '<h4 class="hard-point-title">' +
          escapeHtml(h.title) +
          '</h4>' +
          '<p class="hard-point-detail">' +
          escapeHtml(h.detail) +
          '</p>' +
          '</div>'
        );
      })
      .join('');

    var attemptsHtml = (p.attempts || [])
      .map(function (a) {
        return (
          '<li class="attempt-item">' +
          '<span class="attempt-year">' +
          escapeHtml(a.year) +
          '</span>' +
          '<p class="attempt-text">' +
          escapeHtml(a.text) +
          '</p>' +
          '</li>'
        );
      })
      .join('');

    var relatedHtml = (p.relatedIds || [])
      .map(function (rid) {
        var rp = getProblemById(rid);
        if (!rp) return '';
        return (
          '<button type="button" class="related-link-btn" data-open-related="' +
          escapeHtml(rp.id) +
          '">' +
          '<span class="code-badge code-badge--' +
          escapeHtml(rp.field) +
          '">' +
          escapeHtml(rp.code) +
          '</span>' +
          '<span>' +
          escapeHtml(rp.title) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    readerBodyEl.setAttribute('data-field', p.field);
    readerBodyEl.innerHTML =
      '<h2 class="reader-title" id="reader-title">' +
      escapeHtml(p.title) +
      '</h2>' +
      '<p class="reader-en-title">' +
      escapeHtml(p.englishTitle) +
      '</p>' +
      '<div class="reader-meta-grid">' +
      '<div><span class="reader-meta-label">提唱・起源</span><span class="reader-meta-val">' +
      escapeHtml(p.yearDisplay + ' ／ ' + p.proposer) +
      '</span></div>' +
      '<div><span class="reader-meta-label">専門分野</span><span class="reader-meta-val">' +
      escapeHtml((p.subfields || []).join('・')) +
      '</span></div>' +
      '<div><span class="reader-meta-label">現在のステータス</span><span class="reader-meta-val">' +
      escapeHtml(p.statusLabel) +
      '</span></div>' +
      '</div>' +
      '<div class="reader-formula-box" data-field="' +
      escapeHtml(p.field) +
      '">' +
      '<div class="reader-formula-math" data-latex="' +
      escapeHtml(p.formulaLatex) +
      '" data-display="true"></div>' +
      '<p class="reader-formula-caption">' +
      escapeHtml(p.formulaCaption) +
      '</p>' +
      '</div>' +
      '<section class="reader-block">' +
      '<h3 class="reader-block-title"><span class="reader-block-num">I.</span>問題の本質 — 何を問うているのか</h3>' +
      '<div class="reader-prose">' +
      (p.overview || [])
        .map(function (para) {
          return '<p>' + escapeHtml(para) + '</p>';
        })
        .join('') +
      '</div>' +
      '<div class="intuition-callout"><strong>直感的なイメージ</strong>' +
      escapeHtml(p.intuition) +
      '</div>' +
      '</section>' +
      diagramHtml +
      '<section class="reader-block">' +
      '<h3 class="reader-block-title"><span class="reader-block-num">II.</span>いったい「どこが難しいのか」— 3つの核心的な壁</h3>' +
      (secondaryWalls.length
        ? '<p style="margin:0 0 14px;font-size:0.82rem;color:var(--ink-muted);">主な障壁タイプ：<strong>' +
          escapeHtml(primaryWall.label) +
          '</strong>（関連：' +
          escapeHtml(secondaryWalls.join('・')) +
          '）</p>'
        : '') +
      '<div class="hard-points-list">' +
      hardPointsHtml +
      '</div>' +
      '</section>' +
      '<section class="reader-block">' +
      '<h3 class="reader-block-title"><span class="reader-block-num">III.</span>これまでの挑戦と現在の到達点</h3>' +
      '<ol class="attempts-list">' +
      attemptsHtml +
      '</ol>' +
      '</section>' +
      '<section class="reader-block">' +
      '<h3 class="reader-block-title"><span class="reader-block-num">IV.</span>もし解けたら、世界はどう変わるか</h3>' +
      '<div class="reader-prose"><p>' +
      escapeHtml(p.impact) +
      '</p></div>' +
      '</section>' +
      (relatedHtml
        ? '<section class="reader-block"><h3 class="reader-block-title"><span class="reader-block-num">V.</span>関連する未解決問題</h3><div class="related-chips">' +
          relatedHtml +
          '</div></section>'
        : '') +
      '<aside class="reader-pr-strip" aria-label="PR：HisatorNotebook">' +
      '<div class="reader-pr-left">' +
      '<img class="reader-pr-logo" src="./assets/hisator-logo.webp" width="36" height="36" alt="HisatorNotebook" decoding="async" />' +
      '<div class="reader-pr-text">' +
      '<span class="pr-tag">PR · 広告</span> <strong>HisatorNotebook</strong> — この難問の関連論文・PDF・数式メモをマインドマップと4画面分割で体系整理（Windows / Android）' +
      '</div>' +
      '</div>' +
      '<a class="reader-pr-cta" href="https://hisator-notebook.com/" target="_blank" rel="sponsored noopener noreferrer">公式サイトへ ↗</a>' +
      '</aside>';

    renderLatexInto(readerBodyEl);
    readerBodyEl.scrollTop = 0;

    // Prev / Next navigation across ALL_PROBLEMS
    var idx = ALL_PROBLEMS.indexOf(p);
    var prev = ALL_PROBLEMS[(idx - 1 + ALL_PROBLEMS.length) % ALL_PROBLEMS.length];
    var next = ALL_PROBLEMS[(idx + 1) % ALL_PROBLEMS.length];

    readerNavEl.innerHTML =
      '<button type="button" class="reader-nav-btn" data-nav-id="' +
      escapeHtml(prev.id) +
      '"><span>← ' +
      escapeHtml(prev.code + ' ' + prev.title) +
      '</span></button>' +
      '<button type="button" class="reader-nav-btn" data-nav-id="' +
      escapeHtml(next.id) +
      '"><span>' +
      escapeHtml(next.code + ' ' + next.title) +
      ' →</span></button>';

    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(function () {
      modalEl.classList.add('is-open');
    });

    // Update read badge on cards without jarring scroll
    renderCatalog();
  }

  function closeProblemModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    state.activeProblemId = null;

    setTimeout(function () {
      if (!state.activeProblemId) {
        modalEl.hidden = true;
      }
    }, 180);

    if (window.location.hash && window.location.hash.indexOf('#problem=') === 0) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (e) {}
    }

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function toggleBookmark(id) {
    if (!id) return;
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
    } else {
      state.savedIds.add(id);
    }
    saveIdSet(STORAGE_SAVED, state.savedIds);
    updateCountsUI();
    renderCatalog();
    if (state.activeProblemId === id) {
      updateModalBookmarkBtn(id);
    }
  }

  function resetAllFilters() {
    state.field = 'all';
    state.wall = 'all';
    state.query = '';
    var searchInput = document.getElementById('problem-search-input');
    var clearBtn = document.getElementById('search-clear-btn');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;

    syncFilterButtons();
    renderCatalog();
  }

  function syncFilterButtons() {
    document.querySelectorAll('#field-tabs .tab-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-field') === state.field;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('#wall-filter-row .wall-chip').forEach(function (btn) {
      var active = btn.getAttribute('data-wall') === state.wall;
      btn.classList.toggle('is-active', active);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Lab 1: Collatz Trajectory Explorer
     ------------------------------------------------------------------------ */
  function computeCollatz(startNum) {
    var n = BigInt(startNum);
    var seq = [n];
    var peak = n;
    var maxSteps = 2000;
    while (n > 1n && seq.length < maxSteps) {
      if (n % 2n === 0n) {
        n = n / 2n;
      } else {
        n = 3n * n + 1n;
      }
      if (n > peak) peak = n;
      seq.push(n);
    }
    return { seq: seq, peak: peak, steps: seq.length - 1 };
  }

  function renderCollatz(startNum) {
    var safeNum = Math.max(1, Math.min(1000000000000, Math.floor(Number(startNum) || 27)));
    var inputEl = document.getElementById('collatz-input');
    if (inputEl) inputEl.value = String(safeNum);

    var res = computeCollatz(safeNum);
    var stepsEl = document.getElementById('collatz-steps');
    var peakEl = document.getElementById('collatz-peak');
    var ratioEl = document.getElementById('collatz-ratio');
    var svgEl = document.getElementById('collatz-svg');
    var previewEl = document.getElementById('collatz-seq-preview');

    if (stepsEl) stepsEl.textContent = res.steps.toLocaleString('ja-JP') + ' 回';
    if (peakEl) peakEl.textContent = Number(res.peak).toLocaleString('ja-JP');
    if (ratioEl) {
      var ratio = Number(res.peak) / safeNum;
      ratioEl.textContent = (ratio >= 100 ? Math.round(ratio).toLocaleString('ja-JP') : ratio.toFixed(1)) + ' 倍';
    }

    if (svgEl) {
      var W = 520;
      var H = 196;
      var padL = 42;
      var padR = 16;
      var padT = 22;
      var padB = 26;
      var maxLog = Math.max(1, Math.log10(Number(res.peak)));
      var peakIdx = 0;
      res.seq.forEach(function (v, idx) {
        if (v === res.peak) peakIdx = idx;
      });

      var pts = res.seq
        .map(function (v, i) {
          var x =
            res.seq.length === 1
              ? padL
              : padL + (i / (res.seq.length - 1)) * (W - padL - padR);
          var y = H - padB - (Math.log10(Number(v)) / maxLog) * (H - padT - padB);
          return x.toFixed(1) + ',' + y.toFixed(1);
        })
        .join(' ');

      var peakX =
        res.seq.length === 1
          ? padL
          : padL + (peakIdx / (res.seq.length - 1)) * (W - padL - padR);
      var peakY = padT;

      svgEl.innerHTML =
        '<line x1="' +
        padL +
        '" y1="' +
        (H - padB) +
        '" x2="' +
        (W - padR) +
        '" y2="' +
        (H - padB) +
        '" stroke="var(--border-strong)" stroke-width="1"/>' +
        '<line x1="' +
        padL +
        '" y1="' +
        padT +
        '" x2="' +
        padL +
        '" y2="' +
        (H - padB) +
        '" stroke="var(--border-strong)" stroke-width="1"/>' +
        '<polyline points="' +
        pts +
        '" fill="none" stroke="var(--accent-math)" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="' +
        peakX.toFixed(1) +
        '" cy="' +
        peakY +
        '" r="4.5" fill="var(--accent-physics)"/>' +
        '<text x="' +
        (peakX > W * 0.65 ? (peakX - 8).toFixed(1) : (peakX + 8).toFixed(1)) +
        '" y="' +
        (peakY + 4) +
        '" text-anchor="' +
        (peakX > W * 0.65 ? 'end' : 'start') +
        '" font-size="10.5" font-family="var(--font-mono)" font-weight="600" fill="var(--accent-physics)">Peak: ' +
        Number(res.peak).toLocaleString('ja-JP') +
        '</text>' +
        '<text x="' +
        (padL - 6) +
        '" y="' +
        (H - padB + 4) +
        '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--ink-muted)">1</text>' +
        '<text x="' +
        (W / 2) +
        '" y="' +
        (H - 6) +
        '" text-anchor="middle" font-size="10" fill="var(--ink-muted)">ステップ数（縦軸：対数スケール log₁₀ n）</text>';
    }

    if (previewEl) {
      var shown = res.seq.slice(0, 48).map(function (v) {
        return Number(v).toLocaleString('ja-JP');
      });
      previewEl.textContent =
        shown.join(' → ') + (res.seq.length > 48 ? ' → … → 4 → 2 → 1' : '');
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Lab 2: Physics Energy Scale Gap Explorer
     ------------------------------------------------------------------------ */
  var SCALE_LANDMARKS = [
    {
      exp: -3,
      name: '宇宙マイクロ波背景放射（CMB）',
      badge: '10⁻³ eV (~2.7 K)',
      desc: 'ビッグバンから38万年後に放たれた宇宙最古の光。ハッブル・テンションやダークマターの精密証拠がこの微弱な光の温度揺らぎに刻まれています。'
    },
    {
      exp: 0,
      name: '可視光・化学反応のスケール',
      badge: '1 eV',
      desc: '人間の目に見える光や分子の化学結合エネルギー。私たちの日常世界の物理はすべてこの近傍で起きています。'
    },
    {
      exp: 6,
      name: '原子核反応・電子質量スケール',
      badge: '1 MeV (10⁶ eV)',
      desc: '太陽の中心で起きる核融合や、電子の静止エネルギー（0.511 MeV）の領域。原子核物理学の舞台です。'
    },
    {
      exp: 9,
      name: '陽子・中性子質量（QCD スケール）',
      badge: '1 GeV (10⁹ eV)',
      desc: '強い力が強結合になりクォークが閉じ込められる領域。「ヤン–ミルズ質量ギャップ問題」の主戦場です。'
    },
    {
      exp: 11,
      name: '電弱対称性の破れ・ヒッグス粒子',
      badge: '125 GeV (~10¹¹ eV)',
      desc: '素粒子に質量を与えるヒッグス粒子のスケール。量子補正に引っ張られずになぜこの軽さに留まれるのかが「階層性問題」の核心です。'
    },
    {
      exp: 13,
      name: '人類最大の加速器 LHC の到達限界',
      badge: '13.6 TeV (~10¹³ eV)',
      desc: '欧州 CERN の全長27kmリングが生み出す人類史上最高の衝突エネルギー。それでも超対称性粒子もダークマターもまだ見つかっていません。'
    },
    {
      exp: 20,
      name: '超高エネルギー宇宙線（自然界の極限）',
      badge: '10²⁰ eV (10¹¹ GeV)',
      desc: '遠方の活動銀河核などが放つ自然界最強の粒子。LHCの数千万倍ですが、極めて稀にしか地球に飛来せず制御実験はできません。'
    },
    {
      exp: 25,
      name: '大統一理論（GUT）スケール',
      badge: '10¹⁶ GeV (10²⁵ eV)',
      desc: '電磁気力・弱い力・強い力の強さが一点で交わると予測される超高エネルギー領域。陽子崩壊やレプトジェネシスの舞台候補です。'
    },
    {
      exp: 28,
      name: 'プランクスケール（量子重力の本丸）',
      badge: '1.2×10¹⁹ GeV (10²⁸ eV)',
      desc: '時空そのものが量子的に泡立ち、一般相対論と量子力学が正面衝突する究極の境界。現在の加速器で到達するには銀河系サイズの加速器が必要と言われます。'
    }
  ];

  function updateEnergyScale(expVal) {
    var exp = Number(expVal);
    var closest = SCALE_LANDMARKS[0];
    var bestDist = Infinity;
    SCALE_LANDMARKS.forEach(function (item) {
      var d = Math.abs(item.exp - exp);
      if (d < bestDist) {
        bestDist = d;
        closest = item;
      }
    });

    var nameEl = document.getElementById('scale-landmark-name');
    var badgeEl = document.getElementById('scale-energy-badge');
    var descEl = document.getElementById('scale-readout-desc');
    var gapEl = document.getElementById('scale-gap-meter');

    var signStr = exp < 0 ? '⁻' + Math.abs(exp) : String(exp);
    if (nameEl) nameEl.textContent = closest.name;
    if (badgeEl) badgeEl.textContent = '選択値: 10^' + exp + ' eV（目安: ' + closest.badge + '）';
    if (descEl) descEl.textContent = closest.desc;

    if (gapEl) {
      var diffFromLhc = exp - 13;
      if (diffFromLhc <= 0) {
        gapEl.innerHTML =
          '現在の人類技術（LHC: 10<sup>13</sup> eV）で <strong>直接実験・検証が可能</strong> な領域です（LHCまで余裕 ' +
          Math.abs(diffFromLhc) +
          ' 桁）。';
      } else {
        gapEl.innerHTML =
          '人類最大の加速器 LHC より <strong>10<sup>' +
          diffFromLhc +
          '</sup> 倍</strong> 高い未知領域です。直接実験ができないことが、量子重力・階層性問題・バリオン非対称性を未解決にとどめる最大の「観測の壁」となっています。';
      }
    }
    void signStr;
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function initTheme() {
    var btn = document.getElementById('theme-toggle-btn');
    var label = document.getElementById('theme-toggle-label');

    function syncLabel() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (label) label.textContent = isDark ? '書斎' : '黒板';
      if (btn) {
        btn.setAttribute(
          'aria-label',
          isDark ? 'ライトテーマ（書斎）へ切り替え' : 'ダークテーマ（黒板）へ切り替え'
        );
      }
    }

    syncLabel();

    if (btn) {
      btn.addEventListener('click', function () {
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        var next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem(STORAGE_THEME, next);
        } catch (e) {}
        syncLabel();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Field tabs
    var fieldTabs = document.getElementById('field-tabs');
    if (fieldTabs) {
      fieldTabs.addEventListener('click', function (e) {
        var btn = e.target.closest('.tab-btn');
        if (!btn) return;
        state.field = btn.getAttribute('data-field') || 'all';
        syncFilterButtons();
        renderCatalog();
      });
    }

    // Wall filter chips
    var wallRow = document.getElementById('wall-filter-row');
    if (wallRow) {
      wallRow.addEventListener('click', function (e) {
        var btn = e.target.closest('.wall-chip');
        if (!btn) return;
        state.wall = btn.getAttribute('data-wall') || 'all';
        syncFilterButtons();
        renderCatalog();
      });
    }

    // Wall map jump buttons
    var wallsGrid = document.getElementById('walls-grid');
    if (wallsGrid) {
      wallsGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-jump-wall]');
        if (!btn) return;
        state.field = 'all';
        state.wall = btn.getAttribute('data-jump-wall') || 'all';
        syncFilterButtons();
        renderCatalog();
        var catalogEl = document.getElementById('catalog');
        if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Search input
    var searchInput = document.getElementById('problem-search-input');
    var clearBtn = document.getElementById('search-clear-btn');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.hidden = !state.query;
        renderCatalog();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.hidden = true;
        renderCatalog();
      });
    }

    // Sort select
    var sortSelect = document.getElementById('problem-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    // Reset all filters
    var resetBtn = document.getElementById('reset-all-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAllFilters);
    }

    // Random problem button
    var randomBtn = document.getElementById('random-problem-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', function () {
        var pool = ALL_PROBLEMS.filter(function (p) {
          return !state.readIds.has(p.id);
        });
        if (pool.length === 0) pool = ALL_PROBLEMS;
        var chosen = pool[Math.floor(Math.random() * pool.length)];
        if (chosen) openProblemModal(chosen.id);
      });
    }

    // Catalog grid click & keyboard
    var grid = document.getElementById('problems-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var bookmarkBtn = e.target.closest('[data-bookmark-id]');
        if (bookmarkBtn) {
          e.stopPropagation();
          toggleBookmark(bookmarkBtn.getAttribute('data-bookmark-id'));
          return;
        }
        var card = e.target.closest('.problem-card');
        if (card) {
          openProblemModal(card.getAttribute('data-problem-id'));
        }
      });

      grid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (e.target.closest('button')) return;
        var card = e.target.closest('.problem-card');
        if (card) {
          e.preventDefault();
          openProblemModal(card.getAttribute('data-problem-id'));
        }
      });
    }

    // Modal controls
    var closeBtn = document.getElementById('reader-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeProblemModal);

    if (modalEl) {
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closeProblemModal();
      });
    }

    if (readerBookmarkBtn) {
      readerBookmarkBtn.addEventListener('click', function () {
        toggleBookmark(state.activeProblemId);
      });
    }

    if (readerShareBtn) {
      readerShareBtn.addEventListener('click', function () {
        var url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            var orig = readerShareBtn.textContent;
            readerShareBtn.textContent = 'コピー済み ✓';
            setTimeout(function () {
              readerShareBtn.textContent = orig;
            }, 1600);
          });
        }
      });
    }

    if (readerBodyEl) {
      readerBodyEl.addEventListener('click', function (e) {
        var relBtn = e.target.closest('[data-open-related]');
        if (relBtn) {
          openProblemModal(relBtn.getAttribute('data-open-related'));
        }
      });
    }

    if (readerNavEl) {
      readerNavEl.addEventListener('click', function (e) {
        var navBtn = e.target.closest('[data-nav-id]');
        if (navBtn) {
          openProblemModal(navBtn.getAttribute('data-nav-id'));
        }
      });
    }

    // Keyboard shortcuts for modal
    document.addEventListener('keydown', function (e) {
      if (!state.activeProblemId) return;
      if (e.key === 'Escape') {
        closeProblemModal();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var active = getProblemById(state.activeProblemId);
        if (!active) return;
        var idx = ALL_PROBLEMS.indexOf(active);
        var nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % ALL_PROBLEMS.length
            : (idx - 1 + ALL_PROBLEMS.length) % ALL_PROBLEMS.length;
        openProblemModal(ALL_PROBLEMS[nextIdx].id);
      }
    });

    // Collatz Lab
    var collatzForm = document.getElementById('collatz-form');
    if (collatzForm) {
      collatzForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = document.getElementById('collatz-input');
        renderCollatz(inp ? inp.value : 27);
      });
    }
    document.querySelectorAll('[data-collatz-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderCollatz(btn.getAttribute('data-collatz-preset'));
      });
    });

    // Energy Scale Lab
    var scaleRange = document.getElementById('scale-range-input');
    if (scaleRange) {
      scaleRange.addEventListener('input', function () {
        updateEnergyScale(scaleRange.value);
      });
    }
    document.querySelectorAll('[data-scale-exp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var exp = btn.getAttribute('data-scale-exp');
        if (scaleRange) scaleRange.value = exp;
        updateEnergyScale(exp);
      });
    });

    // Re-render math when deferred KaTeX finishes loading
    window.addEventListener('katex-ready', function () {
      renderLatexInto(document.getElementById('problems-grid'));
      if (state.activeProblemId) {
        renderLatexInto(readerBodyEl);
      }
    });
  }

  function handleInitialHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#problem=') === 0) {
      var id = decodeURIComponent(hash.slice('#problem='.length));
      if (getProblemById(id)) {
        openProblemModal(id, { skipHash: true });
      }
    }
  }

  function init() {
    initTheme();
    updateCountsUI();
    renderWallsMap();
    renderCatalog();
    renderCollatz(27);
    updateEnergyScale(13);
    bindEvents();
    handleInitialHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
