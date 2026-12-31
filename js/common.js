/* ============================================
   EmbLab - Common Components (Nav + Footer)
   Each page calls initLayout() at the end of DOMContentLoaded
   ============================================ */

function initLayout() {
    var curFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (!curFile || curFile.slice(-5) !== '.html') curFile = 'index.html';
    var activeFile = (curFile === 'nic-dev.html') ? 'nic.html' : curFile;
    var homeActive = (activeFile === 'index.html');

    function subLink(href, title, desc) {
        var isCur = (href === activeFile);
        return '<a href="' + href + '" class="nav-sub-link' + (isCur ? ' active' : '') + '"' + (isCur ? ' aria-current="page"' : '') + '>' +
            '<span class="nav-sub-title">' + title + '</span>' +
            '<span class="nav-sub-desc">' + desc + '</span></a>';
    }

    var groupsDef = [
        {
            key: 'learn',
            label: '学习路线',
            html:
                '<div class="nav-sub-label">第一次来先看前两项，准备动手看后两项</div>' +
                subLink('tracks.html', '4 条路线怎么选', '看每条路线学什么、学完能做什么，再挑一条开始') +
                subLink('roadmap.html', '7 阶段全程路线图', '从零基础到独立做项目，共 7 个阶段') +
                subLink('tutorial.html', '15 天 STM32 跟练课', '想直接动手：每天一个实验，照着做就能跑起来') +
                subLink('hardware-start.html', '硬件零基础入门', '没碰过电路：先认面包板，再点亮第一颗 LED')
        },
        {
            key: 'manual',
            label: '知识手册',
            twoCol: true,
            html:
                '<div class="nav-drop-col"><div class="nav-sub-label">硬件与基础</div>' +
                subLink('hardware.html', '硬件选型与速查', '主控、传感器、电源与最小系统') +
                subLink('analog-digital.html', '模电数电最小够用', '限流、分压、RC、二极管、MOS 开关与逻辑电平，6 道练习') +
                subLink('courses.html', '编程与电路基础', '电路 → 数据手册 → MCU 架构 → RTOS') +
                subLink('c-language.html', '嵌入式 C 语言', '指针、内存布局、位运算、链接脚本') +
                subLink('spi-labs.html', 'SPI 外设跟做实验', '6 个逐级实验：Flash、OLED、ADC、看门狗与排查') +
                subLink('nic.html', '网卡原理与设计', '网卡组成、方案选型与硬件实战') + '</div>' +
                '<div class="nav-drop-col"><div class="nav-sub-label">协议与系统</div>' +
                subLink('protocols.html', '通信协议详解', 'UART / SPI / I²C / CAN / MQTT') +
                subLink('drivers.html', '外设驱动开发', 'GPIO、中断、定时器、ADC、DMA') +
                subLink('linux.html', '嵌入式 Linux', '交叉编译、设备树到第一个驱动') +
                subLink('linux-labs.html', 'Linux 实操链', 'Shell → 交叉编译 → 启动链 → 设备树 → 驱动 → 排查，6 道练习') +
                subLink('engineering.html', '嵌入式工程化', 'Git、构建、单测、CI 与可复现发布') +
                subLink('rtos.html', 'RTOS 原理深入', '调度器、优先级反转、死锁、栈与中断 6 个实验') + '</div>'
        },
        {
            key: 'practice',
            label: '实战与资源',
            html:
                subLink('projects.html', '实战项目精选', '完整项目拆解，含电路、代码与原理') +
                subLink('videos.html', '视频课程精选', '怎么挑 B 站课、怎么配合本站学') +
                subLink('tools.html', '计算工具箱', '定时器、波特率、分压电阻等速算') +
                subLink('tool-guide.html', '工具使用指南', '33 款软硬件工具：怎么装/买、上手 5 步、避坑与 B 站视频') +
                subLink('glossary.html', '嵌入式术语表', '按阶段查缩写与名词，一句话解释＋站内跳转') +
                subLink('stage-checks.html', '每阶段出关自测', '7 阶段 28 项出关标准 + 现场演示，与路线图进度同步') +
                subLink('starter-kit.html', '最小器材与选路', '8 题选路小测验 + 三档最小器材清单') +
                subLink('ai-nic-roadmap.html', 'AI 智算网络进阶路线', '网卡测试转型：RDMA / RoCE / PFC/ECN + 考证 4 阶段') +
                subLink('resources.html', '调试与面试手册', 'Bug 速查、面试题与开源资源')
        }
    ];

    var groupsHTML = groupsDef.map(function (g) {
        var isGroupActive = g.html.indexOf('href="' + activeFile + '"') !== -1;
        return '<div class="nav-group' + (isGroupActive ? ' is-active' : '') + '" data-nav-group="' + g.key + '">' +
            '<button type="button" class="nav-group-btn' + (isGroupActive ? ' active' : '') + '" aria-expanded="false" aria-controls="navMenu-' + g.key + '" aria-haspopup="true">' +
            '<span>' + g.label + '</span><span class="nav-caret" aria-hidden="true"></span></button>' +
            '<div class="nav-dropdown' + (g.twoCol ? ' nav-drop-2col' : '') + '" id="navMenu-' + g.key + '">' + g.html + '</div>' +
            '</div>';
    }).join('');

    const navHTML = `
<nav class="navbar" aria-label="主导航">
  <div class="nav-inner">
    <div class="nav-brand">
        <a href="index.html" style="text-decoration:none;color:inherit;display:flex;gap:10px;align-items:center;">
            <svg class="logo-mark" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>
            <span class="logo-text">EmbLab</span>
        </a>
    </div>
    <div class="nav-links" id="navLinks">
        <a href="index.html" class="nav-link nav-home${homeActive ? ' active' : ''}"${homeActive ? ' aria-current="page"' : ''}>首页</a>
        ${groupsHTML}
    </div>
    <button class="theme-toggle" id="themeToggle" type="button" aria-label="切换到夜间主题" title="切换到夜间主题">
        <svg class="theme-ico theme-ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
        <svg class="theme-ico theme-ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
    </button>
    <button class="nav-toggle" id="navToggle" aria-label="打开菜单" aria-expanded="false" aria-controls="navLinks">☰</button>
  </div>
</nav>`;

    const footerHTML = `
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-brand">
                <svg class="logo-mark" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>
                <span class="logo-text">EmbLab</span>
                <p>让每个人都能系统地学习嵌入式开发</p>
            </div>
            <div class="footer-col">
                <div class="footer-title">核心知识</div>
                <a href="tracks.html">方向路线图（4 条终点）</a>
                <a href="roadmap.html">7 阶段学习路线</a>
                <a href="courses.html">编程与架构</a>
                <a href="c-language.html">嵌入式 C 语言</a>
                <a href="engineering.html">嵌入式工程化</a>
                <a href="rtos.html">RTOS 原理深入</a>
                <a href="hardware-start.html">硬件零基础</a>
                <a href="hardware.html">硬件模块</a>
                <a href="analog-digital.html">模电数电最小够用</a>
                <a href="protocols.html">通信协议</a>
                <a href="spi-labs.html">SPI 外设跟做实验</a>
            </div>
            <div class="footer-col">
                <div class="footer-title">进阶</div>
                <a href="drivers.html">外设驱动</a>
                <a href="linux.html">嵌入式Linux</a>
                <a href="linux-labs.html">Linux 实操链</a>
                <a href="ai-nic-roadmap.html">AI 智算网络进阶路线</a>
                <a href="videos.html">视频课程</a>
                <a href="tools.html">计算工具箱</a>
                <a href="roadmap.html">学习路线图</a>
                <a href="tutorial.html">15 天 STM32 跟练课</a>
            </div>
            <div class="footer-col">
                <div class="footer-title">实战</div>
                <a href="projects.html">项目</a>
                <a href="resources.html">调试与面试手册</a>
                <a href="glossary.html">嵌入式术语表</a>
                <a href="stage-checks.html">每阶段出关自测</a>
                <a href="starter-kit.html">最小器材与选路</a>
            </div>
        </div>
        <div class="footer-bottom">
            <p>Built with ❤️ · EmbLab © 2026 · 内容仅供学习参考</p>
        </div>
    </div>
</footer>`;

    // Inject
    document.body.insertAdjacentHTML('afterbegin', navHTML);
    document.body.insertAdjacentHTML('beforeend', buildSeqNav(curFile));
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // 移动端菜单与下拉交互统一由 main.js 的 initNavigation() 绑定。

    // 返回顶部按钮（全站）：滚动超过一屏后出现
    if (!document.querySelector('.to-top')) {
        var toTop = document.createElement('button');
        toTop.type = 'button';
        toTop.className = 'to-top';
        toTop.setAttribute('aria-label', '返回顶部');
        toTop.innerHTML = '<span aria-hidden="true">↑</span><span>顶部</span>';
        document.body.appendChild(toTop);
        var syncToTop = function () {
            toTop.classList.toggle('is-visible', (window.scrollY || window.pageYOffset || 0) > 600);
        };
        window.addEventListener('scroll', syncToTop, { passive: true });
        syncToTop();
        toTop.addEventListener('click', function () {
            try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
        });
    }

    initSitePolish();
    initNavExtras();
    initThemeToggle();
}

