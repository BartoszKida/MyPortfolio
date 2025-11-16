// ===================================
// OPTIMIZED ANIMATIONS
// ===================================

// ===================================
// SKILL PROGRESS BARS (OPTIMIZED)
// ===================================

const progressBars = document.querySelectorAll('.progress-bar');
let progressAnimated = false;

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !progressAnimated) {
            const progressBar = entry.target;
            const targetProgress = progressBar.getAttribute('data-progress');
            
            requestAnimationFrame(() => {
                progressBar.style.width = targetProgress + '%';
            });
            
            progressObserver.unobserve(progressBar);
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px'
});

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

// ===================================
// SCROLL TO TOP BUTTON (OPTIMIZED)
// ===================================

const scrollTopBtn = document.getElementById('scroll-top');
let scrollTopVisible = false;

function toggleScrollTopBtn() {
    const shouldShow = window.pageYOffset > 500;
    
    if (shouldShow && !scrollTopVisible) {
        scrollTopBtn.classList.add('visible');
        scrollTopVisible = true;
    } else if (!shouldShow && scrollTopVisible) {
        scrollTopBtn.classList.remove('visible');
        scrollTopVisible = false;
    }
}

let scrollTopTicking = false;

window.addEventListener('scroll', () => {
    if (!scrollTopTicking) {
        window.requestAnimationFrame(() => {
            toggleScrollTopBtn();
            scrollTopTicking = false;
        });
        scrollTopTicking = true;
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// TYPING EFFECT (OPTIMIZED)
// ===================================

const typingText = document.querySelector('.typing-text');
if (typingText) {
    const text = 'Professional Web Developer';
    typingText.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    }
    
    setTimeout(typeWriter, 300);
}

// ===================================
// REDUCED PARALLAX (LIGHTER VERSION)
// ===================================

let lastScrollY = 0;
let parallaxTicking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    
    const heroCode = document.querySelector('.hero-code');
    if (heroCode && scrolled < 1000) {
        heroCode.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
    
    lastScrollY = scrolled;
    parallaxTicking = false;
}

window.addEventListener('scroll', () => {
    if (!parallaxTicking && !document.body.classList.contains('tab-inactive')) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
});

// ===================================
// SMOOTH REVEAL FOR SECTIONS (OPTIMIZED)
// ===================================

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            sectionObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// ===================================
// PAGE LOAD ANIMATION (OPTIMIZED)
// ===================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    const heroContent = document.querySelector('.hero-content');
    const heroCode = document.querySelector('.hero-code');
    
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 0.8s ease-out';
    }
    if (heroCode) {
        heroCode.style.animation = 'fadeInUp 0.8s ease-out 0.2s both';
    }
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';

// ===================================
// REMOVE HEAVY ANIMATIONS ON MOBILE
// ===================================

function isMobile() {
    return window.innerWidth <= 768;
}

if (isMobile()) {
    const heroCode = document.querySelector('.hero-code');
    if (heroCode) {
        heroCode.style.transform = 'none';
    }
}

// ===================================
// PERFORMANCE MONITORING
// ===================================

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
            }, 0);
        });
    }
}

// ===================================
// CLEANUP ON PAGE UNLOAD
// ===================================

window.addEventListener('beforeunload', () => {
    if (typeof progressObserver !== 'undefined') {
        progressObserver.disconnect();
    }
    if (typeof sectionObserver !== 'undefined') {
        sectionObserver.disconnect();
    }
});