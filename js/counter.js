/* ==========================================================================
   未解決の境界 — 来客数カウンターモジュール
   --------------------------------------------------------------------------
   無料・CORS対応の公開カウント API（Abacus / Valkey バックエンド）を使い、
   GitHub Pages 上の完全静的サイトで全訪問者の累計来客数＆本日の来客数を
   リアルタイム集計します。

   - 同一ブラウザセッション内のリロード重複は sessionStorage で抑制（初回のみ /hit、
     同セッション再読込は /get で最新値取得）
   - 通信失敗・オフライン時は localStorage のキャッシュ／ローカル訪問記録へ安全にフォールバック
   - 将来的に独自 Cloudflare Worker 等へ差し替える場合は下の CONFIG のみ変更可能
   ========================================================================== */

window.VISITOR_COUNTER_CONFIG = {
  provider: 'abacus',
  baseUrl: 'https://abacus.jasoncameron.dev',
  namespace: 'pg-darksan.github.io',
  totalKey: 'unsolved-problems-total',
  dailyKeyPrefix: 'unsolved-problems-day-',
  timeoutMs: 6500
};

(function () {
  'use strict';

  var CFG = window.VISITOR_COUNTER_CONFIG;
  var SESSION_FLAG = 'unsolved_frontier_visit_counted_v1';
  var LOCAL_VISITS_KEY = 'unsolved_frontier_local_visits_v1';
  var CACHE_KEY = 'unsolved_frontier_counter_cache_v1';

  function getJstDateKey() {
    // UTC+9 (JST) 基準の YYYY-MM-DD を生成
    var now = new Date();
    var jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
    var y = jst.getUTCFullYear();
    var m = String(jst.getUTCMonth() + 1).padStart(2, '0');
    var d = String(jst.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function safeGetStorage(store, key) {
    try {
      return store.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStorage(store, key, val) {
    try {
      store.setItem(key, val);
    } catch (e) {
      // プライベートブラウジング等で無効な場合は静かに無視
    }
  }

  function fetchWithTimeout(url, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (controller) controller.abort();
        reject(new Error('timeout'));
      }, timeoutMs);

      fetch(url, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      })
        .then(function (res) {
          clearTimeout(timer);
          if (!res.ok) {
            var err = new Error('HTTP ' + res.status);
            err.status = res.status;
            throw err;
          }
          return res.json();
        })
        .then(resolve)
        .catch(function (err) {
          clearTimeout(timer);
          reject(err);
        });
    });
  }

  function hitOrGet(key, shouldIncrement) {
    var action = shouldIncrement ? 'hit' : 'get';
    var url =
      CFG.baseUrl +
      '/' +
      action +
      '/' +
      encodeURIComponent(CFG.namespace) +
      '/' +
      encodeURIComponent(key);

    return fetchWithTimeout(url, CFG.timeoutMs)
      .then(function (data) {
        if (data && typeof data.value === 'number') {
          return data.value;
        }
        throw new Error('invalid payload');
      })
      .catch(function (err) {
        // /get が未作成(404)の場合は /hit で初期化しつつ取得
        if (!shouldIncrement && err && err.status === 404) {
          var hitUrl =
            CFG.baseUrl +
            '/hit/' +
            encodeURIComponent(CFG.namespace) +
            '/' +
            encodeURIComponent(key);
          return fetchWithTimeout(hitUrl, CFG.timeoutMs).then(function (data) {
            if (data && typeof data.value === 'number') return data.value;
            throw new Error('invalid fallback payload');
          });
        }
        throw err;
      });
  }

  function animateNumber(el, targetValue, durationMs) {
    if (!el || typeof targetValue !== 'number' || !isFinite(targetValue)) return;
    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || targetValue <= 1) {
      el.textContent = targetValue.toLocaleString('ja-JP');
      return;
    }

    var startVal = Math.max(0, Math.floor(targetValue * 0.72));
    var startTime = null;
    var duration = durationMs || 620;

    function tick(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min(1, (ts - startTime) / duration);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(startVal + (targetValue - startVal) * eased);
      el.textContent = current.toLocaleString('ja-JP');
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = targetValue.toLocaleString('ja-JP');
      }
    }
    requestAnimationFrame(tick);
  }

  function updateDom(values, mode) {
    var totalEls = document.querySelectorAll('[data-visitor-total]');
    var todayEls = document.querySelectorAll('[data-visitor-today]');
    var selfEls = document.querySelectorAll('[data-visitor-self]');
    var statusEls = document.querySelectorAll('[data-visitor-status]');

    totalEls.forEach(function (el) {
      animateNumber(el, values.total, 650);
    });
    todayEls.forEach(function (el) {
      animateNumber(el, values.today, 550);
    });
    selfEls.forEach(function (el) {
      el.textContent = values.self.toLocaleString('ja-JP');
    });

    statusEls.forEach(function (el) {
      if (mode === 'live') {
        el.textContent = 'リアルタイム集計中';
        el.dataset.state = 'live';
        el.title = '全訪問者の累計・本日の来客数をリアルタイム集計しています（同一セッション内の再読み込み重複は除外）';
      } else {
        el.textContent = 'ローカル記録モード';
        el.dataset.state = 'fallback';
        el.title = 'カウンターAPIに接続できない環境のため、このブラウザ内の記録を表示しています';
      }
    });
  }

  function initVisitorCounter() {
    var dateKey = getJstDateKey();
    var sessionKey = SESSION_FLAG + ':' + dateKey;
    var alreadyCountedSession = !!safeGetStorage(window.sessionStorage, sessionKey);

    // このブラウザ自身の来訪回数
    var prevLocal = parseInt(safeGetStorage(window.localStorage, LOCAL_VISITS_KEY) || '0', 10);
    if (!isFinite(prevLocal) || prevLocal < 0) prevLocal = 0;
    var localVisits = alreadyCountedSession ? Math.max(1, prevLocal) : prevLocal + 1;
    safeSetStorage(window.localStorage, LOCAL_VISITS_KEY, String(localVisits));

    // 先にキャッシュがあれば即座にプレースホルダへ表示してガタつきを防止
    var cached = null;
    try {
      var raw = safeGetStorage(window.localStorage, CACHE_KEY);
      if (raw) cached = JSON.parse(raw);
    } catch (e) {
      cached = null;
    }

    var selfEls = document.querySelectorAll('[data-visitor-self]');
    selfEls.forEach(function (el) {
      el.textContent = localVisits.toLocaleString('ja-JP');
    });

    // ローカルファイル（file://）や localhost では本番カウンタを汚さないため /get のみ実行する配慮
    var isLocalPreview =
      window.location.protocol === 'file:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    var shouldIncrement = !alreadyCountedSession && !isLocalPreview;

    var dailyKey = CFG.dailyKeyPrefix + dateKey;

    Promise.all([
      hitOrGet(CFG.totalKey, shouldIncrement),
      hitOrGet(dailyKey, shouldIncrement)
    ])
      .then(function (results) {
        var total = Math.max(1, results[0]);
        var today = Math.max(1, results[1]);

        if (!alreadyCountedSession) {
          safeSetStorage(window.sessionStorage, sessionKey, '1');
        }
        safeSetStorage(
          window.localStorage,
          CACHE_KEY,
          JSON.stringify({ total: total, today: today, dateKey: dateKey, ts: Date.now() })
        );

        updateDom({ total: total, today: today, self: localVisits }, 'live');
      })
      .catch(function () {
        // オフライン・API障害時の安全なフォールバック
        var fallbackTotal =
          cached && typeof cached.total === 'number'
            ? Math.max(cached.total, localVisits)
            : localVisits;
        var fallbackToday =
          cached && cached.dateKey === dateKey && typeof cached.today === 'number'
            ? Math.max(cached.today, 1)
            : 1;

        if (!alreadyCountedSession) {
          safeSetStorage(window.sessionStorage, sessionKey, '1');
        }
        updateDom({ total: fallbackTotal, today: fallbackToday, self: localVisits }, 'fallback');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitorCounter);
  } else {
    initVisitorCounter();
  }
})();
