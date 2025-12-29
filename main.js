/**
 * Portfolio Main JavaScript
 * Dynamic content rendering, animations, and interactivity
 * Author: Purushotham L N
 */

// ========== DOM Content Loaded ==========
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavigation();
    initTypingEffect();
    renderProjects();
    renderExperience();
    renderSkills();
    renderContact();
    initScrollAnimations();
    initParallax();
});

// ========== Loader ==========
function initLoader() {
    const loader = document.getElementById('loader');

    // Hide loader after content loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
                document.body.classList.add('loaded');
                // Trigger entrance animations
                animateHeroElements();
            }, 500);
        }, 1500);
    });
}

// ========== Navigation ==========
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active link
        updateActiveNavLink();
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ========== Typing Effect ==========
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const texts = PERSONAL_INFO.typingTexts;
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Add cursor blink effect
        typingElement.classList.add('typing');

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // Pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// ========== Hero Animations ==========
function animateHeroElements() {
    const heroElements = document.querySelectorAll('.hero-animate');

    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('animate-in');
        }, index * 150);
    });
}

// ========== Render Projects ==========
function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    const featuredProjects = PROJECTS.filter(p => p.featured);

    featuredProjects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card scroll-reveal';
        projectCard.style.animationDelay = `${index * 0.1}s`;

        projectCard.innerHTML = `
            <div class="project-image">
                <div class="project-placeholder">
                    <i class="fas fa-code"></i>
                </div>
                <div class="project-overlay">
                    <a href="${project.liveLink}" class="project-link" target="_blank" rel="noopener">
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                    <a href="${project.githubLink}" class="project-link" target="_blank" rel="noopener">
                        <i class="fab fa-github"></i>
                    </a>
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// ========== Render Experience Timeline ==========
function renderExperience() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    EXPERIENCE.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'} scroll-reveal`;
        timelineItem.style.animationDelay = `${index * 0.2}s`;

        timelineItem.innerHTML = `
            <div class="timeline-icon">
                <i class="${exp.icon}"></i>
            </div>
            <div class="timeline-content">
                <span class="timeline-date">${exp.period}</span>
                <h3 class="timeline-title">${exp.title}</h3>
                <h4 class="timeline-org">${exp.organization}</h4>
                <p class="timeline-location">${exp.location}</p>
                <p class="timeline-desc">${exp.description}</p>
            </div>
        `;

        timeline.appendChild(timelineItem);
    });
}

// ========== Render Skills ==========
function renderSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid) return;

    SKILLS.forEach((skill, index) => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card scroll-reveal';
        skillCard.style.animationDelay = `${index * 0.1}s`;

        skillCard.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <h4 class="skill-name">${skill.name}</h4>
            <div class="skill-bar">
                <div class="skill-progress" data-level="${skill.level}"></div>
            </div>
            <span class="skill-level">${skill.level}%</span>
        `;

        skillsGrid.appendChild(skillCard);
    });

    // Animate skill bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const level = bar.getAttribute('data-level');
                    bar.style.width = level + '%';
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(skillsGrid);
}

// ========== Render Contact ==========
function renderContact() {
    const contactInfo = document.getElementById('contact-info');
    if (!contactInfo) return;

    contactInfo.innerHTML = `
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <div class="contact-text">
                <span class="contact-label">Email</span>
                <a href="mailto:${CONTACT.email}" class="contact-value">${CONTACT.email}</a>
            </div>
        </div>
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-phone"></i>
            </div>
            <div class="contact-text">
                <span class="contact-label">Phone</span>
                <a href="tel:${CONTACT.phone}" class="contact-value">${CONTACT.phone}</a>
            </div>
        </div>
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
            </div>
            <div class="contact-text">
                <span class="contact-label">Location</span>
                <span class="contact-value">${CONTACT.location}</span>
            </div>
        </div>
    `;

    // Render social links
    const socialLinks = document.getElementById('social-links');
    if (socialLinks) {
        socialLinks.innerHTML = `
            <a href="${CONTACT.social.linkedin}" class="social-link" target="_blank" rel="noopener" aria-label="LinkedIn">
                <i class="fab fa-linkedin-in"></i>
            </a>
            <a href="${CONTACT.social.github}" class="social-link" target="_blank" rel="noopener" aria-label="GitHub">
                <i class="fab fa-github"></i>
            </a>
            <a href="${CONTACT.social.twitter}" class="social-link" target="_blank" rel="noopener" aria-label="Twitter">
                <i class="fab fa-twitter"></i>
            </a>
            <a href="${CONTACT.social.instagram}" class="social-link" target="_blank" rel="noopener" aria-label="Instagram">
                <i class="fab fa-instagram"></i>
            </a>
        `;
    }
}

// ========== Scroll Reveal Animations ==========
function initScrollAnimations() {
    const scrollElements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollElements.forEach(el => observer.observe(el));

    // Also observe section titles
    document.querySelectorAll('.section-title').forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// ========== Parallax Effect ==========
function initParallax() {
    const heroSection = document.querySelector('.hero');
    const floatingElements = document.querySelectorAll('.floating');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Parallax for hero background
        if (heroSection) {
            heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }

        // Floating elements parallax
        floatingElements.forEach((el, index) => {
            const speed = (index + 1) * 0.1;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Mouse move parallax for hero
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        document.querySelectorAll('.hero-parallax').forEach((el, index) => {
            const speed = (index + 1) * 20;
            el.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
        });
    });
}

// ========== Contact Form (if needed) ==========
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.email || !data.message) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            showToast('Message sent successfully!', 'success');
            form.reset();
            submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            submitBtn.disabled = false;
        }, 2000);
    });
}

// ========== Toast Notifications ==========
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ========== Utility: Debounce ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== Console Easter Egg ==========
console.log('%c👋 Hello Developer!', 'font-size: 24px; font-weight: bold; color: #7c3aed;');
console.log('%c🚀 Welcome to Purushotham\'s Portfolio', 'font-size: 14px; color: #a855f7;');
console.log('%c📧 Contact: purshupatelln@gmail.com', 'font-size: 12px; color: #c084fc;');
