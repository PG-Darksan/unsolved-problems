/* ==========================================================================
   未解決の境界 — 全32本 解説動画レジストリ ＆ 共通プレーヤービルダー
   （総合 1本 + 数学 12本 + 物理学 12本 + 5つの壁 5本 + 体験ラボ 2本 = 32本）
   ========================================================================== */

window.UNSOLVED_VIDEOS = (function () {
  'use strict';

  var ALL_PROBLEMS = [].concat(window.MATH_PROBLEMS || [], window.PHYSICS_PROBLEMS || []);
  var WALLS = window.UNSOLVED_WALLS || {};

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildCatalog() {
    var list = [];

    // 1. Flagship Site Overview
    list.push({
      id: 'overview-frontier',
      category: 'overview',
      categoryLabel: '総合ダイジェスト',
      code: 'VOL. I',
      title: '未解決の境界 — 24大難問と5つの壁 ダイジェスト',
      subtitle: '数学12問・物理学12問と共通する5つの壁を一望する紹介動画',
      duration: '0:22',
      src: './assets/videos/overview-frontier.mp4',
      poster: './assets/videos/posters/overview-frontier.webp',
      accent: 'brass'
    });

    // 2. All 24 Problems (Math 12 + Physics 12)
    ALL_PROBLEMS.forEach(function (p) {
      var slug = p.code.toLowerCase().replace('-', '') + '-' + p.id;
      list.push({
        id: slug,
        category: p.field, // 'math' | 'physics'
        categoryLabel: p.fieldLabel,
        code: p.code,
        title: p.title,
        subtitle: p.tagline,
        duration: '0:20',
        src: './assets/videos/' + slug + '.mp4',
        poster: './assets/videos/posters/' + slug + '.webp',
        problemId: p.id,
        accent: p.field
      });
    });

    // 3. All 5 Walls
    var wallOrder = ['machinery', 'clash', 'nonlinear', 'barrier', 'infinite'];
    var numerals = ['I', 'II', 'III', 'IV', 'V'];
    wallOrder.forEach(function (key, idx) {
      var w = WALLS[key];
      if (!w) return;
      list.push({
        id: 'wall-' + key,
        category: 'wall',
        categoryLabel: '5つの壁',
        code: 'WALL ' + numerals[idx],
        title: '壁 ' + numerals[idx] + '：' + w.label,
        subtitle: w.signature + ' — ' + w.description,
        duration: '0:18',
        src: './assets/videos/wall-' + key + '.mp4',
        poster: './assets/videos/posters/wall-' + key + '.webp',
        wallKey: key,
        accent: 'brass'
      });
    });

    // 4. Both Interactive Lab Companions
    list.push({
      id: 'lab-collatz',
      category: 'lab',
      categoryLabel: '体験ラボ',
      code: 'LAB 01',
      title: 'コラッツ予想 軌道カオス比較',
      subtitle: '初期値 27 / 97 / 871 / 6,171 の対数軌道を同時比較する解説動画',
      duration: '0:18',
      src: './assets/videos/lab-collatz.mp4',
      poster: './assets/videos/posters/lab-collatz.webp',
      problemId: 'collatz-conjecture',
      accent: 'math'
    });

    list.push({
      id: 'lab-energy-scale',
      category: 'lab',
      categoryLabel: '体験ラボ',
      code: 'LAB 02',
      title: '物理エネルギースケール 31桁の断絶',
      subtitle: 'CMB (10⁻³ eV) から LHC・プランクスケール (10²⁸ eV) までの距離を俯瞰',
      duration: '0:18',
      src: './assets/videos/lab-energy-scale.mp4',
      poster: './assets/videos/posters/lab-energy-scale.webp',
      problemId: 'quantum-gravity',
      accent: 'physics'
    });

    return list;
  }

  var CATALOG = buildCatalog();
  var BY_ID = {};
  var BY_PROBLEM = {};
  var BY_WALL = {};

  CATALOG.forEach(function (v) {
    BY_ID[v.id] = v;
    if (v.problemId && (v.category === 'math' || v.category === 'physics')) {
      BY_PROBLEM[v.problemId] = v;
    }
    if (v.wallKey) {
      BY_WALL[v.wallKey] = v;
    }
  });

  function renderEndAdOverlayHtml() {
    return (
      '<div class="video-end-overlay" hidden>' +
      '<div class="video-end-card">' +
      '<div class="video-end-brand">' +
      '<img class="video-end-icon" src="./assets/hisator-logo.webp" width="52" height="52" alt="HisatorNotebook アプリアイコン" decoding="async" />' +
      '<div class="video-end-copy">' +
      '<span class="video-end-pill">PR · 広告</span>' +
      '<strong class="video-end-title">HisatorNotebook</strong>' +
      '<span class="video-end-desc">マインドマップ・ノート・PDF・AI を 1 つのアプリに</span>' +
      '</div>' +
      '</div>' +
      '<div class="video-end-actions">' +
      '<a class="video-end-cta" href="https://hisator-notebook.com/" target="_blank" rel="sponsored noopener noreferrer">公式サイトを見る ↗</a>' +
      '<button type="button" class="video-end-replay" data-video-replay>↺ もう一度再生</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function wireVideoContainer(container, options) {
    if (!container) return;
    var videoEl = container.querySelector('video');
    var overlayEl = container.querySelector('.video-end-overlay');
    var replayBtn = container.querySelector('[data-video-replay]');
    if (!videoEl) return;

    if (overlayEl) {
      videoEl.addEventListener('ended', function () {
        if (options && typeof options.onEnded === 'function') {
          var handled = options.onEnded();
          if (handled) return;
        }
        overlayEl.hidden = false;
      });
      videoEl.addEventListener('play', function () {
        overlayEl.hidden = true;
      });
      videoEl.addEventListener('seeking', function () {
        if (videoEl.currentTime < (videoEl.duration || 0) - 0.5) {
          overlayEl.hidden = true;
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        if (overlayEl) overlayEl.hidden = true;
        videoEl.currentTime = 0;
        videoEl.play().catch(function () {});
      });
    }
  }

  return {
    getAll: function () {
      return CATALOG;
    },
    getById: function (id) {
      return BY_ID[id] || null;
    },
    getByProblemId: function (problemId) {
      return BY_PROBLEM[problemId] || null;
    },
    getByWallKey: function (wallKey) {
      return BY_WALL[wallKey] || null;
    },
    renderEndAdOverlayHtml: renderEndAdOverlayHtml,
    wireVideoContainer: wireVideoContainer,
    escapeHtml: escapeHtml
  };
})();
