// ===================================
// OPTIMIZED PORTFOLIO SCRIPT
// ===================================

// ===================================
// NAVIGATION
// ===================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle mobile menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Navbar scroll effect (throttled)
let lastScrollTop = 0;
let ticking = false;

function updateNavbar() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
    }
});

// Active link on scroll (optimized)
const sections = document.querySelectorAll('section[id]');
let activeSection = null;

function scrollActive() {
    const scrollY = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (activeSection !== sectionId) {
                navLinks.forEach(l => l.classList.remove('active'));
                if (link) link.classList.add('active');
                activeSection = sectionId;
            }
        }
    });
}

// Throttled scroll active
let scrollTicking = false;

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(() => {
            scrollActive();
            scrollTicking = false;
        });
        scrollTicking = true;
    }
});

// ===================================
// PROJECTS DATA & RENDERING
// ===================================

const projects = [
    {
        title: "Task Manager App",
        description: "A fully functional to-do application with local storage, drag & drop, and priority levels",
        tech: ["JavaScript", "CSS3", "LocalStorage"],
        link: "projects/todo-app/index.html",
        gradient: "gradient-bg-1"
    },
    {
        title: "Weather Dashboard",
        description: "Real-time weather application with city validation and beautiful UI",
        tech: ["JavaScript", "CSS3", "Autocomplete"],
        link: "projects/weather-app/index.html",
        gradient: "gradient-bg-2"
    },
    {
        title: "Advanced Calculator",
        description: "Scientific calculator with history and keyboard support",
        tech: ["JavaScript", "CSS Grid", "LocalStorage"],
        link: "projects/calculator/index.html",
        gradient: "gradient-bg-3"
    }
];

function getProjectIcon(title) {
    const icons = {
        "Task Manager App": '<circle cx="50" cy="35" r="15" stroke="white" stroke-width="3" fill="none"/><path d="M35 60C35 52 42 47 50 47C58 47 65 52 65 60" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M30 75C30 65 38 58 50 58C62 58 70 65 70 75" stroke="white" stroke-width="3" stroke-linecap="round"/>',
        "Weather Dashboard": '<circle cx="50" cy="40" r="18" stroke="white" stroke-width="3"/><path d="M50 58V75M40 75H60" stroke="white" stroke-width="3" stroke-linecap="round"/><path d="M35 32L50 22L65 32" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
        "Advanced Calculator": '<rect x="20" y="25" width="60" height="50" rx="5" stroke="white" stroke-width="3"/><line x1="30" y1="40" x2="70" y2="40" stroke="white" stroke-width="2"/><line x1="30" y1="50" x2="70" y2="50" stroke="white" stroke-width="2"/><line x1="30" y1="60" x2="55" y2="60" stroke="white" stroke-width="2"/>'
    };
    return icons[title] || icons["Task Manager App"];
}

// Render projects
function renderProjects() {
    const projectsContainer = document.getElementById('projects-container');
    
    if (!projectsContainer) {
        console.error('❌ Projects container not found!');
        return;
    }
    
    const projectsHTML = projects.map(project => `
        <div class="project-card">
            <a href="${project.link}" class="project-image ${project.gradient}">
                <svg class="project-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    ${getProjectIcon(project.title)}
                </svg>
            </a>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
                <a href="${project.link}" class="project-link">
                    <span>Try Live Demo</span>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </a>
            </div>
        </div>
    `).join('');
    
    projectsContainer.innerHTML = projectsHTML;
    
    console.log('✅ Projects rendered successfully!', projects.length, 'projects loaded');
}

// Multiple rendering attempts to ensure projects load
renderProjects(); // Immediate render

// Render on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderProjects);
} else {
    renderProjects();
}

// Backup render after short delay
setTimeout(renderProjects, 100);

// Final backup after page fully loaded
window.addEventListener('load', renderProjects);

// ===================================
// INTERSECTION OBSERVER (OPTIMIZED)
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements on load
window.addEventListener('load', () => {
    const elementsToAnimate = document.querySelectorAll('.skill-card, .project-card, .highlight-item');
    elementsToAnimate.forEach(el => {
        fadeInObserver.observe(el);
    });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(formData.email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Create mailto link
        const mailtoLink = `mailto:bartoszkida1@gmail.com?subject=${encodeURIComponent('Portfolio Contact from ' + formData.name)}&body=${encodeURIComponent('Name: ' + formData.name + '\nEmail: ' + formData.email + '\n\nMessage:\n' + formData.message)}`;
        
        // Open default email client
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Opening your email client...', 'success');
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
        }, 1000);
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===================================
// NOTIFICATION SYSTEM (OPTIMIZED)
// ===================================

function showNotification(message, type = 'success') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'toast-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            display: flex;
            align-items: center;
            gap: 12px;
            max-width: 400px;
            font-size: 0.95rem;
        ">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${type === 'success' 
                    ? '<path d="M9 11l3 3L22 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" stroke-width="2"/>'
                    : '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
                }
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ===================================
// SMOOTH SCROLL (OPTIMIZED)
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log(
    '%c👋 Hello there!',
    'font-size: 20px; font-weight: bold; color: #6366f1; text-shadow: 2px 2px 4px rgba(99, 102, 241, 0.3);'
);
console.log(
    '%c💼 Interested in working together?',
    'font-size: 14px; color: #8b5cf6;'
);
console.log(
    '%c📧 bartoszkida1@gmail.com',
    'font-size: 12px; color: #10b981; font-weight: bold;'
);

// ===================================
// PAGE VISIBILITY API
// ===================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.classList.add('tab-inactive');
    } else {
        document.body.classList.remove('tab-inactive');
    }
});