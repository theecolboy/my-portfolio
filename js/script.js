// ===== DOM ELEMENTS =====
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');

// ===== THEME MANAGEMENT =====
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
};

const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
};

const updateThemeIcon = (theme) => {
    if (themeToggle) {
        themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }
};

// ===== MOBILE MENU =====
const toggleMenu = () => {
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
};

const closeMenu = () => {
    if (navMenu) {
        navMenu.classList.remove('active');
    }
};

// ===== SCROLL TO TOP =====
const handleScrollTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// ===== ACTIVE NAVIGATION =====
const setActiveNav = () => {
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.endsWith(href)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

// ===== SCROLL TO TOP BUTTON VISIBILITY =====
const toggleScrollTopBtn = () => {
    if (scrollTopBtn) {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
};

// ===== FORM VALIDATION =====
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    if (!phone) return true;
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.length >= 10;
};

const handleFormSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const phone = formData.get('phone').trim();
    const subject = formData.get('subject');
    const message = formData.get('message').trim();

    let errors = [];

    if (!name) errors.push('Name is required');
    if (!email) {
        errors.push('Email is required');
    } else if (!validateEmail(email)) {
        errors.push('Please enter a valid email');
    }
    if (phone && !validatePhone(phone)) {
        errors.push('Please enter a valid phone number');
    }
    if (!subject) errors.push('Please select a subject');
    if (!message) {
        errors.push('Message is required');
    } else if (message.length < 50) {
        errors.push('Message must be at least 50 characters');
    }

    if (errors.length > 0) {
        alert(errors.join('\n'));
        return;
    }

    // Success message
    alert('Thank you for your message! I\'ll get back to you soon.');
    form.reset();
};

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const initScrollAnimations = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
};

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initTheme();

    // Theme toggle event
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Scroll to top button
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', handleScrollTop);
        window.addEventListener('scroll', toggleScrollTopBtn);
    }

    // Set active navigation
    setActiveNav();

    // Initialize smooth scrolling
    initSmoothScroll();

    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Scroll animations
    initScrollAnimations();
});

// ===== SERVICE WORKER REGISTRATION (optional for PWA) =====
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {
        // Service worker registration failed, but that's okay
    });
}