/* Nav dropdown / table scroll-hint / anchor-bar / nav-height helpers */
function initNavExtras() {
    if (window.__navExtrasDone) return;
    window.__navExtrasDone = true;

    // Wrap loose separator text nodes inside .anchor-bar so flex never orphans them
    document.querySelectorAll('.anchor-bar').forEach(function (bar) {
        Array.prototype.slice.call(bar.childNodes).forEach(function (n) {
            if (n.nodeType !== 3) return;
            var t = n.textContent.replace(/\s+/g, ' ').trim();
            if (!t) { bar.removeChild(n); return; }
            if (/^[·|、,，\/]$/.test(t)) {
                var sep = document.createElement('span');
                sep.className = 'ab-sep';
                sep.setAttribute('aria-hidden', 'true');
                sep.textContent = '·';
                bar.replaceChild(sep, n);
            }
        });
        bar.style.flexWrap = '';
    });

    // Live --nav-h from actual navbar height
    var navEl = document.querySelector('.navbar');
    function syncNavH() {
        if (!navEl) return;
        var h = Math.round(navEl.getBoundingClientRect().height);
        if (h > 30 && h < 200) document.documentElement.style.setProperty('--nav-h', h + 'px');
    }
    syncNavH();
    window.addEventListener('resize', syncNavH, { passive: true });
    window.addEventListener('load', syncNavH);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncNavH);
    setTimeout(syncNavH, 300);
    document.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('#navToggle, .nav-group-btn')) setTimeout(syncNavH, 50);
    });

    // Scroll hints for wide tables / div-grids / timing SVGs
    var hintTargets = Array.prototype.slice.call(document.querySelectorAll('.tbl-wrap, .kn-table, .proto-wave-svg'));
    var pairs = [];
    hintTargets.forEach(function (el) {
        if (el.closest('.nav-dropdown')) return;
        var prev = el.previousElementSibling;
        var hint;
        if (prev && prev.classList.contains('scroll-hint') && prev.getAttribute('data-for') === (el.id || '')) {
            hint = prev;
        } else {
            hint = document.createElement('div');
            hint.className = 'scroll-hint';
            hint.setAttribute('aria-hidden', 'true');
            hint.innerHTML = '<span class="sh-arrows" aria-hidden="true">←</span><span>左右滑动查看完整内容</span><span class="sh-arrows" aria-hidden="true">→</span>';
            el.parentNode.insertBefore(hint, el);
        }
        pairs.push([hint, el]);
    });
    function syncHints() {
        pairs.forEach(function (p) {
            var hint = p[0], el = p[1];
            var needs = el.offsetWidth > 0 && el.scrollWidth > el.clientWidth + 8;
            hint.style.display = needs ? '' : 'none';
        });
    }
    syncHints();
    window.addEventListener('resize', syncHints, { passive: true });
    setTimeout(syncHints, 300);
    setTimeout(syncHints, 1200);
}

