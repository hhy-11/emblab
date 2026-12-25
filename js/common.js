/* ============================================
   EmbLab - Common Components (Nav + Footer)
   Each page calls initLayout() at the end of DOMContentLoaded
   ============================================ */

function initLayout() {
    const navActive = document.body.dataset.page || '';
    const navHTML = `
<nav class="navbar">
  <div class="nav-inner">
    <div class="nav-brand">
        <a href="index.html" style="text-decoration:none;color:inherit;display:flex;gap:10px;align-items:center;">
            <span class="logo-icon">⚡</span>
            <span class="logo-text">EmbLab</span>
        </a>
    </div>
    <div class="nav-links" id="navLinks">
        <a href="index.html" class="nav-link ${navActive==='home'?'active':''}">首页</a>
        <a href="tracks.html" class="nav-link ${navActive==='tracks'?'active':''}">🧭 方向</a>
        <a href="roadmap.html" class="nav-link ${navActive==='roadmap'?'active':''}">🗺️ 路线</a>
        <a href="tutorial.html" class="nav-link ${navActive==='tutorial'?'active':''}">🎯 跟我学</a>
        <a href="hardware.html" class="nav-link ${navActive==='hardware'?'active':''}">硬件</a>
        <a href="protocols.html" class="nav-link ${navActive==='protocols'?'active':''}">协议</a>
        <a href="drivers.html" class="nav-link ${navActive==='drivers'?'active':''}">驱动</a>
        <a href="linux.html" class="nav-link ${navActive==='linux'?'active':''}">嵌入式Linux</a>
        <a href="courses.html" class="nav-link ${navActive==='courses'?'active':''}">编程与架构</a>
        <a href="nic.html" class="nav-link ${navActive==='nic'?'active':''}">网卡</a>
        <a href="videos.html" class="nav-link ${navActive==='videos'?'active':''}">📺 视频课</a>
        <a href="projects.html" class="nav-link ${navActive==='projects'?'active':''}">项目</a>
        <a href="tools.html" class="nav-link ${navActive==='tools'?'active':''}">🧮 工具箱</a>
        <a href="resources.html" class="nav-link ${navActive==='resources'?'active':''}">资源</a>
    </div>
    <button class="nav-toggle" id="navToggle" aria-label="菜单" aria-expanded="false" aria-controls="navLinks">☰</button>
  </div>
</nav>`;

    const footerHTML = `
<footer class="footer">
    <div class="container">
        <div class="footer-content">
            <div class="footer-brand">
                <span class="logo-icon">⚡</span>
                <span class="logo-text">EmbLab</span>
                <p>让每个人都能系统地学习嵌入式开发</p>
            </div>
            <div class="footer-col">
                <h4>核心知识</h4>
                <a href="tracks.html">方向路线图（4 条终点）</a>
                <a href="roadmap.html">7 阶段学习路线</a>
                <a href="courses.html">编程与架构</a>
                <a href="courses.html#rtos">RTOS</a>
                <a href="hardware-start.html">硬件零基础</a>
                <a href="hardware.html">硬件模块</a>
                <a href="protocols.html">通信协议</a>
            </div>
            <div class="footer-col">
                <h4>进阶</h4>
                <a href="drivers.html">外设驱动</a>
                <a href="linux.html">嵌入式Linux</a>
                <a href="videos.html">视频课程</a>
                <a href="tools.html">计算工具箱</a>
                <a href="roadmap.html">学习路线图</a>
                <a href="tutorial.html">跟我学教程</a>
            </div>
            <div class="footer-col">
                <h4>实战</h4>
                <a href="projects.html">项目</a>
                <a href="resources.html">资源工具</a>
            </div>
        </div>
        <div class="footer-bottom">
            <p>Built with ❤️ · EmbLab © 2026 · 内容仅供学习参考</p>
        </div>
    </div>
</footer>`;

    // Inject
    document.body.insertAdjacentHTML('afterbegin', navHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);
    var currentNav = document.querySelector('.nav-link.active');
    if (currentNav) currentNav.setAttribute('aria-current', 'page');

    // 移动端菜单的交互统一由 main.js 的 initNavigation() 绑定，
    // 这里不要再次 toggle，否则两次取反会互相抵消。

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
}
