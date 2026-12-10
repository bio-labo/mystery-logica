// =========================================================
// MYSTERY LOGICA - Core Game Engine
// =========================================================

(() => {
  'use strict';

  const TRANSLATION_PENALTY_SEC = 15;
  const ACCUSE_PENALTY_SEC = 30;
  const MAX_HINTS = 3;
  const STORAGE_KEY = 'mystery_logica_records_v1';
  const NAME_STORAGE_KEY = 'mystery_logica_player_name_v1';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBU1lSXWiu6x5qd5aNXDLBbzCholMV38Bk',
    authDomain: 'mystery-logica.firebaseapp.com',
    projectId: 'mystery-logica',
    storageBucket: 'mystery-logica.firebasestorage.app',
    messagingSenderId: '758378145127',
    appId: '1:758378145127:web:9f48fcee157c7415c57bc2'
  };

  // ゲーム状態
  const state = {
    gameMode: 'ai', // 'ai' | 'online'
    selectedFilter: 'all',
    searchQuery: '',
    unsolvedOnly: false,
    selectedCaseId: null,
    currentCase: null,
    activeRoomId: null,
    rooms: {},
    collectedEvidences: [], // evidenceId[]
    triggeredEvents: new Set(), // evidenceTrigger重複防止
    hintsUsed: 0,
    unlockedHints: [],
    runId: 0, // 再プレイ/終了後に古い会話ループが動かないようにする世代番号
    startMs: 0,
    currentChapter: 1,
    elapsedSec: 0,
    penaltySec: 0,
    transCount: 0,
    pipExpanded: false,
    timerId: null,
    finished: false,
    ai: {
      chapter: 1,
      transUsed: 0,
      status: 'Preparing...',
      finished: false,
      finishTotalSec: null
    },
    online: {
      app: null,
      auth: null,
      db: null,
      uid: null,
      roomCode: null,
      role: null, // 'host' | 'guest'
      caseId: null,
      playerName: 'Detective',
      startedMatch: false,
      unsubscribe: null,
      opponent: {
        name: 'Rival',
        chapter: 1,
        transUsed: 0,
        penaltySec: 0,
        status: 'Waiting...',
        finished: false,
        totalSec: null
      }
    }
  };

  // DOMショートカット
  const $ = (id) => document.getElementById(id);

  // =========================================================
  // 初期化 & タイトル画面
  // =========================================================
  // 事件データの自己検査：壊れたデータは除外し、参照切れはコンソールに警告
  function validateCases() {
    const list = Array.isArray(window.MYSTERY_CASES) ? window.MYSTERY_CASES : [];
    const seen = new Set();
    const valid = [];

    list.forEach((c) => {
      if (!c || typeof c !== 'object') return;
      const id = String(c.id || '');
      const tag = id || '(no id)';
      const fatal = [];
      const warn = [];

      if (!id) fatal.push('missing id');
      else if (seen.has(id)) fatal.push('duplicate id');
      if (!Array.isArray(c.rooms) || c.rooms.length === 0) fatal.push('rooms');
      if (!c.nodes || typeof c.nodes !== 'object') fatal.push('nodes');
      if (!c.evidences || typeof c.evidences !== 'object') fatal.push('evidences');
      if (!Array.isArray(c.suspects) || c.suspects.length === 0) fatal.push('suspects');
      if (!c.solution || !c.solution.culpritId || !c.solution.evidenceId) fatal.push('solution');
      if (!c.aiProfile || !Array.isArray(c.aiProfile.timeline)
        || typeof c.aiProfile.targetSeconds !== 'number') fatal.push('aiProfile');
      if (typeof c.totalChapters !== 'number') fatal.push('totalChapters');

      if (fatal.length === 0) {
        const granted = new Set();
        Object.keys(c.nodes).forEach((nid) => {
          const n = c.nodes[nid];
          if (n.giveEvidence) granted.add(n.giveEvidence);
          if (n.giveEvidence && !c.evidences[n.giveEvidence]) warn.push(`${nid}: unknown evidence ${n.giveEvidence}`);
          (n.choices || []).forEach((ch) => {
            if (!c.nodes[ch.nextNodeId]) warn.push(`${nid}: unknown nextNodeId ${ch.nextNodeId}`);
            const reqs = ch.requiresEvidence
              ? (Array.isArray(ch.requiresEvidence) ? ch.requiresEvidence : [ch.requiresEvidence]) : [];
            reqs.forEach((r) => {
              if (!c.evidences[r]) warn.push(`${nid}: unknown requiresEvidence ${r}`);
            });
          });
          if (n.unlockRoom) {
            (Array.isArray(n.unlockRoom) ? n.unlockRoom : [n.unlockRoom]).forEach((r) => {
              if (!c.rooms.some((rm) => rm.id === r)) warn.push(`${nid}: unknown unlockRoom ${r}`);
            });
          }
        });
        c.rooms.forEach((r) => {
          if (!c.nodes[r.startNodeId]) warn.push(`room ${r.id}: unknown startNodeId ${r.startNodeId}`);
        });
        Object.keys(c.evidenceTriggers || {}).forEach((evId) => {
          (c.evidenceTriggers[evId] || []).forEach((t) => {
            if (!c.nodes[t.nodeId] || !c.rooms.some((rm) => rm.id === t.roomId)) {
              warn.push(`trigger ${evId}: unknown target ${t.roomId}/${t.nodeId}`);
            }
          });
        });
        if (!c.suspects.some((s) => s.id === c.solution.culpritId)) warn.push('culprit not in suspects');
        if (!c.evidences[c.solution.evidenceId]) warn.push('solution evidence not defined');
        if (!granted.has(c.solution.evidenceId)) warn.push('solution evidence never granted');
        if (!c.rooms[0].unlocked) warn.push('first room must be unlocked');
      }

      if (fatal.length > 0) {
        console.warn(`[MysteryLogica] case ${tag} excluded:`, fatal.join(', '));
        return;
      }
      if (warn.length > 0) {
        console.warn(`[MysteryLogica] case ${tag} warnings:`, warn);
      }
      seen.add(id);
      valid.push(c);
    });

    window.MYSTERY_CASES = valid;
  }

  function init() {
    validateCases();
    bindEvents();
    renderCaseList();
  }

  // localStorage は改ざんされ得るため、形式を厳密に検証して読み込む（プロトタイプ汚染対策に null プロトタイプを使用）
  function loadRecords() {
    const safe = Object.create(null);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return safe;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return safe;
      Object.keys(parsed).forEach((key) => {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
        const rec = parsed[key];
        if (!rec || typeof rec !== 'object') return;
        const best = Number(rec.bestSec);
        const trans = Number(rec.minTrans);
        if (!Number.isFinite(best) || best < 0 || best > 359999) return;
        safe[key] = {
          solved: rec.solved === true,
          bestSec: Math.floor(best),
          minTrans: Number.isFinite(trans) && trans >= 0 ? Math.floor(trans) : 0
        };
      });
    } catch {
      return safe;
    }
    return safe;
  }

  function saveRecord(caseId, totalSec, transCount) {
    if (typeof caseId !== 'string' || !caseId
      || caseId === '__proto__' || caseId === 'constructor' || caseId === 'prototype') return;
    const safeSec = Math.max(0, Math.min(359999, Math.floor(Number(totalSec) || 0)));
    const safeTrans = Math.max(0, Math.floor(Number(transCount) || 0));
    try {
      const records = loadRecords();
      const prev = records[caseId];
      if (!prev || safeSec < prev.bestSec) {
        records[caseId] = {
          solved: true,
          bestSec: safeSec,
          minTrans: prev ? Math.min(prev.minTrans, safeTrans) : safeTrans
        };
      } else {
        records[caseId] = {
          ...prev,
          solved: true,
          minTrans: Math.min(prev.minTrans, safeTrans)
        };
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // localStorage無効時は無視
    }
  }

  // =========================================================
  // 引き継ぎコード（エクスポート / インポート・改ざん検知付き）
  // =========================================================
  function computeTransferChecksum(str) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(36).toUpperCase().padStart(6, '0');
  }

  function encodeBase64Url(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function decodeBase64Url(b64u) {
    const padLen = (4 - (b64u.length % 4)) % 4;
    const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function buildTransferCode() {
    const records = loadRecords();
    const compact = Object.create(null);
    Object.keys(records).forEach((k) => {
      const rec = records[k];
      if (rec && rec.solved) {
        compact[k] = [rec.bestSec, rec.minTrans];
      }
    });
    const json = JSON.stringify({ v: 1, r: compact });
    const payload = encodeBase64Url(json);
    const sig = computeTransferChecksum(payload);
    return `ML1-${payload}.${sig}`;
  }

  function parseTransferCode(rawCode) {
    const trimmed = String(rawCode || '').trim().replace(/\s+/g, '');
    if (!trimmed.startsWith('ML1-')) {
      return { ok: false, error: '引き継ぎコードは「ML1-」で始まる必要があります。' };
    }
    const body = trimmed.slice(4);
    const dotIdx = body.lastIndexOf('.');
    if (dotIdx <= 0 || dotIdx === body.length - 1) {
      return { ok: false, error: '引き継ぎコードの形式が正しくありません。' };
    }
    const payload = body.slice(0, dotIdx);
    const sig = body.slice(dotIdx + 1).toUpperCase();
    if (computeTransferChecksum(payload) !== sig) {
      return { ok: false, error: '引き継ぎコードが途中で切れているか、正しくありません（チェックサム不一致）。' };
    }
    try {
      const json = decodeBase64Url(payload);
      const parsed = JSON.parse(json);
      if (!parsed || parsed.v !== 1 || !parsed.r || typeof parsed.r !== 'object' || Array.isArray(parsed.r)) {
        return { ok: false, error: '引き継ぎデータの内容が不正です。' };
      }
      const imported = Object.create(null);
      let count = 0;
      Object.keys(parsed.r).forEach((caseId) => {
        if (!/^[a-zA-Z0-9_-]{1,40}$/.test(caseId)) return;
        if (caseId === '__proto__' || caseId === 'constructor' || caseId === 'prototype') return;
        const val = parsed.r[caseId];
        if (!Array.isArray(val) || val.length < 2) return;
        const bestSec = Number(val[0]);
        const minTrans = Number(val[1]);
        if (!Number.isFinite(bestSec) || bestSec < 0 || bestSec > 359999) return;
        if (!Number.isFinite(minTrans) || minTrans < 0 || minTrans > 9999) return;
        imported[caseId] = {
          solved: true,
          bestSec: Math.floor(bestSec),
          minTrans: Math.floor(minTrans)
        };
        count += 1;
      });
      return { ok: true, records: imported, count };
    } catch {
      return { ok: false, error: '引き継ぎコードの復号に失敗しました。' };
    }
  }

  function openTransferModal() {
    const records = loadRecords();
    const solvedCount = Object.keys(records).filter((k) => records[k] && records[k].solved).length;
    const totalCases = (window.MYSTERY_CASES || []).length;

    $('transfer-summary').textContent =
      `現在のクリア記録：${solvedCount} / ${totalCases} 事件\n別の端末やブラウザへ記録を移す場合は、下のコードをコピーして読み込み欄に貼り付けてください（既存記録より良いタイムが自動で保持されます）。`;
    $('transfer-export-text').value = buildTransferCode();
    $('transfer-import-text').value = '';
    const fb = $('transfer-feedback');
    fb.hidden = true;
    fb.className = 'accuse-error';
    fb.textContent = '';
    $('modal-transfer').hidden = false;
  }

  function copyTransferCode() {
    const textarea = $('transfer-export-text');
    const code = textarea.value;
    if (!code) return;

    const onCopied = () => showToast('📋 引き継ぎコードをコピーしました！', 'info');
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(code).then(onCopied).catch(() => {
        textarea.focus();
        textarea.select();
        try {
          document.execCommand('copy');
          onCopied();
        } catch {
          showToast('テキストを選択してコピーしてください', 'info');
        }
      });
    } else {
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        onCopied();
      } catch {
        showToast('テキストを選択してコピーしてください', 'info');
      }
    }
  }

  function importTransferCode() {
    const raw = $('transfer-import-text').value;
    const fb = $('transfer-feedback');
    const res = parseTransferCode(raw);

    if (!res.ok) {
      fb.className = 'accuse-error';
      fb.textContent = `❌ ${res.error}`;
      fb.hidden = false;
      return;
    }

    const current = loadRecords();
    Object.keys(res.records).forEach((caseId) => {
      const imp = res.records[caseId];
      const prev = current[caseId];
      if (!prev) {
        current[caseId] = imp;
      } else {
        current[caseId] = {
          solved: true,
          bestSec: Math.min(prev.bestSec, imp.bestSec),
          minTrans: Math.min(prev.minTrans, imp.minTrans)
        };
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    } catch {
      fb.className = 'accuse-error';
      fb.textContent = '❌ ブラウザの保存領域（localStorage）が無効なため保存できませんでした。';
      fb.hidden = false;
      return;
    }

    renderCaseList();
    const solvedCount = Object.keys(current).filter((k) => current[k] && current[k].solved).length;
    const totalCases = (window.MYSTERY_CASES || []).length;
    $('transfer-summary').textContent =
      `現在のクリア記録：${solvedCount} / ${totalCases} 事件\n別の端末やブラウザへ記録を移す場合は、下のコードをコピーして読み込み欄に貼り付けてください（既存記録より良いタイムが自動で保持されます）。`;
    $('transfer-export-text').value = buildTransferCode();
    fb.className = 'transfer-success';
    fb.textContent = `✅ 引き継ぎ完了！${res.count}件のクリア記録を読み込み・統合しました。`;
    fb.hidden = false;
    showToast(`🔑 ${res.count}件のクリア記録を復元しました！`, 'info');
  }

  function renderCaseList() {
    const allCases = window.MYSTERY_CASES || [];
    const records = loadRecords();
    const q = state.searchQuery.trim().toLowerCase();

    const cases = allCases.filter((c) => {
      if (state.selectedFilter !== 'all' && c.levelTag !== state.selectedFilter) return false;
      if (state.unsolvedOnly && records[c.id] && records[c.id].solved) return false;
      if (q) {
        const hay = `${c.code} ${c.title} ${c.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const listEl = $('case-list');
    const countBadge = $('case-count-badge');
    const startBtn = $('btn-start-game');
    listEl.textContent = '';

    countBadge.textContent = `${cases.length} / ${allCases.length} CASES`;

    if (cases.length === 0) {
      state.selectedCaseId = null;
      if (startBtn && state.gameMode === 'ai') startBtn.disabled = true;
      const empty = document.createElement('p');
      empty.className = 'choices-empty';
      empty.textContent = '条件に一致する事件が見つかりませんでした。検索条件やフィルターを変更してください。';
      listEl.appendChild(empty);
      return;
    }

    if (startBtn) startBtn.disabled = false;

    if (!state.selectedCaseId || !cases.some((c) => c.id === state.selectedCaseId)) {
      state.selectedCaseId = cases[0].id;
    }

    cases.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `case-card ${c.id === state.selectedCaseId ? 'selected' : ''}`;

      const top = document.createElement('div');
      top.className = 'case-card-top';

      const codeSpan = document.createElement('span');
      codeSpan.className = 'case-id-tag';
      codeSpan.textContent = c.code;

      const rightTags = document.createElement('div');
      rightTags.className = 'case-card-tags';

      const rec = records[c.id];
      if (rec && rec.solved) {
        const solvedSpan = document.createElement('span');
        solvedSpan.className = 'case-solved-badge';
        solvedSpan.textContent = `✅ SOLVED (${formatTime(rec.bestSec)})`;
        rightTags.appendChild(solvedSpan);
      }

      const diffSpan = document.createElement('span');
      diffSpan.className = 'case-diff-tag';
      diffSpan.textContent = c.difficulty;
      rightTags.appendChild(diffSpan);

      top.appendChild(codeSpan);
      top.appendChild(rightTags);

      const title = document.createElement('div');
      title.className = 'case-card-title';
      title.textContent = c.title;

      const summary = document.createElement('div');
      summary.className = 'case-card-summary';
      summary.textContent = c.summary;

      btn.appendChild(top);
      btn.appendChild(title);
      btn.appendChild(summary);

      btn.addEventListener('click', () => {
        state.selectedCaseId = c.id;
        renderCaseList();
      });

      listEl.appendChild(btn);
    });
  }

  function bindEvents() {
    // 難易度フィルタータブ
    document.querySelectorAll('#case-filter-tabs .filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#case-filter-tabs .filter-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        state.selectedFilter = tab.getAttribute('data-filter') || 'all';
        renderCaseList();
      });
    });

    // 検索＆未クリアのみフィルタ
    $('case-search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value || '';
      renderCaseList();
    });

    $('chk-unsolved-only').addEventListener('change', (e) => {
      state.unsolvedOnly = Boolean(e.target.checked);
      renderCaseList();
    });

    // モード選択
    $('btn-mode-ai').addEventListener('click', () => {
      state.gameMode = 'ai';
      $('btn-mode-ai').classList.add('selected');
      $('btn-mode-online').classList.remove('selected');
      $('btn-start-game').textContent = '🔍 START INVESTIGATION';
      renderCaseList();
    });

    $('btn-mode-online').addEventListener('click', () => {
      state.gameMode = 'online';
      $('btn-mode-online').classList.add('selected');
      $('btn-mode-ai').classList.remove('selected');
      $('btn-start-game').textContent = '🌐 ONLINE VS ロビーを開く';
      $('btn-start-game').disabled = false;
    });

    // Online VS モーダルボタン
    $('btn-close-online').addEventListener('click', leaveOnlineLobby);
    $('btn-online-create').addEventListener('click', createOnlineRoom);
    $('btn-online-join').addEventListener('click', joinOnlineRoom);
    $('btn-online-copy-code').addEventListener('click', copyOnlineRoomCode);
    $('btn-online-start').addEventListener('click', startOnlineMatch);
    $('btn-online-leave').addEventListener('click', leaveOnlineLobby);

    // 遊び方モーダル
    $('btn-how-to-play').addEventListener('click', () => {
      showInfoModal(
        '📖 遊び方・ルール',
        [
          '1. 【英語オンリーDM捜査】警察や容疑者たちとの会話はすべて英語で進行します。矛盾点や時刻のズレを見抜いてください。',
          '2. 【誤選択に注意】的外れな質問や証拠突きつけをすると、相手が怒って会話が増え、タイムロス（ペナルティ）になります。',
          '3. 【YouTube PiP風 翻訳小窓】右下の翻訳小窓を「大きくする」と、現在開いているトークの日本語訳が見られますが、開くたびに +15秒 のペナルティが加算されます！',
          '4. 【AIライバルと早解き勝負】画面上部のAI探偵より早く真犯人と決定的な証拠を「⚖️ 推理提出」から指名できれば勝利です（誤答時は +30秒）。'
        ]
      );
    });

    // 引き継ぎコードモーダル & アプリ再読み込み
    $('btn-transfer-code').addEventListener('click', openTransferModal);
    $('btn-transfer-copy').addEventListener('click', copyTransferCode);
    $('btn-transfer-import').addEventListener('click', importTransferCode);
    $('btn-reload-app').addEventListener('click', reloadApp);

    // ゲーム開始
    $('btn-start-game').addEventListener('click', startSelectedCase);

    // ゲーム中ボタン
    $('btn-quit-game').addEventListener('click', quitToTitle);
    $('btn-open-hint').addEventListener('click', openHintModal);
    $('btn-open-evidence').addEventListener('click', openEvidenceModal);
    $('btn-open-accuse').addEventListener('click', openAccuseModal);
    $('btn-give-up').addEventListener('click', openGiveUpConfirm);
    $('btn-submit-accuse').addEventListener('click', submitAccusation);

    // 翻訳小窓トグル
    $('btn-pip-toggle').addEventListener('click', togglePipTranslator);
    setupPipDrag();

    // リザルトボタン
    $('btn-result-retry').addEventListener('click', retryCurrentCase);
    $('btn-result-title').addEventListener('click', quitToTitle);

    // 画面リサイズ時にPiP小窓が画面外に出ないよう補正
    window.addEventListener('resize', clampPipPosition);

    // モーダル閉じる
    document.querySelectorAll('.btn-close-modal').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-close');
        if (targetId) $(targetId).hidden = true;
      });
    });

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.hidden = true;
        }
      });
    });

    // Escキーでモーダルを閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeAllModals();
    });
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.hidden = true;
    });
  }

  function showInfoModal(title, lines) {
    $('modal-info-title').textContent = title;
    const body = $('modal-info-body');
    body.textContent = '';
    const ul = document.createElement('ul');
    ul.className = 'info-list';
    lines.forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      ul.appendChild(li);
    });
    body.appendChild(ul);
    $('modal-info').hidden = false;
  }

  function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(screenId).classList.add('active');
  }

  function reloadApp() {
    const btn = $('btn-reload-app');
    if (btn) {
      btn.disabled = true;
      btn.textContent = '🔄 最新版を読み込み中...';
    }
    window.location.reload();
  }

  // =========================================================
  // ゲーム開始 & 状態リセット
  // =========================================================
  function startSelectedCase() {
    if (state.gameMode === 'online') {
      openOnlineModal();
      return;
    }
    if (!state.selectedCaseId) return;
    startCaseById(state.selectedCaseId, false);
  }

  function retryCurrentCase() {
    if (state.gameMode === 'online') {
      cleanupOnlineRoom();
      openOnlineModal();
      return;
    }
    if (!state.currentCase) return;
    startCaseById(state.currentCase.id, false);
  }

  function startCaseById(caseId, isOnlineMatch = false) {
    const cases = window.MYSTERY_CASES || [];
    const caseData = cases.find((c) => c.id === caseId);
    if (!caseData) return;

    closeAllModals();
    stopTimer();
    state.runId += 1;
    state.startMs = Date.now();

    state.currentCase = caseData;
    state.activeRoomId = caseData.rooms[0].id;
    state.collectedEvidences = [];
    state.triggeredEvents = new Set();
    state.hintsUsed = 0;
    state.unlockedHints = [];
    state.currentChapter = 1;
    state.elapsedSec = 0;
    state.penaltySec = 0;
    state.transCount = 0;
    state.pipExpanded = false;
    state.finished = false;

    // AI状態初期化（Online VS時は対戦相手情報で上書き表示）
    state.ai = {
      chapter: 1,
      transUsed: 0,
      status: 'Opening case files...',
      finished: false,
      finishTotalSec: caseData.aiProfile.targetSeconds + caseData.aiProfile.transCount * TRANSLATION_PENALTY_SEC
    };

    // ルーム状態初期化
    state.rooms = {};
    caseData.rooms.forEach((r) => {
      state.rooms[r.id] = {
        config: r,
        unlocked: Boolean(r.unlocked),
        unread: 0,
        messages: [],
        choices: [],
        isTyping: false,
        started: false,
        queueToken: 0
      };
    });

    // UI初期化
    $('hud-case-title').textContent = `${caseData.code}: ${caseData.title}`;
    $('hud-ai-name').textContent = isOnlineMatch ? `👤 ${state.online.opponent.name}` : caseData.aiProfile.name;
    $('evidence-count-badge').textContent = '0';
    $('hint-count-badge').textContent = String(MAX_HINTS);
    const pip = $('pip-translator');
    pip.style.left = '';
    pip.style.top = '';
    pip.style.right = '';
    pip.style.bottom = '';
    setPipExpanded(false);
    updateHud();

    switchScreen('screen-game');
    renderRoomList();
    selectRoom(state.activeRoomId);

    // 初期アンロック済みルームの冒頭会話を開始
    caseData.rooms.forEach((r) => {
      if (r.unlocked) {
        startRoomIfNeeded(r.id);
      }
    });

    startTimer();
  }

  function quitToTitle() {
    closeAllModals();
    stopTimer();
    cleanupOnlineRoom();
    state.runId += 1;
    // 進行中のチャットキューを無効化
    Object.values(state.rooms).forEach((room) => {
      room.queueToken += 1;
      room.isTyping = false;
    });
    renderCaseList();
    switchScreen('screen-title');
  }

  // =========================================================
  // タイマー & AIライバルリアルタイム制御
  // =========================================================
  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      if (state.finished) return;
      // 背景タブでタイマーが間引かれても正確な経過秒になるよう、実時間から算出
      state.elapsedSec = Math.max(state.elapsedSec, Math.floor((Date.now() - state.startMs) / 1000));
      if (state.gameMode === 'ai') {
        updateAiProgress();
      }
      updateHud();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateAiProgress() {
    const profile = state.currentCase.aiProfile;
    const t = state.elapsedSec;

    if (!state.ai.finished && t >= state.ai.finishTotalSec) {
      state.ai.finished = true;
      state.ai.chapter = state.currentCase.totalChapters;
      state.ai.transUsed = profile.transCount;
      state.ai.status = `Solved! (${formatTime(state.ai.finishTotalSec)})`;
      showToast(`🤖 ${profile.name} が事件を解決しました！急いで提出しよう！`, 'info');
      return;
    }

    if (state.ai.finished) return;

    // タイムラインに沿ってAIの現在地を更新
    let latest = null;
    profile.timeline.forEach((ev) => {
      if (t >= ev.atSec) latest = ev;
    });

    if (latest) {
      state.ai.chapter = latest.chapter;
      state.ai.status = latest.status;
      state.ai.transUsed = latest.transUsed;
    }
  }

  function updateHud() {
    const totalSec = state.elapsedSec + state.penaltySec;
    $('hud-player-time').textContent = formatTime(totalSec);
    $('hud-player-trans').textContent = `🌐 ${state.transCount}`;

    const totalCh = state.currentCase ? state.currentCase.totalChapters : 4;
    if (state.gameMode === 'online') {
      const opp = state.online.opponent;
      const pct = opp.finished ? 100 : Math.min(95, Math.round((opp.chapter / totalCh) * 100));
      $('hud-ai-name').textContent = `👤 ${opp.name}`;
      $('hud-ai-progress-fill').style.width = `${pct}%`;
      $('hud-ai-chapter').textContent = opp.finished ? 'DONE' : `Ch.${opp.chapter}/${totalCh}`;
      $('hud-ai-trans').textContent = `🌐 ${opp.transUsed}`;
      $('hud-ai-status').textContent = opp.status;
      return;
    }

    const pct = state.ai.finished ? 100 : Math.min(95, Math.round((state.ai.chapter / totalCh) * 100));
    $('hud-ai-progress-fill').style.width = `${pct}%`;
    $('hud-ai-chapter').textContent = state.ai.finished ? 'DONE' : `Ch.${state.ai.chapter}/${totalCh}`;
    $('hud-ai-trans').textContent = `🌐 ${state.ai.transUsed}`;
    $('hud-ai-status').textContent = state.ai.status;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // =========================================================
  // ルーム一覧 & 切り替え
  // =========================================================
  function renderRoomList() {
    const listEl = $('room-list');
    listEl.textContent = '';

    state.currentCase.rooms.forEach((r) => {
      const rState = state.rooms[r.id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `room-item ${r.id === state.activeRoomId ? 'active' : ''} ${!rState.unlocked ? 'locked' : ''}`;

      const avatar = document.createElement('div');
      avatar.className = 'avatar-circle';
      avatar.textContent = rState.unlocked ? r.avatar : '🔒';

      const meta = document.createElement('div');
      meta.className = 'room-meta';

      const topRow = document.createElement('div');
      topRow.className = 'room-top-row';

      const name = document.createElement('span');
      name.className = 'room-name';
      name.textContent = rState.unlocked ? r.name : 'Locked Contact';

      topRow.appendChild(name);

      if (rState.unread > 0) {
        const badge = document.createElement('span');
        badge.className = 'room-unread';
        badge.textContent = String(rState.unread);
        topRow.appendChild(badge);
      }

      const preview = document.createElement('div');
      preview.className = 'room-preview';
      if (!rState.unlocked) {
        preview.textContent = '捜査を進めると解放';
      } else if (rState.isTyping) {
        preview.textContent = 'typing...';
      } else if (rState.messages.length > 0) {
        const last = rState.messages[rState.messages.length - 1];
        preview.textContent = last.en || last.systemText || '';
      } else {
        preview.textContent = r.role;
      }

      meta.appendChild(topRow);
      meta.appendChild(preview);

      btn.appendChild(avatar);
      btn.appendChild(meta);

      btn.addEventListener('click', () => {
        if (!rState.unlocked) {
          showToast('🔒 まだ連絡先が解放されていません', 'info');
          return;
        }
        selectRoom(r.id);
      });

      listEl.appendChild(btn);
    });
  }

  function selectRoom(roomId) {
    const rState = state.rooms[roomId];
    if (!rState || !rState.unlocked) return;

    state.activeRoomId = roomId;
    rState.unread = 0;

    $('chat-partner-avatar').textContent = rState.config.avatar;
    $('chat-partner-name').textContent = rState.config.name;
    $('chat-partner-role').textContent = rState.isTyping ? 'typing...' : `${rState.config.role} • Online`;
    $('chat-chapter-pill').textContent = `Chapter ${state.currentChapter}/${state.currentCase.totalChapters}`;

    renderRoomList();
    renderChatMessages();
    renderChoices();
    renderPipTranslations();

    startRoomIfNeeded(roomId);
  }

  function startRoomIfNeeded(roomId) {
    const rState = state.rooms[roomId];
    if (!rState || rState.started || !rState.unlocked) return;
    rState.started = true;
    playNode(roomId, rState.config.startNodeId);
  }

  // =========================================================
  // 会話再生エンジン（入力中... -> 順番にメッセージ表示）
  // =========================================================
  async function playNode(roomId, nodeId) {
    const rState = state.rooms[roomId];
    const node = state.currentCase.nodes[nodeId];
    if (!rState || !node) return;

    const token = ++rState.queueToken;
    const runId = state.runId;
    const stale = () => rState.queueToken !== token || state.finished || state.runId !== runId;
    rState.isTyping = false;
    rState.choices = [];
    if (state.activeRoomId === roomId) {
      renderChoices();
    }

    for (const msg of node.messages) {
      if (stale()) return;

      if (msg.sender === 'partner') {
        rState.isTyping = true;
        if (state.activeRoomId === roomId) {
          $('chat-partner-role').textContent = 'typing...';
          renderChatMessages();
          renderChoices();
        }
        renderRoomList();

        await sleep(msg.delay || 850);
        if (stale()) return;

        rState.isTyping = false;
        if (state.activeRoomId === roomId) {
          $('chat-partner-role').textContent = `${rState.config.role} • Online`;
        }
      }

      rState.messages.push({
        sender: msg.sender,
        en: msg.en,
        ja: msg.ja,
        time: msg.time || formatTime(state.elapsedSec)
      });

      if (state.activeRoomId === roomId) {
        renderChatMessages();
        renderPipTranslations();
      } else {
        rState.unread += 1;
      }
      renderRoomList();
    }

    if (stale()) return;
    rState.isTyping = false;

    // 証拠獲得
    if (node.giveEvidence) {
      grantEvidence(roomId, node.giveEvidence);
      if (stale()) return;
    }

    // ルーム解放（単体・配列どちらでも対応）
    if (node.unlockRoom) {
      const targets = Array.isArray(node.unlockRoom) ? node.unlockRoom : [node.unlockRoom];
      targets.forEach((tId) => unlockRoom(tId));
      if (stale()) return;
    }

    // チャプター進行
    if (node.advanceChapter && node.advanceChapter > state.currentChapter) {
      state.currentChapter = node.advanceChapter;
      if (state.activeRoomId) {
        $('chat-chapter-pill').textContent = `Chapter ${state.currentChapter}/${state.currentCase.totalChapters}`;
      }
      if (state.gameMode === 'online') {
        syncOnlineProgress(false);
      }
    }

    // 選択肢をシャッフルしてセット（常に1番上が正解になるのを防止）
    rState.choices = shuffleArray(node.choices || []);
    if (state.activeRoomId === roomId) {
      renderChoices();
      renderPipTranslations();
    }
  }

  function grantEvidence(roomId, evidenceId) {
    if (state.collectedEvidences.includes(evidenceId)) return;
    const ev = state.currentCase.evidences[evidenceId];
    if (!ev) return;

    // 証拠入手前に他ルームで解放済みだった選択肢数を記録（新規解放の未読通知用）
    const prevAvailableCounts = {};
    Object.keys(state.rooms).forEach((rId) => {
      prevAvailableCounts[rId] = getAvailableChoices(rId).length;
    });

    state.collectedEvidences.push(evidenceId);
    $('evidence-count-badge').textContent = String(state.collectedEvidences.length);

    state.rooms[roomId].messages.push({
      sender: 'evidence',
      systemText: `🔍 NEW EVIDENCE: ${ev.title}`,
      ja: `【新証拠入手】${ev.title} — ${ev.descJa}`
    });

    showToast(`🔍 証拠を入手：${ev.title}`, 'info');

    if (state.activeRoomId === roomId) {
      renderChatMessages();
      renderPipTranslations();
    }
    // 証拠入手で他ルームの条件付き選択肢が解放される場合に備えて再描画＋未読通知
    let unlockedChoiceInOtherRoom = false;
    Object.keys(state.rooms).forEach((rId) => {
      const rm = state.rooms[rId];
      if (!rm || !rm.unlocked || rId === state.activeRoomId) return;
      const nowCount = getAvailableChoices(rId).length;
      if (nowCount > (prevAvailableCounts[rId] || 0)) {
        rm.unread += 1;
        unlockedChoiceInOtherRoom = true;
      }
    });
    if (unlockedChoiceInOtherRoom) {
      renderRoomList();
    }
    renderChoices();

    // 証拠トリガー（別ルームの緊急DM等を自動発火）
    const triggers = state.currentCase.evidenceTriggers && state.currentCase.evidenceTriggers[evidenceId];
    if (Array.isArray(triggers)) {
      triggers.forEach((trig) => {
        const key = `${evidenceId}:${trig.roomId}:${trig.nodeId}`;
        if (state.triggeredEvents.has(key)) return;
        state.triggeredEvents.add(key);

        const targetRoom = state.rooms[trig.roomId];
        if (!targetRoom) return;
        if (!targetRoom.unlocked) {
          targetRoom.unlocked = true;
          targetRoom.started = true;
          showToast(`🔓 新しい連絡先が解放：${targetRoom.config.name}`, 'info');
        }
        playNode(trig.roomId, trig.nodeId);
      });
    }
  }

  function unlockRoom(targetRoomId) {
    const targetRoom = state.rooms[targetRoomId];
    if (!targetRoom || targetRoom.unlocked) return;

    targetRoom.unlocked = true;
    targetRoom.unread += 1;
    showToast(`🔓 新しい連絡先が解放：${targetRoom.config.name}`, 'info');
    renderRoomList();
    startRoomIfNeeded(targetRoomId);
  }

  function handleChoiceSelect(roomId, choice) {
    const rState = state.rooms[roomId];
    if (!rState || rState.isTyping || state.finished || rState.choices.length === 0) return;

    // 連打による二重送信・二重ペナルティを防止するため即座に選択肢を消去
    rState.choices = [];
    if (state.activeRoomId === roomId) {
      renderChoices();
    }

    // プレイヤー発言を追加
    rState.messages.push({
      sender: 'player',
      en: choice.labelEn,
      ja: choice.labelJa,
      time: formatTime(state.elapsedSec)
    });

    // 誤答選択肢のタイムペナルティ
    if (choice.isWrong && choice.penaltySec) {
      state.penaltySec += choice.penaltySec;
      showToast(`⚠️ 尋問ミス！タイムロス (+${choice.penaltySec}s)`);
      updateHud();
      if (state.gameMode === 'online') {
        syncOnlineProgress(false);
      }
    }

    renderChatMessages();
    renderPipTranslations();
    playNode(roomId, choice.nextNodeId);
  }

  // =========================================================
  // チャット＆選択肢描画
  // =========================================================
  function renderChatMessages() {
    const container = $('chat-messages');
    const rState = state.rooms[state.activeRoomId];
    if (!rState) return;

    container.textContent = '';

    rState.messages.forEach((m) => {
      if (m.sender === 'evidence' || m.sender === 'system') {
        const row = document.createElement('div');
        row.className = 'msg-row system';
        const card = document.createElement('div');
        card.className = m.sender === 'evidence' ? 'evidence-toast-card' : 'system-notice-card';
        card.textContent = m.systemText;
        row.appendChild(card);
        container.appendChild(row);
        return;
      }

      const row = document.createElement('div');
      row.className = `msg-row ${m.sender}`;

      if (m.sender === 'partner') {
        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.textContent = rState.config.avatar;
        row.appendChild(avatar);
      }

      const wrap = document.createElement('div');
      wrap.className = 'msg-bubble-wrap';

      if (m.sender === 'partner') {
        const senderName = document.createElement('div');
        senderName.className = 'msg-sender';
        senderName.textContent = rState.config.name;
        wrap.appendChild(senderName);
      }

      const bubble = document.createElement('div');
      bubble.className = 'msg-bubble';
      bubble.textContent = m.en;
      wrap.appendChild(bubble);

      row.appendChild(wrap);

      const timeEl = document.createElement('span');
      timeEl.className = 'msg-time';
      timeEl.textContent = m.time || '';
      row.appendChild(timeEl);

      container.appendChild(row);
    });

    if (rState.isTyping) {
      const typingRow = document.createElement('div');
      typingRow.className = 'msg-row partner';

      const avatar = document.createElement('div');
      avatar.className = 'msg-avatar';
      avatar.textContent = rState.config.avatar;

      const bubble = document.createElement('div');
      bubble.className = 'typing-bubble';
      for (let i = 0; i < 3; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'typing-dot';
        bubble.appendChild(dot);
      }

      typingRow.appendChild(avatar);
      typingRow.appendChild(bubble);
      container.appendChild(typingRow);
    }

    container.scrollTop = container.scrollHeight;
  }

  function getAvailableChoices(roomId) {
    const rState = state.rooms[roomId];
    if (!rState) return [];
    return rState.choices.filter((ch) => {
      if (ch.hideIfEvidence && state.collectedEvidences.includes(ch.hideIfEvidence)) {
        return false;
      }
      if (!ch.requiresEvidence) return true;
      const reqs = Array.isArray(ch.requiresEvidence) ? ch.requiresEvidence : [ch.requiresEvidence];
      return reqs.every((evId) => state.collectedEvidences.includes(evId));
    });
  }

  function renderChoices() {
    const listEl = $('chat-choices-list');
    const promptEl = $('chat-choices-prompt');
    const rState = state.rooms[state.activeRoomId];
    listEl.textContent = '';

    if (!rState) return;

    if (rState.isTyping) {
      promptEl.textContent = `${rState.config.name} is typing...`;
      return;
    }

    const available = getAvailableChoices(state.activeRoomId);
    if (available.length === 0) {
      const hasLockedChoice = rState.choices.some((ch) => {
        if (!ch.requiresEvidence) return false;
        if (ch.hideIfEvidence && state.collectedEvidences.includes(ch.hideIfEvidence)) return false;
        return true;
      });
      promptEl.textContent = 'Status:';
      const empty = document.createElement('div');
      if (hasLockedChoice) {
        empty.className = 'choices-empty locked-hint';
        empty.textContent = '🔒 まだ決定的な証拠が足りません。他の連絡先（警察・証人）で証拠を集めてから戻ってきてください。';
      } else {
        empty.className = 'choices-empty';
        empty.textContent = 'このトークでの尋問は完了しています。他の連絡先を確認するか、「⚖️ 推理提出」を行ってください。';
      }
      listEl.appendChild(empty);
      return;
    }

    promptEl.textContent = 'Select your response (English):';
    available.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = ch.labelEn;
      btn.addEventListener('click', () => handleChoiceSelect(state.activeRoomId, ch));
      listEl.appendChild(btn);
    });
  }

  // =========================================================
  // YouTube PiP風 翻訳小窓
  // =========================================================
  function togglePipTranslator() {
    const willExpand = !state.pipExpanded;
    if (willExpand) {
      state.penaltySec += TRANSLATION_PENALTY_SEC;
      state.transCount += 1;
      showToast(`🌐 翻訳小窓を展開 (+${TRANSLATION_PENALTY_SEC}s ペナルティ)`);
      updateHud();
      if (state.gameMode === 'online') {
        syncOnlineProgress(false);
      }
    }
    setPipExpanded(willExpand);
  }

  function setPipExpanded(expanded) {
    state.pipExpanded = expanded;
    const pip = $('pip-translator');
    const btn = $('btn-pip-toggle');

    if (expanded) {
      pip.classList.remove('pip-collapsed');
      pip.classList.add('pip-expanded');
      btn.textContent = '小さくする';
      renderPipTranslations();
    } else {
      pip.classList.remove('pip-expanded');
      pip.classList.add('pip-collapsed');
      btn.textContent = `大きくする (+${TRANSLATION_PENALTY_SEC}s)`;
    }
    clampPipPosition();
  }

  function clampPipPosition() {
    const pip = $('pip-translator');
    if (!pip || !pip.style.left || !pip.style.top) return;
    const rect = pip.getBoundingClientRect();
    const maxLeft = Math.max(6, window.innerWidth - rect.width - 6);
    const maxTop = Math.max(6, window.innerHeight - rect.height - 6);
    const nextLeft = Math.max(6, Math.min(maxLeft, rect.left));
    const nextTop = Math.max(6, Math.min(maxTop, rect.top));
    pip.style.left = `${nextLeft}px`;
    pip.style.top = `${nextTop}px`;
  }

  function renderPipTranslations() {
    if (!state.pipExpanded || !state.activeRoomId) return;

    const rState = state.rooms[state.activeRoomId];
    $('pip-active-room-name').textContent = rState.config.name;

    const listEl = $('pip-translations-list');
    listEl.textContent = '';

    if (rState.messages.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'pip-empty';
      empty.textContent = 'まだメッセージがありません。';
      listEl.appendChild(empty);
      return;
    }

    rState.messages.forEach((m) => {
      const item = document.createElement('div');
      item.className = `pip-trans-item ${m.sender === 'player' ? 'player' : ''}`;

      const sender = document.createElement('div');
      sender.className = 'pip-trans-sender';
      sender.textContent = m.sender === 'player' ? 'YOU' : m.sender === 'evidence' ? 'EVIDENCE' : rState.config.name;

      const text = document.createElement('div');
      text.textContent = m.ja || m.systemText || '';

      item.appendChild(sender);
      item.appendChild(text);
      listEl.appendChild(item);
    });

    // 現在表示中の選択肢の日本語訳も連動表示
    const available = getAvailableChoices(state.activeRoomId);
    if (available.length > 0 && !rState.isTyping) {
      const choiceHeader = document.createElement('div');
      choiceHeader.className = 'pip-trans-sender pip-choice-heading';
      choiceHeader.textContent = '▼ 現在の選択肢（日本語訳）';
      listEl.appendChild(choiceHeader);

      available.forEach((ch, idx) => {
        const item = document.createElement('div');
        item.className = 'pip-trans-item player';
        item.textContent = `${idx + 1}. ${ch.labelJa}`;
        listEl.appendChild(item);
      });
    }

    listEl.scrollTop = listEl.scrollHeight;
  }

  function setupPipDrag() {
    const pip = $('pip-translator');
    const handle = $('pip-drag-handle');
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    const onStart = (clientX, clientY, target) => {
      if (target.closest('button')) return;
      dragging = true;
      const rect = pip.getBoundingClientRect();
      startX = clientX;
      startY = clientY;
      origLeft = rect.left;
      origTop = rect.top;
      pip.style.right = 'auto';
      pip.style.bottom = 'auto';
      pip.style.left = `${origLeft}px`;
      pip.style.top = `${origTop}px`;
    };

    const onMove = (clientX, clientY) => {
      if (!dragging) return;
      const dx = clientX - startX;
      const dy = clientY - startY;
      const maxLeft = window.innerWidth - pip.offsetWidth - 6;
      const maxTop = window.innerHeight - pip.offsetHeight - 6;
      const nextLeft = Math.max(6, Math.min(maxLeft, origLeft + dx));
      const nextTop = Math.max(6, Math.min(maxTop, origTop + dy));
      pip.style.left = `${nextLeft}px`;
      pip.style.top = `${nextTop}px`;
    };

    const onEnd = () => {
      dragging = false;
    };

    handle.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY, e.target));
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onEnd);

    handle.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      if (t) onStart(t.clientX, t.clientY, e.target);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      const t = e.touches[0];
      if (t) onMove(t.clientX, t.clientY);
    }, { passive: true });
    window.addEventListener('touchend', onEnd);
  }

  // =========================================================
  // 証拠メモ & 推理提出モーダル
  // =========================================================
  function openEvidenceModal() {
    const listEl = $('evidence-list');
    listEl.textContent = '';

    if (state.collectedEvidences.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'choices-empty';
      empty.textContent = 'まだ証拠を入手していません。Det. Millerや容疑者と会話して証拠を集めましょう。';
      listEl.appendChild(empty);
    } else {
      state.collectedEvidences.forEach((evId) => {
        const ev = state.currentCase.evidences[evId];
        if (!ev) return;

        const card = document.createElement('div');
        card.className = 'evidence-item';

        const title = document.createElement('div');
        title.className = 'evidence-item-title';
        title.textContent = ev.title;

        const desc = document.createElement('div');
        desc.className = 'evidence-item-desc';
        desc.textContent = ev.desc;

        const src = document.createElement('div');
        src.className = 'evidence-item-source';
        src.textContent = `Source: ${ev.source}`;

        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(src);
        listEl.appendChild(card);
      });
    }

    $('modal-evidence').hidden = false;
  }

  function openAccuseModal() {
    const suspectSelect = $('accuse-suspect');
    const evidenceSelect = $('accuse-evidence');
    suspectSelect.textContent = '';
    evidenceSelect.textContent = '';
    $('accuse-error-msg').hidden = true;

    const defaultSuspectOpt = document.createElement('option');
    defaultSuspectOpt.value = '';
    defaultSuspectOpt.textContent = '-- 真犯人を選択してください --';
    suspectSelect.appendChild(defaultSuspectOpt);

    state.currentCase.suspects.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.name;
      suspectSelect.appendChild(opt);
    });

    if (state.collectedEvidences.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '（証拠がまだありません）';
      evidenceSelect.appendChild(opt);
    } else {
      const defaultEvOpt = document.createElement('option');
      defaultEvOpt.value = '';
      defaultEvOpt.textContent = '-- 決定的な証拠を選択してください --';
      evidenceSelect.appendChild(defaultEvOpt);

      state.collectedEvidences.forEach((evId) => {
        const ev = state.currentCase.evidences[evId];
        if (!ev) return;
        const opt = document.createElement('option');
        opt.value = ev.id;
        opt.textContent = ev.title;
        evidenceSelect.appendChild(opt);
      });
    }

    $('modal-accuse').hidden = false;
  }

  function submitAccusation() {
    const culpritId = $('accuse-suspect').value;
    const evidenceId = $('accuse-evidence').value;
    const errEl = $('accuse-error-msg');
    const sol = state.currentCase.solution;

    if (!culpritId) {
      errEl.textContent = '真犯人を選択してから提出してください。';
      errEl.hidden = false;
      return;
    }

    if (!evidenceId) {
      errEl.textContent = state.collectedEvidences.length === 0
        ? '決定的な証拠を1つ以上入手してから提出してください。'
        : '決定的な証拠を選択してから提出してください。';
      errEl.hidden = false;
      return;
    }

    if (culpritId === sol.culpritId && evidenceId === sol.evidenceId) {
      $('modal-accuse').hidden = true;
      finishGame();
    } else {
      state.penaltySec += ACCUSE_PENALTY_SEC;
      updateHud();
      if (state.gameMode === 'online') {
        syncOnlineProgress(false);
      }
      errEl.textContent = `❌ 推理が違います！ (+${ACCUSE_PENALTY_SEC}s ペナルティ) 犯人または決定的証拠を見直してください。`;
      errEl.hidden = false;
      showToast(`❌ 誤った推理提出 (+${ACCUSE_PENALTY_SEC}s)`);
    }
  }

  // =========================================================
  // ヒント（1ゲーム3回まで）& ギブアップ
  // =========================================================
  function openHintModal() {
    const hints = state.currentCase.hints || [
      'まずは警察（Det. Miller）とすべての容疑者のメッセージを読みましょう。',
      '容疑者の発言にある「時刻」や「場所」の矛盾点に注目してください。',
      '集めた証拠を「🗂️ 証拠」で確認し、決定的な証拠を突きつけましょう。'
    ];

    $('modal-info-title').textContent = `💡 捜査ヒント（残り ${MAX_HINTS - state.hintsUsed} / ${MAX_HINTS} 回）`;
    const body = $('modal-info-body');
    body.textContent = '';

    if (state.unlockedHints.length === 0) {
      const intro = document.createElement('p');
      intro.className = 'modal-note';
      intro.textContent = '各ゲームで最大3回まで、捜査の詰まりを解消するヒントを見ることができます（タイムペナルティなし）。';
      body.appendChild(intro);
    } else {
      state.unlockedHints.forEach((hText, idx) => {
        const box = document.createElement('div');
        box.className = 'hint-box';
        box.textContent = `【ヒント ${idx + 1}】${hText}`;
        body.appendChild(box);
      });
    }

    if (state.hintsUsed < MAX_HINTS && state.hintsUsed < hints.length) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary btn-full';
      btn.textContent = `💡 ヒント ${state.hintsUsed + 1} を開く（残り ${MAX_HINTS - state.hintsUsed} 回）`;
      btn.addEventListener('click', () => {
        const nextHint = hints[state.hintsUsed];
        state.unlockedHints.push(nextHint);
        state.hintsUsed += 1;
        $('hint-count-badge').textContent = String(MAX_HINTS - state.hintsUsed);
        openHintModal();
      });
      body.appendChild(btn);
    } else {
      const done = document.createElement('p');
      done.className = 'choices-empty';
      done.textContent = 'このゲームのヒントはすべて表示しました（3/3）。';
      body.appendChild(done);
    }

    $('modal-info').hidden = false;
  }

  function openGiveUpConfirm() {
    $('modal-info-title').textContent = '🏳️ ギブアップ確認';
    const body = $('modal-info-body');
    body.textContent = '';

    const p = document.createElement('p');
    p.className = 'modal-note';
    p.textContent = '本当にギブアップしますか？\nこの挑戦は敗北（記録なし）となり、事件の真相と詳しい解説が表示されます。';
    body.appendChild(p);

    const actions = document.createElement('div');
    actions.className = 'giveup-actions';

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn-secondary';
    cancelBtn.textContent = '捜査に戻る';
    cancelBtn.addEventListener('click', () => {
      $('modal-info').hidden = true;
    });

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'btn-primary';
    confirmBtn.textContent = '🏳️ 降参して解説を見る';
    confirmBtn.addEventListener('click', () => {
      $('modal-info').hidden = true;
      giveUpGame();
    });

    actions.appendChild(cancelBtn);
    actions.appendChild(confirmBtn);
    body.appendChild(actions);

    $('modal-info').hidden = false;
  }

  function giveUpGame() {
    Object.values(state.rooms).forEach((room) => {
      room.queueToken += 1;
    });
    finishGame(true);
  }

  // =========================================================
  // リザルト画面
  // =========================================================
  function finishGame(isGiveUp = false) {
    closeAllModals();
    state.finished = true;
    stopTimer();

    const playerTotalSec = state.elapsedSec + state.penaltySec;

    if (state.gameMode === 'online') {
      if (!isGiveUp) {
        saveRecord(state.currentCase.id, playerTotalSec, state.transCount);
        renderCaseList();
      }
      syncOnlineProgress(true, isGiveUp ? 359999 : playerTotalSec, isGiveUp);
      renderOnlineResult(isGiveUp, playerTotalSec);
      $('res-truth-text').textContent = state.currentCase.solution.detailedSolutionJa || state.currentCase.solution.truthJa;
      switchScreen('screen-result');
      return;
    }

    const aiTotalSec = state.ai.finishTotalSec;
    // ペナルティ込みの合計タイム同士で公平に勝敗判定
    const isWin = !isGiveUp && playerTotalSec <= aiTotalSec;

    if (!isGiveUp) {
      saveRecord(state.currentCase.id, playerTotalSec, state.transCount);
      renderCaseList();
    }

    const banner = $('result-banner');
    banner.className = `result-banner ${isWin ? 'win' : 'lose'}`;
    if (isGiveUp) {
      banner.textContent = '🏳️ GIVE UP — CASE UNSOLVED';
    } else {
      banner.textContent = isWin ? '🏆 CASE SOLVED — YOU WIN!' : '🤖 AI FINISHED FIRST — YOU LOSE';
    }

    $('result-case-title').textContent = `${state.currentCase.code}: ${state.currentCase.title}`;
    if (isGiveUp) {
      $('result-subtitle').textContent = 'ギブアップしました。詳しい解説を読んでトリックを確認しよう！';
    } else {
      $('result-subtitle').textContent = isWin
        ? `${state.currentCase.aiProfile.name} より早く真犯人を追い詰めました！`
        : `${state.currentCase.aiProfile.name} に一歩先を越されました。翻訳を抑えて再挑戦しよう！`;
    }

    $('res-player-time').textContent = isGiveUp ? 'GIVE UP' : formatTime(playerTotalSec);
    $('res-player-penalty').textContent = `+${state.penaltySec}s`;
    $('res-player-trans').textContent = `${state.transCount}回`;

    $('res-ai-name').textContent = `🤖 ${state.currentCase.aiProfile.name}`;
    $('res-ai-time').textContent = state.ai.finished ? formatTime(aiTotalSec) : `予定 ${formatTime(aiTotalSec)}`;
    $('res-ai-status').textContent = state.ai.finished ? 'Solved' : `Ch.${state.ai.chapter}/${state.currentCase.totalChapters}`;
    $('res-ai-trans').textContent = `${state.ai.transUsed}回`;

    $('res-truth-text').textContent = state.currentCase.solution.detailedSolutionJa || state.currentCase.solution.truthJa;

    switchScreen('screen-result');
  }

  function renderOnlineResult(isGiveUp, playerTotalSec) {
    const opp = state.online.opponent;
    const oppGaveUp = opp.finished && opp.totalSec === 359999;
    const isWin = !isGiveUp && (!opp.finished || oppGaveUp || playerTotalSec <= opp.totalSec);

    const banner = $('result-banner');
    banner.className = `result-banner ${isWin ? 'win' : 'lose'}`;
    if (isGiveUp) {
      banner.textContent = '🏳️ GIVE UP — CASE UNSOLVED';
    } else if (!opp.finished) {
      banner.textContent = '🏆 CASE SOLVED — 暫定1位！';
    } else {
      banner.textContent = isWin ? '🏆 YOU WIN — ONLINE VS!' : '🥈 RIVAL WAS FASTER — YOU LOSE';
    }

    $('result-case-title').textContent = `${state.currentCase.code}: ${state.currentCase.title}`;
    if (isGiveUp) {
      $('result-subtitle').textContent = 'ギブアップしました。詳しい解説を読んでトリックを確認しよう！';
    } else if (!opp.finished) {
      $('result-subtitle').textContent = `${opp.name} のクリアを待っています（自動で結果が更新されます）。`;
    } else {
      $('result-subtitle').textContent = isWin
        ? `${opp.name} より早く事件を解決しました！`
        : `${opp.name} がより速いタイムで解決しました！`;
    }

    $('res-player-time').textContent = isGiveUp ? 'GIVE UP' : formatTime(playerTotalSec);
    $('res-player-penalty').textContent = `+${state.penaltySec}s`;
    $('res-player-trans').textContent = `${state.transCount}回`;

    $('res-ai-name').textContent = `👤 ${opp.name}`;
    $('res-ai-time').textContent = opp.finished ? (oppGaveUp ? 'GIVE UP' : formatTime(opp.totalSec)) : '捜査中...';
    $('res-ai-status').textContent = opp.finished
      ? (oppGaveUp ? 'Give Up' : 'Solved')
      : `Ch.${opp.chapter}/${state.currentCase.totalChapters}`;
    $('res-ai-trans').textContent = `${opp.transUsed}回`;
  }

  // =========================================================
  // Firebase Online VS（ルーム作成・参加・リアルタイム同期）
  // =========================================================
  function loadSavedPlayerName() {
    try {
      const saved = localStorage.getItem(NAME_STORAGE_KEY);
      if (saved && saved.trim()) return saved.trim().slice(0, 12);
    } catch {
      // 無視
    }
    return 'Detective';
  }

  function savePlayerName(name) {
    try {
      localStorage.setItem(NAME_STORAGE_KEY, name);
    } catch {
      // 無視
    }
  }

  function showOnlineError(msg) {
    const el = $('online-error-msg');
    if (!msg) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.textContent = msg;
    el.hidden = false;
  }

  function openOnlineModal() {
    cleanupOnlineRoom();
    showOnlineError('');
    $('online-setup-view').hidden = false;
    $('online-lobby-view').hidden = true;
    $('online-join-code').value = '';
    $('online-player-name').value = loadSavedPlayerName();

    const cases = window.MYSTERY_CASES || [];
    const targetCase = cases.find((c) => c.id === state.selectedCaseId) || cases[0];
    if (targetCase) {
      state.selectedCaseId = targetCase.id;
      $('online-selected-case').textContent = `出題事件：${targetCase.code}「${targetCase.title}」\n※ タイトル画面で選んだ事件で対戦ルームを作成します。`;
    } else {
      $('online-selected-case').textContent = '事件データが見つかりません。';
    }
    $('modal-online').hidden = false;
  }

  async function ensureFirebaseReady() {
    if (typeof window.firebase === 'undefined') {
      throw new Error('Firebase SDKの読み込みに失敗しました。インターネット接続を確認してください。');
    }
    if (!state.online.app) {
      state.online.app = window.firebase.apps && window.firebase.apps.length > 0
        ? window.firebase.app()
        : window.firebase.initializeApp(FIREBASE_CONFIG);
      state.online.auth = window.firebase.auth();
      state.online.db = window.firebase.firestore();
    }
    if (!state.online.auth.currentUser) {
      await state.online.auth.signInAnonymously();
    }
    state.online.uid = state.online.auth.currentUser.uid;
    return state.online;
  }

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  async function createOnlineRoom() {
    showOnlineError('');
    const nameInput = $('online-player-name').value.trim().slice(0, 12) || 'Host';
    state.online.playerName = nameInput;
    savePlayerName(nameInput);

    const caseId = state.selectedCaseId || (window.MYSTERY_CASES[0] && window.MYSTERY_CASES[0].id);
    if (!caseId) {
      showOnlineError('出題する事件を選択してください。');
      return;
    }

    const createBtn = $('btn-online-create');
    createBtn.disabled = true;
    try {
      const { db, uid } = await ensureFirebaseReady();
      const ts = window.firebase.firestore.FieldValue.serverTimestamp();
      let roomCode = '';
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const candidate = generateRoomCode();
        const docRef = db.collection('rooms').doc(candidate);
        const snap = await docRef.get();
        if (!snap.exists) {
          await docRef.set({
            roomCode: candidate,
            caseId,
            status: 'waiting',
            hostUid: uid,
            hostName: nameInput,
            hostChapter: 1,
            hostTrans: 0,
            hostPenalty: 0,
            hostStatus: 'In Lobby',
            hostFinished: false,
            hostTotalSec: null,
            guestUid: null,
            guestName: null,
            guestChapter: 1,
            guestTrans: 0,
            guestPenalty: 0,
            guestStatus: 'Waiting...',
            guestFinished: false,
            guestTotalSec: null,
            createdAt: ts,
            updatedAt: ts
          });
          roomCode = candidate;
          break;
        }
      }
      if (!roomCode) {
        throw new Error('ルームコードの発行に失敗しました。もう一度お試しください。');
      }

      state.online.roomCode = roomCode;
      state.online.role = 'host';
      state.online.caseId = caseId;
      state.online.startedMatch = false;
      enterOnlineLobby(roomCode, caseId, true);
      subscribeOnlineRoom(roomCode);
    } catch (err) {
      showOnlineError(err && err.message ? err.message : 'ルーム作成に失敗しました（Firebase設定を確認してください）。');
    } finally {
      createBtn.disabled = false;
    }
  }

  async function joinOnlineRoom() {
    showOnlineError('');
    const nameInput = $('online-player-name').value.trim().slice(0, 12) || 'Guest';
    state.online.playerName = nameInput;
    savePlayerName(nameInput);

    const code = $('online-join-code').value.trim().toUpperCase();
    if (!/^[A-Z2-9]{6}$/.test(code)) {
      showOnlineError('6桁のルームコード（英数字）を正しく入力してください。');
      return;
    }

    const joinBtn = $('btn-online-join');
    joinBtn.disabled = true;
    try {
      const { db, uid } = await ensureFirebaseReady();
      const docRef = db.collection('rooms').doc(code);
      const snap = await docRef.get();
      if (!snap.exists) {
        throw new Error('指定されたルームが見つかりません。コードを確認してください。');
      }
      const data = snap.data();
      if (data.hostUid === uid) {
        throw new Error('自分が作成したルームにゲストとして参加することはできません。');
      }
      if (data.status !== 'waiting' || (data.guestUid && data.guestUid !== uid)) {
        throw new Error('このルームはすでに対戦中か、満員です。');
      }

      await docRef.update({
        guestUid: uid,
        guestName: nameInput,
        guestStatus: 'Ready!',
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });

      state.online.roomCode = code;
      state.online.role = 'guest';
      state.online.caseId = data.caseId;
      state.online.startedMatch = false;
      enterOnlineLobby(code, data.caseId, false);
      subscribeOnlineRoom(code);
    } catch (err) {
      showOnlineError(err && err.message ? err.message : 'ルーム参加に失敗しました。');
    } finally {
      joinBtn.disabled = false;
    }
  }

  function enterOnlineLobby(roomCode, caseId, isHost) {
    $('online-setup-view').hidden = true;
    $('online-lobby-view').hidden = false;
    $('online-room-code-display').textContent = roomCode;
    const caseObj = (window.MYSTERY_CASES || []).find((c) => c.id === caseId);
    $('online-lobby-case').textContent = caseObj
      ? `対戦事件：${caseObj.code}「${caseObj.title}」`
      : `対戦事件：${caseId}`;

    const startBtn = $('btn-online-start');
    const waitMsg = $('online-guest-wait-msg');
    if (isHost) {
      startBtn.hidden = false;
      startBtn.disabled = true;
      waitMsg.hidden = true;
    } else {
      startBtn.hidden = true;
      waitMsg.hidden = false;
    }
  }

  function subscribeOnlineRoom(roomCode) {
    if (state.online.unsubscribe) {
      state.online.unsubscribe();
      state.online.unsubscribe = null;
    }
    const docRef = state.online.db.collection('rooms').doc(roomCode);
    state.online.unsubscribe = docRef.onSnapshot((snap) => {
      if (!snap.exists) {
        if (!$('modal-online').hidden) {
          showOnlineError('ホストがルームを解散しました。');
          $('online-setup-view').hidden = false;
          $('online-lobby-view').hidden = true;
        }
        return;
      }
      const data = snap.data();
      const isHost = state.online.role === 'host';

      // ロビー表示更新
      $('online-host-status').textContent = data.hostName ? `${data.hostName} (準備OK)` : '待機中...';
      $('online-guest-status').textContent = data.guestUid ? `${data.guestName || 'Guest'} (入室済み)` : '参加待ち...';
      if (isHost) {
        $('btn-online-start').disabled = !data.guestUid;
      }

      // 対戦相手の最新状態を反映
      state.online.opponent = isHost
        ? {
          name: data.guestName || 'Guest',
          chapter: Number(data.guestChapter) || 1,
          transUsed: Number(data.guestTrans) || 0,
          penaltySec: Number(data.guestPenalty) || 0,
          status: data.guestStatus || 'Investigating...',
          finished: Boolean(data.guestFinished),
          totalSec: typeof data.guestTotalSec === 'number' ? data.guestTotalSec : null
        }
        : {
          name: data.hostName || 'Host',
          chapter: Number(data.hostChapter) || 1,
          transUsed: Number(data.hostTrans) || 0,
          penaltySec: Number(data.hostPenalty) || 0,
          status: data.hostStatus || 'Investigating...',
          finished: Boolean(data.hostFinished),
          totalSec: typeof data.hostTotalSec === 'number' ? data.hostTotalSec : null
        };

      // ゲーム開始検知（サーバー確定スナップショットのみで開始し、ローカル楽観更新での誤開始を防止）
      if (data.status === 'playing' && !snap.metadata.hasPendingWrites && !state.online.startedMatch) {
        state.online.startedMatch = true;
        startCaseById(data.caseId, true);
        return;
      }

      // プレイ中HUD更新
      if (state.online.startedMatch && !state.finished) {
        updateHud();
      }

      // リザルト画面でのリアルタイム勝敗更新
      if (state.online.startedMatch && state.finished) {
        const playerTotalSec = state.elapsedSec + state.penaltySec;
        renderOnlineResult(false, playerTotalSec);
      }
    }, (err) => {
      showOnlineError(`通信エラー：${err && err.message ? err.message : '接続が切れました'}`);
    });
  }

  async function startOnlineMatch() {
    if (state.online.role !== 'host' || !state.online.roomCode) return;
    const startBtn = $('btn-online-start');
    startBtn.disabled = true;
    try {
      const docRef = state.online.db.collection('rooms').doc(state.online.roomCode);
      await docRef.update({
        status: 'playing',
        hostStatus: 'Investigating...',
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch (err) {
      startBtn.disabled = false;
      showOnlineError(`開始に失敗しました：${err && err.message ? err.message : ''}`);
    }
  }

  function syncOnlineProgress(isFinished = false, totalSec = null, isGiveUp = false) {
    if (state.gameMode !== 'online' || !state.online.db || !state.online.roomCode || !state.online.role) return;
    const docRef = state.online.db.collection('rooms').doc(state.online.roomCode);
    const isHost = state.online.role === 'host';
    const prefix = isHost ? 'host' : 'guest';
    const statusText = isFinished
      ? (isGiveUp ? 'Give Up' : `Solved! (${formatTime(totalSec)})`)
      : `Ch.${state.currentChapter} Investigating...`;

    const patch = {
      [`${prefix}Chapter`]: state.currentChapter,
      [`${prefix}Trans`]: state.transCount,
      [`${prefix}Penalty`]: state.penaltySec,
      [`${prefix}Status`]: statusText,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    };

    if (isFinished) {
      patch[`${prefix}Finished`] = true;
      patch[`${prefix}TotalSec`] = totalSec;
      if (state.online.opponent.finished) {
        patch.status = 'finished';
      }
    }

    docRef.update(patch).catch(() => {
      // ネットワーク一時断時は次回の更新で再同期
    });
  }

  function copyOnlineRoomCode() {
    const code = $('online-room-code-display').textContent;
    if (!code || code === '------') return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(code).then(() => {
        showToast(`📋 ルームコード「${code}」をコピーしました！`, 'info');
      }).catch(() => {});
    }
  }

  function leaveOnlineLobby() {
    cleanupOnlineRoom();
    $('modal-online').hidden = true;
  }

  function cleanupOnlineRoom() {
    const { db, roomCode, role, startedMatch } = state.online;
    if (state.online.unsubscribe) {
      state.online.unsubscribe();
      state.online.unsubscribe = null;
    }
    if (db && roomCode && role === 'host' && !startedMatch) {
      db.collection('rooms').doc(roomCode).delete().catch(() => {});
    }
    state.online.roomCode = null;
    state.online.role = null;
    state.online.caseId = null;
    state.online.startedMatch = false;
  }

  // =========================================================
  // ユーティリティ
  // =========================================================
  function showToast(message, type = 'penalty') {
    const container = $('toast-container');
    const el = document.createElement('div');
    el.className = `toast-msg ${type === 'info' ? 'info' : ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // 起動
  document.addEventListener('DOMContentLoaded', init);
})();