/* ============================================
   Site-wide layout & accessibility helpers
   ============================================ */
function initSitePolish() {
    if (window.__sitePolishDone) return;
    window.__sitePolishDone = true;

    if (document.querySelector('.tpl-progress')) document.body.classList.add('has-progress-bar');
    if (document.querySelector('.tr-toc')) document.body.classList.add('has-toc-bar');

    // Skip link -> main landmark
    var mainTarget = document.querySelector('main') || document.querySelector('.tutorial-page') || document.querySelector('section.section');
    if (mainTarget) {
        if (!mainTarget.id) mainTarget.id = 'main-content';
        if (mainTarget.tagName !== 'MAIN' && !mainTarget.getAttribute('role')) mainTarget.setAttribute('role', 'main');
        mainTarget.setAttribute('tabindex', '-1');
        var skip = document.createElement('a');
        skip.className = 'skip-link';
        skip.href = '#' + mainTarget.id;
        skip.textContent = '跳到主要内容';
        document.body.insertBefore(skip, document.body.firstChild);
    }

    // Wrap bare tables in scrollable regions so narrow screens never squash cells
    document.querySelectorAll('table').forEach(function (tbl) {
        if (tbl.closest('.tbl-wrap')) return;
        var firstRow = tbl.querySelector('tr');
        var cols = firstRow ? firstRow.children.length : 2;
        cols = Math.max(1, Math.min(10, cols));
        var wrap = document.createElement('div');
        wrap.className = 'tbl-wrap t-cols-' + cols;
        wrap.setAttribute('role', 'region');
        var capTxt = ((tbl.caption && tbl.caption.textContent) || (tbl.querySelector('thead th') && tbl.querySelector('thead th').textContent) || '').trim().slice(0, 24);
        wrap.setAttribute('aria-label', '数据表' + (capTxt ? '：' + capTxt : '') + '（窄屏可左右滑动查看）');
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
    });
    var syncTableFocus = function () {
        document.querySelectorAll('.tbl-wrap[role="region"]').forEach(function (wrap) {
            if (wrap.scrollWidth > wrap.clientWidth + 1) wrap.setAttribute('tabindex', '0');
            else wrap.removeAttribute('tabindex');
        });
    };
    syncTableFocus();
    window.addEventListener('resize', syncTableFocus);

    // Mark div-grid tables (.kn-table) with true column counts and keep fr tracks from collapsing
    document.querySelectorAll('.kn-table').forEach(function (kt) {
        var rows = Array.prototype.slice.call(kt.querySelectorAll('.kn-tr'));
        var cols = 0;
        rows.forEach(function (r) { if (r.children.length > cols) cols = r.children.length; });
        if (!cols) cols = 3;
        kt.className = (kt.className.replace(/\bkn-cols-\d+\b/g, '').replace(/\s+/g, ' ').trim()) + ' kn-cols-' + Math.max(2, Math.min(12, cols));
        kt.style.overflowX = 'auto';
        kt.style.maxWidth = '100%';
        rows.forEach(function (r) {
            var gtc = r.style.gridTemplateColumns;
            if (!gtc || gtc.indexOf('fr') === -1) return;
            var cs = getComputedStyle(r);
            var gap = parseFloat(cs.columnGap || cs.gap) || 0;
            var parts = gtc.trim().split(/\s+/);
            var fixed = 0, frCount = 0;
            parts.forEach(function (tok) {
                if (/px$/.test(tok)) fixed += parseFloat(tok) || 0;
                else if (/fr$/.test(tok)) frCount++;
            });
            var minFr = 200;
            r.style.gridTemplateColumns = parts.map(function (tok) {
                return /^[\d.]+fr$/.test(tok) ? 'minmax(' + minFr + 'px,' + tok + ')' : tok;
            }).join(' ');
            var needed = fixed + frCount * minFr + gap * Math.max(0, parts.length - 1) + 4;
            var curMin = parseFloat(r.style.minWidth) || 0;
            if (curMin < needed) r.style.minWidth = Math.round(needed) + 'px';
        });
    });

    // Unify rows of in-page anchor chips (>=4 anchor links as direct children)
    document.querySelectorAll('div, nav, p').forEach(function (el) {
        if (el.classList.contains('tr-toc') || el.classList.contains('tool-index') || el.classList.contains('nav-links') || el.classList.contains('anchor-bar') || el.classList.contains('rm-overview')) return;
        var links = Array.prototype.filter.call(el.children, function (c) {
            return c.tagName === 'A' && (c.getAttribute('href') || '').charAt(0) === '#';
        });
        var shortLabels = links.every(function (a) { return a.children.length === 0 && a.textContent.trim().length <= 20; });
        if (links.length >= 4 && links.length >= el.children.length - 1 && shortLabels) {
            el.classList.add('anchor-bar');
        }
    });

    // Roadmap "clear progress" disabled while nothing is checked
    var resetBtn = document.getElementById('rmReset');
    if (resetBtn) {
        var syncReset = function () {
            var anyChecked = false;
            document.querySelectorAll('input[type="checkbox"]').forEach(function (b) {
                if (b.checked) anyChecked = true;
            });
            resetBtn.disabled = !anyChecked;
        };
        syncReset();
        document.addEventListener('change', function (e) {
            if (e.target && e.target.type === 'checkbox') syncReset();
        });
        resetBtn.addEventListener('click', function () { setTimeout(syncReset, 60); });
        window.addEventListener('storage', syncReset);
        window.addEventListener('pageshow', syncReset);
        document.addEventListener('emblab:roadmap-state', syncReset);
        setInterval(syncReset, 2000);
    }
}


