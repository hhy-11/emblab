/* AI-NIC 华为认证刷题练习器 v1.0
   逐题卡片 / 点选即判 / 答题卡跳题 / 错题本 / 收藏 / 背题模式
   数据源：quiz-bank.html #quizBrowse 内 .quiz-item（渐进增强：无 JS 时题库浏览模式仍完整可用） */
(function () {
  'use strict';
  var d = document;
  var browse = d.getElementById('quizBrowse');
  var practice = d.getElementById('quizPractice');
  var tabs = d.getElementById('quizTabs');
  if (!browse || !practice || !tabs) return;

  // ---------- 工具 ----------
  function esc(s) {
    return (s || '').replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hash(s) {
    var h = 5381;
    s = (s || '').replace(/\s+/g, '').slice(0, 60);
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) & 0x7fffffff;
    return 'q' + h.toString(36);
  }

  // ---------- 解析题库 DOM ----------
  var items = [];
  (function parse() {
    var group = '';
    var no = 0;
    var kids = browse.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.tagName === 'H3') { group = (el.textContent || '').trim(); continue; }
      if (!el.classList || !el.classList.contains('quiz-item')) continue;
      var sm = el.querySelector('summary');
      if (!sm) continue;
      var stemEl = sm.cloneNode(true);
      var tg = stemEl.querySelector('.quiz-multi-tag');
      if (tg) tg.remove();
      var stem = (stemEl.textContent || '').replace(/^\s*\d+\s*\.\s*/, '').trim();
      var opts = [];
      var ol = el.querySelectorAll('.quiz-opt[data-k]');
      for (var j = 0; j < ol.length; j++) {
        var ot = ol[j].querySelector('.quiz-opt-t');
        opts.push({ k: (ol[j].getAttribute('data-k') || '').toUpperCase(), t: ot ? ot.textContent.trim() : '' });
      }
      var exp = '';
      var ee = el.querySelector('.quiz-exp');
      if (ee) exp = (ee.textContent || '').replace(/^\s*解析[:：]\s*/, '').trim();
      items.push({ id: hash(stem), group: group, n: ++no, stem: stem, multi: !!tg, opts: opts, ans: (el.getAttribute('data-ans') || '').toUpperCase(), exp: exp });
    }
  })();
  if (!items.length) return;

  // ---------- 持久状态 ----------
  var KEY = 'emblab_quiz_practice_v2';
  var st = { a: {}, fav: {} };
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && raw.a) st = { a: raw.a, fav: raw.fav || {} };
  } catch (e) { st = { a: {}, fav: {} }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var pend = {}; // 多选未确认选择（会话内 {itemId: 'AB'}，不落盘）

  function selOf(it) { return st.a[it.id] || pend[it.id] || ''; }
  function judged(it) { return !!st.a[it.id]; }
  function idxAll() { var r = []; for (var i = 0; i < items.length; i++) r.push(i); return r; }
  function wrongIdx() { var r = []; for (var i = 0; i < items.length; i++) { var s = st.a[items[i].id]; if (s && s !== items[i].ans) r.push(i); } return r; }
  function favIdx() { var r = []; for (var i = 0; i < items.length; i++) if (st.fav[items[i].id]) r.push(i); return r; }

  // ---------- 模式与队列 ----------
  var MODES = { seq: '顺序练习', rand: '随机乱序', recite: '背题模式', wrong: '错题重做', fav: '收藏夹' };
  var mode = 'seq';
  var order = idxAll();
  var cur = 0;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } }
  function rebuild() {
    if (mode === 'wrong') order = wrongIdx();
    else if (mode === 'fav') order = favIdx();
    else if (mode === 'rand') { order = idxAll(); shuffle(order); }
    else order = idxAll();
    cur = 0;
  }

  // ---------- DOM ----------
  function $(id) { return d.getElementById(id); }
  var elCard = $('qpCard'), elProg = $('qpProgress'), elFill = $('qpProgFill');
  var elGrid = $('qpGrid'), elGridWrap = $('qpGridWrap');

  function stats() {
    var done = 0, ok = 0;
    for (var i = 0; i < items.length; i++) { var s = st.a[items[i].id]; if (s) { done++; if (s === items[i].ans) ok++; } }
    return { done: done, ok: ok, total: items.length, wrong: wrongIdx().length, fav: favIdx().length };
  }
  function renderProgress() {
    var s = stats();
    var acc = s.done ? Math.round(s.ok * 100 / s.done) : 0;
    var curTxt = order.length ? ' · 当前列表第 ' + (cur + 1) + '/' + order.length + ' 题' : '';
    elProg.textContent = MODES[mode] + curTxt + ' · 总进度：已做 ' + s.done + '/' + s.total + ' · 答对 ' + s.ok + ' · 正确率 ' + acc + '% · 错题 ' + s.wrong + ' · 收藏 ' + s.fav;
    elFill.style.width = (s.total ? Math.round(s.done * 100 / s.total) : 0) + '%';
    var w = $('qpWrongN'); if (w) w.textContent = s.wrong;
    var f = $('qpFavN'); if (f) f.textContent = s.fav;
  }

  function curItem() { return order.length ? items[order[Math.min(cur, order.length - 1)]] : null; }

  function renderCard() {
    var it = curItem();
    if (!it) {
      elCard.innerHTML = '<div class="qp-empty">这个列表空空如也。<br>先去「顺序练习」做几题——答错的自动进错题本，点 ☆ 可收藏难题。</div>';
      return;
    }
    var sel = selOf(it);
    var done = judged(it);
    var recite = mode === 'recite';
    var show = done || recite;
    var h = '';
    h += '<div class="qp-card-head">';
    h += '<span class="qp-no">第 ' + it.n + ' / ' + items.length + ' 题</span>';
    h += '<span class="qp-group">' + esc(it.group) + '</span>';
    if (it.multi) h += '<i class="quiz-multi-tag">多选</i>';
    h += '<button type="button" class="qp-fav' + (st.fav[it.id] ? ' qp-fav-on' : '') + '" data-fav="' + it.id + '">' + (st.fav[it.id] ? '★ 已收藏' : '☆ 收藏') + '</button>';
    h += '</div>';
    h += '<p class="qp-stem">' + esc(it.stem) + '</p>';
    h += '<ul class="qp-opts' + (show ? ' qp-locked' : '') + '">';
    for (var i = 0; i < it.opts.length; i++) {
      var o = it.opts[i];
      var inAns = it.ans.indexOf(o.k) >= 0;
      var chosen = sel.indexOf(o.k) >= 0;
      var cls = 'qp-opt';
      if (recite && inAns) cls += ' qp-opt-right';
      else if (done) {
        if (chosen && inAns) cls += ' qp-opt-right';
        else if (chosen) cls += ' qp-opt-wrong';
        else if (inAns) cls += ' qp-opt-dim';
      } else if (chosen) cls += ' qp-opt-sel';
      h += '<li class="' + cls + '" data-k="' + o.k + '"><span class="qp-opt-k">' + o.k + '</span><span class="qp-opt-t">' + esc(o.t) + '</span></li>';
    }
    h += '</ul>';
    if (done) {
      var okAll = sel === it.ans;
      h += '<div class="qp-verdict ' + (okAll ? 'qp-v-ok' : 'qp-v-bad') + '">' + (okAll ? '✓ 回答正确' : '✗ 回答错误 · 正确答案：' + it.ans) + '</div>';
      h += '<button type="button" class="qp-redo" data-redo="1">↺ 重做本题</button>';
    } else if (recite) {
      h += '<div class="qp-verdict qp-v-ok">📌 背题模式 · 正确答案：' + it.ans + '</div>';
    } else if (it.multi) {
      h += '<button type="button" class="qp-confirm" data-confirm="1">确认答案（多选）</button>';
    }
    if (show && it.exp) h += '<div class="qp-exp">' + esc(it.exp) + '</div>';
    elCard.innerHTML = h;
  }

  // ---------- 答题卡 ----------
  function renderGrid() {
    if (!order.length) { elGrid.innerHTML = '<div class="qp-empty">当前列表没有题目</div>'; return; }
    var h = '<div class="qp-gname">' + esc(MODES[mode]) + ' · ' + order.length + ' 题 · 绿=答对 红=答错 底黄条=收藏</div><div class="qp-gcells">';
    for (var j = 0; j < order.length; j++) {
      var it = items[order[j]];
      var cls = 'qp-cell';
      var s = st.a[it.id];
      if (s) cls += s === it.ans ? ' qp-c-ok' : ' qp-c-bad';
      if (st.fav[it.id]) cls += ' qp-c-fav';
      if (j === cur) cls += ' qp-c-cur';
      h += '<button type="button" class="' + cls + '" data-j="' + j + '" title="全局第 ' + it.n + ' 题 · ' + esc(it.group) + '">' + it.n + '</button>';
    }
    h += '</div>';
    elGrid.innerHTML = h;
  }
  function setCellCls(j) {
    if (j < 0 || j >= order.length) return;
    var el = elGrid.querySelector('[data-j="' + j + '"]');
    if (!el) return;
    var it = items[order[j]];
    var cls = 'qp-cell';
    var s = st.a[it.id];
    if (s) cls += s === it.ans ? ' qp-c-ok' : ' qp-c-bad';
    if (st.fav[it.id]) cls += ' qp-c-fav';
    if (j === cur) cls += ' qp-c-cur';
    el.className = cls;
  }
  function moveCurMark(oldJ, newJ) {
    var o = elGrid.querySelector('[data-j="' + oldJ + '"]');
    if (o) o.className = o.className.replace(' qp-c-cur', '');
    setCellCls(newJ);
  }
  function gridOpen(on) {
    if (on) { renderGrid(); elGridWrap.hidden = false; }
    else elGridWrap.hidden = true;
  }

  // ---------- 动作 ----------
  function judge(it, sel) {
    st.a[it.id] = sel;
    delete pend[it.id];
    save();
    renderCard();
    renderProgress();
    if (!elGridWrap.hidden) setCellCls(cur);
  }
  function pick(it, k) {
    if (mode === 'recite' || judged(it)) return;
    if (!it.multi) { judge(it, k); return; }
    var s = pend[it.id] || '';
    if (s.indexOf(k) >= 0) s = s.replace(k, '');
    else s = (s + k).split('').sort().join('');
    pend[it.id] = s;
    renderCard();
  }
  function toggleFav(id) {
    if (st.fav[id]) delete st.fav[id]; else st.fav[id] = 1;
    save();
    renderCard(); renderProgress();
    if (!elGridWrap.hidden) setCellCls(cur);
  }
  function gotoJ(j) {
    if (j < 0 || j >= order.length) return;
    cur = j;
    renderCard(); renderProgress();
    gridOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function step(dc) {
    var nx = cur + dc;
    if (nx < 0 || nx >= order.length) { flashNav(dc > 0 ? '已是最后一题' : '已是第一题'); return; }
    cur = nx;
    renderCard(); renderProgress();
    if (!elGridWrap.hidden) moveCurMark(cur - dc, cur);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function flashNav(msg) {
    var t0 = elProg.textContent;
    elProg.textContent = msg + ' —— ' + t0;
    setTimeout(function () { if (elProg.textContent.indexOf(msg + ' —— ') === 0) elProg.textContent = t0; }, 1200);
  }
  function flashConfirm() {
    var b = elCard.querySelector('[data-confirm]');
    if (!b) return;
    var t0 = b.textContent;
    b.textContent = '先点选答案再确认';
    setTimeout(function () { if (b.textContent === '先点选答案再确认') b.textContent = t0; }, 1400);
  }
  function setMode(m) {
    if (!MODES[m]) return;
    mode = m;
    var ms = d.querySelectorAll('.qp-mode');
    for (var i = 0; i < ms.length; i++) ms[i].className = 'qp-mode' + (ms[i].getAttribute('data-mode') === m ? ' qp-mode-on' : '');
    rebuild();
    renderProgress(); renderCard();
    if (!elGridWrap.hidden) renderGrid();
  }
  function setTab(t) {
    var p = t === 'practice';
    practice.hidden = !p;
    browse.hidden = p;
    var bs = d.querySelectorAll('.quiz-tab');
    for (var i = 0; i < bs.length; i++) bs[i].className = 'quiz-tab' + (bs[i].getAttribute('data-tab') === t ? ' quiz-tab-on' : '');
  }

  // ---------- 事件 ----------
  practice.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var fav = t.closest('[data-fav]');
    if (fav) { toggleFav(fav.getAttribute('data-fav')); return; }
    var cell = t.closest('.qp-cell');
    if (cell) { gotoJ(+cell.getAttribute('data-j')); return; }
    var mb = t.closest('.qp-mode');
    if (mb) { setMode(mb.getAttribute('data-mode')); return; }
    if (t.closest('#qpPrev')) { step(-1); return; }
    if (t.closest('#qpNext')) { step(1); return; }
    if (t.closest('#qpGridBtn')) { gridOpen(elGridWrap.hidden); return; }
    if (t.closest('#qpGridClose')) { gridOpen(false); return; }
    var it = curItem();
    if (!it) return;
    if (t.closest('[data-redo]')) { delete st.a[it.id]; save(); renderCard(); renderProgress(); if (!elGridWrap.hidden) setCellCls(cur); return; }
    if (t.closest('[data-confirm]')) {
      var s = pend[it.id] || '';
      if (!s) { flashConfirm(); return; }
      judge(it, s);
      return;
    }
    var opt = t.closest('.qp-opt[data-k]');
    if (opt) pick(it, opt.getAttribute('data-k'));
  });
  tabs.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('.quiz-tab') : null;
    if (b) setTab(b.getAttribute('data-tab'));
  });
  d.addEventListener('keydown', function (ev) {
    if (practice.hidden) return;
    var tag = ((ev.target && ev.target.tagName) || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (ev.key === 'ArrowLeft') { step(-1); ev.preventDefault(); }
    else if (ev.key === 'ArrowRight') { step(1); ev.preventDefault(); }
    else if (ev.key === 'Enter') { if (!elGridWrap.hidden) gridOpen(false); else step(1); }
    else if (/^[1-6]$/.test(ev.key)) {
      var it = curItem();
      var k = 'ABCDEF'.charAt(+ev.key - 1);
      if (it && elCard.querySelector('.qp-opt[data-k="' + k + '"]')) pick(it, k);
    }
  });

  // ---------- 启动 ----------
  tabs.hidden = false;
  setTab('practice');
  renderProgress();
  renderCard();
})();
