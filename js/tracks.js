// tracks.html：逐周计划的完成进度（localStorage 本地保存，不上传服务器）
// 进度按路线分开存：{ "track-mcu": { "0": true, "1": true }, ... }，键名 emblab_tracks_progress_v1
(function () {
  'use strict';
  var STORAGE_KEY = 'emblab_tracks_progress_v1';
  var tracks = Array.prototype.slice.call(document.querySelectorAll('#tracks .tr-track'));
  if (!tracks.length) return;

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : {};
      return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    } catch (e) { return {}; }
  }
  function save() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式：仅本次会话有效 */ }
  }
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  var state = load();
  var plans = [];
  var totalRows = 0;

  tracks.forEach(function (track) {
    var plan = track.querySelector('.tr-plan');
    var table = plan && plan.querySelector('.tr-week');
    if (!plan || !table) return;
    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    if (!rows.length) return;
    var id = track.id;
    var saved = state[id] && typeof state[id] === 'object' ? state[id] : {};

    // 进度条（插在 h4 标题之后、表格之前）
    var prog = make('div', 'tr-prog');
    var head = make('div', 'tr-prog-head');
    var text = make('span', 'tr-prog-text');
    var reset = make('button', 'tr-prog-reset', '重置本路线进度');
    reset.type = 'button';
    head.appendChild(text);
    head.appendChild(reset);
    var bar = make('div', 'tr-prog-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', String(rows.length));
    bar.setAttribute('aria-valuenow', '0');
    bar.setAttribute('aria-label', track.id + ' 逐周计划完成进度');
    var fill = make('span', 'tr-prog-fill');
    bar.appendChild(fill);
    prog.appendChild(head);
    prog.appendChild(bar);
    var title = plan.querySelector('h4');
    if (title && title.nextSibling) plan.insertBefore(prog, title.nextSibling);
    else plan.insertBefore(prog, plan.firstChild);

    var inputs = rows.map(function (row, i) {
      var td = row.cells[0];
      var label = td ? td.textContent.trim() : ('第 ' + (i + 1) + ' 步');
      var wrap = make('label', 'tr-chk');
      var input = make('input', 'tr-chk-input');
      input.type = 'checkbox';
      input.setAttribute('aria-label', label + ' 已完成');
      var mark = make('span', 'tr-chk-mark');
      mark.setAttribute('aria-hidden', 'true');
      var txt = make('span', 'tr-chk-text', label);
      wrap.appendChild(input);
      wrap.appendChild(mark);
      wrap.appendChild(txt);
      if (td) { td.textContent = ''; td.appendChild(wrap); }
      return input;
    });

    var entry = { id: id, rows: rows, inputs: inputs, text: text, reset: reset, bar: bar, fill: fill, plan: plan, total: rows.length };
    plans.push(entry);
    totalRows += rows.length;

    function sync() {
      var done = 0;
      entry.inputs.forEach(function (input, i) {
        var checked = !!input.checked;
        if (checked) done++;
        entry.rows[i].classList.toggle('is-done', checked);
      });
      var pct = entry.total ? Math.round((done / entry.total) * 100) : 0;
      entry.fill.style.width = pct + '%';
      entry.bar.setAttribute('aria-valuenow', String(done));
      entry.text.textContent = done === entry.total
        ? '🎉 已完成全部 ' + entry.total + ' 步'
        : '已完成 ' + done + ' / ' + entry.total + ' 步（' + pct + '%）';
      entry.plan.classList.toggle('is-complete', done === entry.total);
      return done;
    }

    entry.inputs.forEach(function (input, i) {
      input.checked = saved[i] === true;
      input.addEventListener('change', function () {
        if (!state[id] || typeof state[id] !== 'object') state[id] = {};
        if (input.checked) state[id][i] = true;
        else delete state[id][i];
        save();
        sync();
        updateOverall();
      });
    });
    reset.addEventListener('click', function () {
      delete state[id];
      save();
      entry.inputs.forEach(function (input) { input.checked = false; });
      sync();
      updateOverall();
    });
    entry.sync = sync;
    sync();
  });

  // 四条路线总进度（放在 #tracks 的第一张路线卡之前）
  var overall = make('div', 'tr-prog tr-prog-overall');
  overall.id = 'trOverall';
  var oHead = make('div', 'tr-prog-head');
  var oText = make('span', 'tr-prog-text');
  var oBar = make('div', 'tr-prog-bar');
  oBar.setAttribute('role', 'progressbar');
  oBar.setAttribute('aria-valuemin', '0');
  oBar.setAttribute('aria-valuemax', String(totalRows));
  oBar.setAttribute('aria-valuenow', '0');
  oBar.setAttribute('aria-label', '四条路线逐周计划总进度');
  var oFill = make('span', 'tr-prog-fill');
  oBar.appendChild(oFill);
  oHead.appendChild(oText);
  overall.appendChild(oHead);
  overall.appendChild(oBar);
  var firstTrack = document.querySelector('#tracks .tr-track');
  if (firstTrack && firstTrack.parentNode) firstTrack.parentNode.insertBefore(overall, firstTrack);

  function updateOverall() {
    if (!plans.length) return;
    var done = 0;
    plans.forEach(function (p) {
      p.inputs.forEach(function (input) { if (input.checked) done++; });
    });
    var pct = totalRows ? Math.round((done / totalRows) * 100) : 0;
    oFill.style.width = pct + '%';
    oBar.setAttribute('aria-valuenow', String(done));
    oText.textContent = done === totalRows
      ? '🎉 四条路线全部完成：' + totalRows + ' / ' + totalRows + ' 步'
      : '📈 四条路线总进度：已完成 ' + done + ' / ' + totalRows + ' 步（' + pct + '%）';
    overall.classList.toggle('is-complete', done === totalRows && totalRows > 0);
  }
  updateOverall();
})();
