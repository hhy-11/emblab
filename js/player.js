/* EmbLab 站内视频播放器
 * 用法：任意元素加 data-bvid="BVxxxx"（或 data-aid="123"）+ data-page="1" + data-title="..."
 * 可选 data-href 作为「在B站打开」兜底地址。
 * 也可直接调用 window.openVideo({bvid, aid, page, title, href})
 */
(function () {
    if (window.__embPlayerReady) return;
    window.__embPlayerReady = true;

    var style = document.createElement('style');
    style.textContent = [
        '.vp-mask{position:fixed;inset:0;background:rgba(3,6,15,.86);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;z-index:9999;padding:16px;}',
        '.vp-mask.on{display:flex;}',
        '.vp-box{width:min(96vw,1040px);background:#0a0f1c;border:1px solid rgba(0,212,255,.28);border-radius:14px;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,.65);}',
        '.vp-head{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.07);}',
        '.vp-title{flex:1;font-size:13.5px;color:#e6f1ff;font-weight:600;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
        '.vp-link{font-size:12px;color:#7fe7ff;text-decoration:none;border:1px solid rgba(0,212,255,.3);border-radius:6px;padding:4px 9px;white-space:nowrap;}',
        '.vp-link:hover{background:rgba(0,212,255,.1);}',
        '.vp-close{background:none;border:none;color:#8aa0b8;font-size:22px;line-height:1;cursor:pointer;padding:0 4px;}',
        '.vp-close:hover{color:#fff;}',
        '.vp-stage{position:relative;width:100%;aspect-ratio:16/9;background:#000;}',
        '.vp-stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;}',
        '.vp-foot{padding:8px 14px;font-size:11.5px;color:#6b7c93;line-height:1.5;}',
        '@media (max-width:600px){.vp-head{padding:8px 10px;}.vp-title{font-size:12px;}.vp-foot{display:none;}}'
    ].join('\n');
    document.head.appendChild(style);

    var mask = document.createElement('div');
    mask.className = 'vp-mask';
    mask.innerHTML =
        '<div class="vp-box" role="dialog" aria-modal="true" aria-label="视频播放">' +
        '<div class="vp-head">' +
        '<div class="vp-title" id="vpTitle">视频</div>' +
        '<a class="vp-link" id="vpOut" href="#" target="_blank" rel="noopener">在 B 站打开 ↗</a>' +
        '<button class="vp-close" id="vpClose" aria-label="关闭">✕</button>' +
        '</div>' +
        '<div class="vp-stage" id="vpStage"></div>' +
        '<div class="vp-foot">视频来自哔哩哔哩。若提示无法播放，通常是 UP 主关闭了站外播放，请点右上角「在 B 站打开」。</div>' +
        '</div>';
    document.body.appendChild(mask);

    var stage = mask.querySelector('#vpStage');
    var titleEl = mask.querySelector('#vpTitle');
    var outEl = mask.querySelector('#vpOut');
    var closeBtn = mask.querySelector('#vpClose');
    var lastFocused = null;

    function srcOf(o) {
        var page = o.page || 1;
        var base = 'https://player.bilibili.com/player.html?autoplay=0&danmaku=0&high_quality=1&as_wide=1';
        if (o.bvid) return base + '&bvid=' + encodeURIComponent(o.bvid) + '&page=' + page;
        if (o.aid) return base + '&aid=' + encodeURIComponent(o.aid) + '&page=' + page;
        return '';
    }

    function openVideo(o) {
        if (!o || (!o.bvid && !o.aid)) return;
        titleEl.textContent = o.title || '视频';
        outEl.href = o.href || (o.bvid ? 'https://www.bilibili.com/video/' + o.bvid : 'https://www.bilibili.com/video/av' + o.aid);
        stage.innerHTML = '';
        var f = document.createElement('iframe');
        f.src = srcOf(o);
        f.allowFullscreen = true;
        f.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
        f.setAttribute('scrolling', 'no');
        f.setAttribute('frameborder', '0');
        stage.appendChild(f);
        lastFocused = document.activeElement;
        mask.classList.add('on');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closeVideo() {
        mask.classList.remove('on');
        stage.innerHTML = '';
        document.body.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    window.openVideo = openVideo;

    document.addEventListener('click', function (e) {
        var trigger = e.target.closest ? e.target.closest('[data-bvid],[data-aid]') : null;
        if (trigger) {
            e.preventDefault();
            openVideo({
                bvid: trigger.getAttribute('data-bvid'),
                aid: trigger.getAttribute('data-aid'),
                page: trigger.getAttribute('data-page'),
                title: trigger.getAttribute('data-title'),
                href: trigger.getAttribute('data-href') || trigger.getAttribute('href')
            });
            return;
        }
        if (e.target === mask || (e.target.id && e.target.id === 'vpClose')) closeVideo();
    });

    document.addEventListener('keydown', function (e) {
        if (!mask.classList.contains('on')) return;
        if (e.key === 'Escape') { closeVideo(); return; }
        // 简单的焦点捕获：Tab 只在弹窗内的按钮/链接间循环
        if (e.key === 'Tab') {
            var focusables = mask.querySelectorAll('button, a[href], iframe');
            if (!focusables.length) return;
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });
})();
