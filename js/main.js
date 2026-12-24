/* ============================================
   EmbLab v2 - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCounter();
    initTabs();
    initScrollReveal();
    initCopyCode();
});

/* ---- Navigation ---- */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // 移动端展开/收起只在这里绑定一次（common.js 不再重复绑定）
    navToggle?.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = navLinks?.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.forEach(link => link.addEventListener('click', () => {
        navLinks?.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('click', (e) => {
        if (!navLinks?.classList.contains('open')) return;
        if (!navLinks.contains(e.target) && !navToggle?.contains(e.target)) {
            navLinks.classList.remove('open');
            navToggle?.setAttribute('aria-expanded', 'false');
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks?.classList.contains('open')) {
            navLinks.classList.remove('open');
            navToggle?.setAttribute('aria-expanded', 'false');
            navToggle?.focus();
        }
    });

    // 仅当导航里存在“页内锚点”时才做滚动高亮；
    // 独立页面的 .html 导航项保留 common.js 按 body[data-page] 设置的 active。
    const hashLinks = Array.from(links).filter(l => (l.getAttribute('href') || '').startsWith('#'));
    if (hashLinks.length === 0) return;
    const sections = Array.from(document.querySelectorAll('section[id]'));
    let ticking = false;
    const updateActive = () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 120) current = section.id;
        });
        hashLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(updateActive);
    }, { passive: true });
    updateActive();
}

/* ---- Counter Animation ---- */
function initCounter() {
    const counters = document.querySelectorAll('.stat-num');
    if (!counters.length) return;
    const duration = 1200;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    counters.forEach(el => {
        const raw = String(el.dataset.count != null ? el.dataset.count : el.textContent).trim();
        const m = raw.match(/-?\d+(?:\.\d+)?/);
        const target = m ? parseFloat(m[0]) : 0;
        const suffix = el.dataset.suffix != null
            ? el.dataset.suffix
            : raw.replace(/^\s*-?\d+(?:\.\d+)?\s*/, '');
        const decimals = m && m[0].includes('.') ? 1 : 0;
        const format = v => v.toFixed(decimals).replace(/\.0$/, '') + suffix;
        const finalText = format(target);

        if (reduceMotion || !('IntersectionObserver' in window)) {
            el.textContent = finalText;
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                observer.unobserve(el);
                const start = performance.now();
                const update = now => {
                    const progress = Math.min((now - start) / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 3);
                    el.textContent = format(target * ease);
                    if (progress < 1) requestAnimationFrame(update);
                    else el.textContent = finalText;
                };
                requestAnimationFrame(update);
            });
        }, { threshold: 0.5 });
        observer.observe(el);
    });
}

/* ---- Tabs ---- */
function initTabs() {
    const tabNavs = document.querySelectorAll('.tab-nav');
    tabNavs.forEach(nav => {
        nav.addEventListener('click', e => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            const tabId = btn.dataset.tab;
            const parent = nav.parentElement;
            nav.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            parent.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            const pane = document.getElementById('tab-' + tabId);
            pane?.classList.add('active');
        });
    });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.path-card, .hw-chip, .proto-card, .project-card, .info-card, .code-block, ' +
        '.kn-card, .concept-item, .driver-card, .debug-card, .res-card, .iv-item, .stack-box, .pcb-rule, .rtos-row'
    );
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, (i % 5) * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    elements.forEach(el => observer.observe(el));
}

/* ---- Code Copy ---- */
function initCopyCode() {
    document.querySelectorAll('.code-header').forEach(header => {
        header.style.cursor = 'pointer';
        header.title = '点击复制代码';
        header.addEventListener('click', () => {
            const pre = header.parentElement.querySelector('pre');
            if (!pre) return;
            copyText(pre.textContent, header);
        });
    });

    // Tutorial code blocks: inject a copy button at the corner
    document.querySelectorAll('.tpl-code').forEach(block => {
        const pre = block.querySelector('pre');
        if (!pre) return;
        block.style.position = 'relative';
        const btn = document.createElement('button');
        btn.textContent = '复制';
        btn.style.cssText = 'position:absolute;top:8px;right:8px;padding:3px 10px;font-size:11px;border-radius:6px;background:rgba(0,212,255,0.15);border:1px solid rgba(0,212,255,0.35);color:#00d4ff;cursor:pointer;opacity:0.75;transition:opacity .2s;';
        btn.addEventListener('mouseenter', () => btn.style.opacity = '1');
        btn.addEventListener('mouseleave', () => btn.style.opacity = '0.75');
        btn.addEventListener('click', () => copyText(pre.textContent, btn));
        block.appendChild(btn);
    });
}

function copyText(text, el) {
    const orig = el.textContent;
    const done = () => {
        el.textContent = '✓ 已复制';
        setTimeout(() => { el.textContent = orig; }, 1500);
    };
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
        fallbackCopy(text, done);
    }
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
}
