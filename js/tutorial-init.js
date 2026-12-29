/* ============================================
   EmbLab TUTORIAL — Timeline + Progress
   ============================================ */

(function() {
    const timeline = document.getElementById('tplTimeline');
    const lessons = document.querySelectorAll('.tpl-lesson[data-lesson]');
    const fill = document.getElementById('tplProgressFill');
    const doneLabel = document.getElementById('tplDone');
    const checkKey = document.body.dataset.progressKey || 'emblab_tutorial_checks_v5';

    // 1. 读取“勾选框”状态。进度不再由滚动位置自动判定，
    //    只有一节课的所有验证项都打勾，这一课才算完成。
    const checked = new Set();
    try { const _parsed = JSON.parse(localStorage.getItem(checkKey) || '[]'); if (Array.isArray(_parsed)) _parsed.forEach(k => checked.add(String(k))); } catch (e) {}
    const done = new Set();

    const isTutorialPage = document.body.dataset.page === 'tutorial';

    // 2. Build timeline nav
    if (timeline && lessons.length) {
        lessons.forEach(lesson => {
            const day = parseInt(lesson.dataset.lesson, 10);
            const titleEl = lesson.querySelector('.tpl-lhead h2');
            const title = titleEl ? titleEl.textContent : (isTutorialPage ? `Day ${day}` : `第 ${day} 课`);
            const timeEl = lesson.querySelector('.meta-big');
            const time = timeEl ? timeEl.textContent : '';

            // 保留每页自己的锚点：15 天教程是 lesson-dayN，硬件跟做课是 lessonN。
            // 只有没有 id 的旧页面才回退生成 lesson-dayN。
            if (!lesson.id) lesson.id = `lesson-day${day}`;

            const item = document.createElement('div');
            item.className = 'tpl-tl-item';
            item.dataset.day = String(day);
            item.setAttribute('role', 'button');
            item.setAttribute('tabindex', '0');
            item.innerHTML = `
                <div class="tpl-tl-dot"></div>
                <div class="tpl-tl-row">
                    <span class="tpl-tl-num">${isTutorialPage ? 'D' + String(day).padStart(2,'0') : '第' + day + '课'}</span>
                    <span class="tpl-tl-title">${title}</span>
                    <span class="tpl-tl-time">${time}</span>
                </div>`;
            const go = () => {
                const el = document.getElementById(lesson.id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            item.addEventListener('click', go);
            item.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
            });
            timeline.appendChild(item);
        });
    }

    // 3. 恢复勾选框，并绑定 change 事件
    lessons.forEach(lesson => {
        const day = parseInt(lesson.dataset.lesson, 10);
        lesson.querySelectorAll('.tc-check').forEach((box, idx) => {
            const key = day + ':' + idx;
            if (checked.has(key)) box.checked = true;
            box.addEventListener('change', () => {
                if (box.checked) checked.add(key); else checked.delete(key);
                try { localStorage.setItem(checkKey, JSON.stringify([...checked])); } catch (e) { /* 隐私模式忽略 */ }
                refreshProgress();
            });
        });
    });

    function lessonIsDone(lesson) {
        const boxes = lesson.querySelectorAll('.tc-check');
        if (!boxes.length) return false;
        return Array.from(boxes).every(b => b.checked);
    }

    // 4. Update progress UI
    function refreshProgress() {
        done.clear();
        lessons.forEach(lesson => {
            const day = parseInt(lesson.dataset.lesson, 10);
            if (lessonIsDone(lesson)) done.add(day);
        });

        const total = lessons.length;
        const count = done.size;
        const pct = total ? (count / total) * 100 : 0;
        if (fill) fill.style.setProperty('--progress', pct + '%');
        if (doneLabel) doneLabel.textContent = count;
        const totalLabel = document.getElementById('tplTotal');
        if (totalLabel) totalLabel.textContent = total;

        document.querySelectorAll('.tpl-tl-item').forEach(item => {
            item.classList.toggle('done', done.has(parseInt(item.dataset.day, 10)));
        });
    }

    // 5. Current item highlight on scroll（rAF 节流，避免每次 scroll 读取 15 次布局）
    let ticking = false;
    function refreshCurrent() {
        let currentDay = null;
        const anchor = window.innerHeight * 0.4;
        lessons.forEach(lesson => {
            const rect = lesson.getBoundingClientRect();
            if (rect.top < anchor && rect.bottom > 100) {
                currentDay = parseInt(lesson.dataset.lesson, 10);
            }
        });
        document.querySelectorAll('.tpl-tl-item').forEach(item => {
            item.classList.toggle('current', parseInt(item.dataset.day, 10) === currentDay);
        });
        ticking = false;
    }
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(refreshCurrent);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    refreshProgress();
    setTimeout(refreshCurrent, 100);

    // 6. Prev / Next lesson navigation
    lessons.forEach((lesson, idx) => {
        const day = parseInt(lesson.dataset.lesson);
        const body = lesson.querySelector('.tpl-lbody');
        if (!body) return;
        const nav = document.createElement('div');
        nav.style.cssText = 'display:flex;justify-content:space-between;gap:10px;margin-top:18px;padding-top:16px;border-top:1px dashed rgba(255,255,255,0.1);flex-wrap:wrap;';
        const prev = idx > 0 ? lessons[idx - 1] : null;
        const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
        const mk = (target, label, align) => {
            if (!target) return '<span></span>';
            const d = target.querySelector('.tpl-lhead h2')?.textContent || '';
            return `<a href="#${target.id}" style="flex:1;min-width:180px;text-align:${align};padding:10px 14px;border:1px solid rgba(255,255,255,0.08);border-radius:10px;text-decoration:none;color:var(--text-secondary);font-size:13px;transition:border-color .2s;" onmouseover="this.style.borderColor='rgba(0,212,255,0.4)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.08)'"><span style="display:block;font-size:11px;color:var(--text-muted);margin-bottom:3px;">${label}</span>${d}</a>`;
        };
        nav.innerHTML = mk(prev, '← 上一课', 'left') + mk(next, '下一课 →', 'right');
        body.appendChild(nav);
        void day;
    });

    // 7. Search filter
    const bar = document.querySelector('.tpl-progress');
    if (bar) {
        const wrap = document.createElement('input');
        wrap.type = 'search';
        wrap.placeholder = document.body.dataset.page === 'tutorial'
            ? '搜索课程 / 关键词（如 volatile、PWM、DMA）'
            : '搜索课程 / 关键词（如 面包板、电压、LED）';
        wrap.setAttribute('aria-label', '搜索教程');
        wrap.style.cssText = 'width:100%;margin:-16px 0 24px;padding:11px 16px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.3);color:var(--text-primary);font-size:13px;outline:none;';
        bar.insertAdjacentElement('afterend', wrap);
        const live = document.createElement('p');
        live.setAttribute('aria-live', 'polite');
        live.setAttribute('data-role', '搜索结果播报');
        live.style.cssText = 'margin:-14px 0 20px;font-size:12.5px;color:var(--text-muted, #8b9bb0);';
        wrap.insertAdjacentElement('afterend', live);
        wrap.addEventListener('focus', () => wrap.style.borderColor = 'rgba(0,212,255,0.5)');
        wrap.addEventListener('blur', () => wrap.style.borderColor = 'rgba(255,255,255,0.1)');
        wrap.addEventListener('input', () => {
            const q = wrap.value.trim().toLowerCase();
            lessons.forEach(lesson => {
                const hit = !q || lesson.textContent.toLowerCase().includes(q);
                lesson.style.display = hit ? '' : 'none';
            });
            document.querySelectorAll('.tpl-tl-item').forEach((item, i) => {
                const lesson = lessons[i];
                item.style.opacity = (!q || lesson.style.display !== 'none') ? '1' : '0.3';
            });
            const shown = lessons.filter(l => l.style.display !== 'none').length;
            live.textContent = q ? ('匹配 ' + shown + ' / ' + lessons.length + ' 课') : ('共 ' + lessons.length + ' 课');
        });
        live.textContent = '共 ' + lessons.length + ' 课';
    }
    // 8. 视频映射只属于单片机 15 天教程，其他使用勾选进度的页面不要套用。
    if (document.body.dataset.page !== 'tutorial') return;

    // Attach recommended video link per lesson
    const videoMap = {
        0:  { t: '江协科技 2-1 软件安装 / 2-2 新建工程', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 3 },
        1:  { t: '江协科技 3-1 GPIO输出 / 3-2 LED闪烁', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 5 },
        2:  { t: '正点原子 · 嵌入式 C 语言', u: 'https://www.bilibili.com/video/BV1vkhQzeEzD', bvid: 'BV1vkhQzeEzD', page: 1 },
        3:  { t: '江协科技 3-3 GPIO输入', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 7 },
        4:  { t: '江协科技 定时器 / PWM（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        5:  { t: '江协科技 串口篇（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        6:  { t: '江协科技 I2C / OLED 篇（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        7:  { t: '江协科技 ADC 篇（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        8:  { t: '江协科技 中断 / EXTI 篇（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        9:  { t: '江协科技 DMA 篇（在选集里找）', u: 'https://www.bilibili.com/video/BV1th411z7sn', bvid: 'BV1th411z7sn', page: 1 },
        10: { t: 'FreeRTOS 零基础教程（全 66 集）', u: 'https://www.bilibili.com/video/BV1wpnm6xEmG', bvid: 'BV1wpnm6xEmG', page: 1 },
        11: { t: 'FreeRTOS 零基础教程（全 66 集）', u: 'https://www.bilibili.com/video/BV1wpnm6xEmG', bvid: 'BV1wpnm6xEmG', page: 1 },
        12: { t: '野火 F103 · 低功耗章节', u: 'https://www.bilibili.com/video/BV18X4y1M763', bvid: 'BV18X4y1M763', page: 1 },
        13: { t: '野火 F103 · IAP / Bootloader 章节', u: 'https://www.bilibili.com/video/BV18X4y1M763', bvid: 'BV18X4y1M763', page: 1 },
        14: { t: 'STM32 HAL 智能小车实战', u: 'https://www.bilibili.com/video/BV1YFT96tE3a', bvid: 'BV1YFT96tE3a', page: 1 }
    };
    lessons.forEach(lesson => {
        const day = parseInt(lesson.dataset.lesson);
        const v = videoMap[day];
        const head = lesson.querySelector('.tpl-lhead');
        if (!v || !head) return;
        const a = document.createElement('a');
        a.href = v.u;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = '📺 弹窗播放（B站源）：' + v.t;
        a.style.cssText = 'display:inline-block;margin-top:8px;font-size:12.5px;color:var(--accent-primary);text-decoration:none;background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.25);padding:5px 12px;border-radius:20px;';
        if (v.bvid) {
            a.setAttribute('data-bvid', v.bvid);
            a.setAttribute('data-page', v.page || 1);
            a.setAttribute('data-title', v.t);
        } else {
            a.textContent = '📺 配套视频：' + v.t;
        }
        head.appendChild(a);
    });
})();
