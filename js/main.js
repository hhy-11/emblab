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
    const navBar = document.querySelector('.navbar');
    const links = navLinks ? navLinks.querySelectorAll('a') : [];
    const groups = navLinks ? Array.from(navLinks.querySelectorAll('.nav-group')) : [];
    let closeTimer = null;

    const isMobileNav = () => window.innerWidth <= 1100;
    const setToggleState = (open) => {
        if (!navToggle) return;
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
        navToggle.textContent = open ? '✕' : '☰';
    };
    const closeGroup = (g) => {
        g._hoverOpened = false;
        g.classList.remove('open');
        const b = g.querySelector('.nav-group-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
    };
    const closeAllGroups = () => groups.forEach(closeGroup);
    const openGroup = (g) => {
        groups.forEach(other => { if (other !== g) closeGroup(other); });
        g.classList.add('open');
        const b = g.querySelector('.nav-group-btn');
        if (b) b.setAttribute('aria-expanded', 'true');
    };
    const closeMobileMenu = () => {
        if (!navLinks) return;
        navLinks.classList.remove('open');
        setToggleState(false);
        closeAllGroups();
    };

    // 移动端菜单的展开/收起只在 main.js 绑定一次
    navToggle?.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = navLinks?.classList.toggle('open');
        setToggleState(!!open);
        closeAllGroups();
        if (open) {
            const cur = groups.find(g => g.classList.contains('is-active'));
            if (cur) openGroup(cur);
        }
    });

    groups.forEach(g => {
        const btn = g.querySelector('.nav-group-btn');
        const items = Array.from(g.querySelectorAll('.nav-sub-link'));

        btn?.addEventListener('click', (e) => {
            e.stopPropagation();
            clearTimeout(closeTimer);
            if (isMobileNav()) {
                if (g.classList.contains('open')) closeGroup(g);
                else openGroup(g);
                g._hoverOpened = false;
                return;
            }
            // 桌面端：若刚因鼠标移入而展开，点击按钮应保持展开（下一次点击再收起）
            if (g.classList.contains('open') && g._hoverOpened) {
                g._hoverOpened = false;
                return;
            }
            if (g.classList.contains('open')) closeGroup(g);
            else openGroup(g);
            g._hoverOpened = false;
        });

        g.addEventListener('mouseenter', () => {
            if (isMobileNav()) return;
            clearTimeout(closeTimer);
            if (!g.classList.contains('open')) {
                openGroup(g);
                g._hoverOpened = true;
            }
        });
        g.addEventListener('mouseleave', () => {
            if (isMobileNav()) return;
            clearTimeout(closeTimer);
            closeTimer = setTimeout(() => { closeGroup(g); g._hoverOpened = false; }, 180);
        });

        g.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' && e.target === btn && items.length) {
                e.preventDefault();
                openGroup(g);
                items[0].focus();
                requestAnimationFrame(() => { if (document.activeElement !== items[0]) items[0].focus(); });
            } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target && e.target.classList && e.target.classList.contains('nav-sub-link') && items.length) {
                e.preventDefault();
                const idx = items.indexOf(e.target);
                const next = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
                items[next].focus();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeGroup(g);
                btn?.focus();
            }
        });

        g.addEventListener('focusout', () => {
            setTimeout(() => {
                if (isMobileNav()) return;
                if (!g.contains(document.activeElement)) closeGroup(g);
            }, 0);
        });
    });

    links.forEach(link => link.addEventListener('click', () => {
        if (isMobileNav()) closeMobileMenu();
        else closeAllGroups();
    }));

    document.addEventListener('click', (e) => {
        if (navBar && !navBar.contains(e.target)) {
            if (navLinks?.classList.contains('open')) closeMobileMenu();
            else closeAllGroups();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (navLinks?.classList.contains('open')) {
            closeMobileMenu();
            navToggle?.focus();
        } else {
            closeAllGroups();
        }
    });
    let lastMobile = isMobileNav();
    window.addEventListener('resize', () => {
        const m = isMobileNav();
        if (m !== lastMobile) {
            lastMobile = m;
            closeMobileMenu();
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
        const btns = Array.from(nav.querySelectorAll('.tab-btn'));
        btns.forEach(b => {
            b.setAttribute('role', 'tab');
            b.id = b.id || 'tab-btn-' + b.dataset.tab;
            b.setAttribute('aria-controls', 'tab-' + b.dataset.tab);
            const on = b.classList.contains('active');
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.tabIndex = on ? 0 : -1;
            const pane = document.getElementById('tab-' + b.dataset.tab);
            if (pane) { pane.setAttribute('role', 'tabpanel'); pane.setAttribute('aria-labelledby', b.id); }
        });
        nav.setAttribute('role', 'tablist');
        nav.addEventListener('click', e => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            const tabId = btn.dataset.tab;
            const parent = nav.parentElement;
            nav.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1; });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            btn.tabIndex = 0;
            parent.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            const pane = document.getElementById('tab-' + tabId);
            pane?.classList.add('active');
        });
        nav.addEventListener('keydown', e => {
            const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
            if (!keys.includes(e.key)) return;
            let i = btns.indexOf(document.activeElement);
            if (i < 0) i = btns.findIndex(b => b.classList.contains('active'));
            if (i < 0) i = 0;
            if (e.key === 'ArrowLeft') i = (i - 1 + btns.length) % btns.length;
            else if (e.key === 'ArrowRight') i = (i + 1) % btns.length;
            else if (e.key === 'Home') i = 0;
            else i = btns.length - 1;
            e.preventDefault();
            btns[i].focus();
            btns[i].click();
        });
    });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = document.querySelectorAll(
        '.path-card, .hw-chip, .proto-card, .project-card, .info-card, .code-block, ' +
        '.kn-card, .concept-item, .driver-card, .debug-card, .res-card, .iv-item, .stack-box, .pcb-rule, .rtos-row'
    );
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; el.style.transition = ''; });
        return;
    }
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
            const code = pre.querySelector('code') || pre;
            copyText(code.innerText, header);
        });
    });
}

function copyText(text, el) {
    const done = (ok) => {
        const flag = document.createElement('span');
        flag.className = 'copy-flag';
        flag.style.cssText = 'margin-left:8px;font-size:12px;opacity:.9;';
        flag.textContent = ok ? '✓ 已复制' : '✗ 复制失败';
        el.appendChild(flag);
        setTimeout(() => flag.remove(), 1500);
    };
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => done(true)).catch(() => fallbackCopy(text, () => done(true)));
    } else {
        fallbackCopy(text, () => done(true));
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
