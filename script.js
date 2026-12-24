// 显示部署时间
const deployTimeEl = document.getElementById('deployTime');
const now = new Date();
deployTimeEl.textContent = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
});

// 交互按钮演示
const clickDemo = document.getElementById('clickDemo');
let clickCount = 0;

clickDemo.addEventListener('click', function(e) {
    e.preventDefault();
    clickCount++;
    
    if (clickCount === 1) {
        clickDemo.textContent = '🎉 不错！再点我';
    } else if (clickCount === 2) {
        clickDemo.textContent = '✨ 你很活跃！再来';
    } else if (clickCount === 3) {
        clickDemo.textContent = '🚀 部署成功了！';
        clickDemo.classList.remove('btn-secondary');
        clickDemo.classList.add('btn-primary');
    } else {
        const emojis = ['🎊', '🌟', '💫', '🎯', '🏆'];
        clickDemo.textContent = emojis[Math.floor(Math.random() * emojis.length)] + ' 共点击 ' + clickCount + ' 次';
    }
    
    // 添加视觉反馈
    clickDemo.style.transform = 'scale(0.95)';
    setTimeout(() => {
        clickDemo.style.transform = '';
    }, 100);
});

// 页面加载完成动画
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.feature-card, .info');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});