/* ---------- Theme: warm paper (light) / midnight lab (dark) ---------- */
function applyTheme(theme) {
  var t = theme === 'dark' ? 'dark' : 'light';
  var root = document.documentElement;
  root.setAttribute('data-theme', t);
  root.style.colorScheme = t;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f5f2e9' : '#0a0e17');
  var lab = document.getElementById('labCss');
  if (lab) lab.media = t === 'light' ? 'all' : 'not all';
  var btn = document.getElementById('themeToggle');
  if (btn) {
    var label = t === 'light' ? '切换到夜间主题' : '切换到暖纸主题';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('data-current', t);
  }
}

function initThemeToggle() {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var current = function () { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; };
  applyTheme(current());
  btn.addEventListener('click', function () {
    var next = current() === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('emblab_theme', next); } catch (e) {}
    applyTheme(next);
  });
  window.addEventListener('storage', function (e) {
    if (e.key === 'emblab_theme' && (e.newValue === 'light' || e.newValue === 'dark')) applyTheme(e.newValue);
  });
}


/* Bottom learning-order bar: prev / next / related, ordered by the 7 roadmap stages. */
function buildSeqNav(curFile) {
    var seq = [
        { f: 'tracks.html', s: '起点', t: '4 条终点路线', rel: [['roadmap.html', '7 阶段路线图'], ['glossary.html', '术语表']] },
        { f: 'hardware-start.html', s: '阶段 0', t: '硬件零基础入门（第 0–3 课）', rel: [['tool-guide.html', '工具使用指南'], ['glossary.html', '术语表']] },
        { f: 'hardware.html', s: '阶段 0', t: '硬件选型与速查', rel: [['tools.html', '计算工具箱'], ['glossary.html', '术语表']] },
        { f: 'analog-digital.html', s: '阶段 0', t: '模电数电最小够用', rel: [['hardware.html', '硬件选型与速查'], ['glossary.html', '术语表']] },
        { f: 'courses.html', s: '阶段 1', t: '编程与电路基础', rel: [['hardware-start.html', '硬件零基础'], ['glossary.html', '术语表']] },
        { f: 'c-language.html', s: '阶段 1', t: '嵌入式 C 语言', rel: [['courses.html', '编程与电路基础'], ['glossary.html', '术语表']] },
        { f: 'drivers.html', s: '阶段 2', t: '外设驱动开发', rel: [['tools.html', '计算工具箱'], ['glossary.html', '术语表']] },
        { f: 'tutorial.html', s: '阶段 2–4', t: '15 天 STM32 跟练课', rel: [['drivers.html', '外设驱动开发'], ['glossary.html', '术语表']] },
        { f: 'protocols.html', s: '阶段 3', t: '通信协议详解', rel: [['tool-guide.html', '工具使用指南'], ['glossary.html', '术语表']] },
        { f: 'spi-labs.html', s: '阶段 3', t: 'SPI 外设跟做实验', rel: [['protocols.html', '通信协议详解'], ['tool-guide.html', '工具使用指南']] },
        { f: 'engineering.html', s: '阶段 4', t: '嵌入式工程化', rel: [['c-language.html', '嵌入式 C 语言'], ['resources.html', '调试与面试手册']] },
        { f: 'rtos.html', s: '阶段 4', t: 'RTOS 原理深入', rel: [['courses.html', '编程与电路基础'], ['engineering.html', '嵌入式工程化']] },
        { f: 'projects.html', s: '阶段 5–6', t: '实战项目精选', rel: [['engineering.html', '嵌入式工程化'], ['videos.html', '视频课程']] },
        { f: 'linux.html', s: '方向 B', t: '嵌入式 Linux', rel: [['projects.html', '实战项目精选'], ['tool-guide.html', '工具使用指南']] },
        { f: 'linux-labs.html', s: '方向 B', t: 'Linux 实操链', rel: [['linux.html', '嵌入式 Linux'], ['engineering.html', '嵌入式工程化']] },
        { f: 'nic.html', s: '进阶 · D + B 细分方向', t: '网卡原理与设计', rel: [['nic-dev.html', '网卡硬件实战'], ['glossary.html', '术语表']] },
        { f: 'nic-dev.html', s: '进阶 · D + B 细分方向', t: '网卡硬件实战', rel: [['nic.html', '网卡原理与设计'], ['projects.html', '实战项目精选']] }
    ];
    var S = function (f) { return seq.filter(function (x) { return x.f === f; })[0]; };
    var byFile = {};
    seq.forEach(function (x, i) { byFile[x.f] = { prev: i > 0 ? seq[i - 1] : null, next: i < seq.length - 1 ? seq[i + 1] : null, rel: x.rel }; });
    var extras = {
        'index.html': { prev: null, next: S('tracks.html'), rel: [['roadmap.html', '7 阶段路线图'], ['glossary.html', '术语表']] },
        'roadmap.html': { prev: S('tracks.html'), next: S('hardware-start.html'), rel: [['tracks.html', '4 条终点路线'], ['glossary.html', '术语表']] },
        'glossary.html': { prev: S('courses.html'), next: S('c-language.html'), rel: [['roadmap.html', '7 阶段路线图'], ['tool-guide.html', '工具使用指南']] },
        'tools.html': { prev: S('hardware.html'), next: S('protocols.html'), rel: [['tool-guide.html', '工具使用指南'], ['glossary.html', '术语表']] },
        'tool-guide.html': { prev: S('hardware-start.html'), next: S('hardware.html'), rel: [['tools.html', '计算工具箱'], ['glossary.html', '术语表']] },
        'resources.html': { prev: S('engineering.html'), next: S('projects.html'), rel: [['glossary.html', '术语表'], ['tool-guide.html', '工具使用指南']] },
        'videos.html': { prev: S('tracks.html'), next: S('tutorial.html'), rel: [['tutorial.html', '15 天 STM32 跟练课'], ['tool-guide.html', '工具使用指南']] },
        'starter-kit.html': { prev: S('tracks.html'), next: S('hardware-start.html'), rel: [['roadmap.html', '7 阶段路线图'], ['stage-checks.html', '每阶段出关自测']] },
        'stage-checks.html': { prev: S('tracks.html'), next: S('hardware-start.html'), rel: [['roadmap.html', '7 阶段路线图'], ['starter-kit.html', '最小器材与选路']] },
        'ai-nic-roadmap.html': { prev: S('nic-dev.html'), next: null, rel: [['nic.html', '网卡原理与设计'], ['starter-kit.html', '最小器材与选路']] }
    };
    var cur = byFile[curFile] || extras[curFile];
    if (!cur || (!cur.prev && !cur.next)) return '';
    function card(item, dir) {
        if (!item) return '';
        var arrow = dir === 'prev' ? '← 上一页 · ' + item.s : '下一页 · ' + item.s + ' →';
        return '<a class="seq-card seq-' + dir + '" href="' + item.f + '"><span class="seq-k">' + arrow + '</span><strong>' + item.t + '</strong></a>';
    }
    var rel = (cur.rel || []).map(function (r) { return '<a href="' + r[0] + '">' + r[1] + '</a>'; }).join(' <span aria-hidden="true">·</span> ');
    return '<nav class="seq-nav" aria-label="学习顺序导航"><div class="seq-nav-inner">' +
        '<div class="seq-nav-main">' + card(cur.prev, 'prev') + card(cur.next, 'next') + '</div>' +
        (rel ? '<div class="seq-rel">相关阅读：' + rel + '</div>' : '') +
        '</div></nav>';
}
