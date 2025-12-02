// Repaired Core JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Repaired Core 已載入');
    
    // 平滑滾動效果
    const links = document.querySelectorAll('nav a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 添加淡入放大效果
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'scale(0.95)';
        section.style.transition = 'opacity 0.5s, transform 0.5s';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'scale(1)';
        }, index * 200);
    });
    
    // 添加簡單的滑鼠互動效果
    const mainElement = document.querySelector('main');
    if (mainElement) {
        mainElement.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            this.style.background = `rgba(255, 255, 255, ${0.95 + x * 0.05})`;
        });
    }
    
    // 歡迎訊息
    setTimeout(() => {
        console.log('歡迎來到修復核心 - 希望之地');
    }, 1000);
});
