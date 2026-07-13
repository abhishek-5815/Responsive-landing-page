/**
 * SkillCraft — Landing Page Interactive JavaScript
 * 
 * Features:
 *   1. Scroll-based navbar styling (background, shadow, height)
 *   2. Active navigation link highlighting based on scroll position
 *   3. Mobile hamburger menu toggle
 *   4. Hero particle animation
 *   5. Scroll-reveal animations (IntersectionObserver)
 *   6. Animated stat counters
 *   7. Smooth-scroll with offset for fixed nav
 *   8. Contact form handling
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // ─────────────────────────────────────────────────
    // CACHE DOM ELEMENTS
    // ─────────────────────────────────────────────────
    const navbar        = document.getElementById('navbar');
    const hamburger     = document.getElementById('hamburger');
    const mobileMenu    = document.getElementById('mobile-menu');
    const navLinks      = document.querySelectorAll('.nav-link');
    const mobileLinks   = document.querySelectorAll('.mobile-link');
    const allLinks      = [...navLinks, ...mobileLinks];
    const sections      = document.querySelectorAll('section[id]');
    const heroParticles = document.getElementById('hero-particles');
    const contactForm   = document.getElementById('contact-form');
    const statNumbers   = document.querySelectorAll('.stat-number[data-target]');


    // ─────────────────────────────────────────────────
    // 1. SCROLL-BASED NAVBAR STYLING
    // ─────────────────────────────────────────────────
    let lastScroll = 0;
    const SCROLL_THRESHOLD = 60;

    function handleNavbarScroll() {
        const currentScroll = window.scrollY;

        if (currentScroll > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    // Throttle scroll handler for performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleNavbarScroll();
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });


    // ─────────────────────────────────────────────────
    // 2. ACTIVE NAVIGATION LINK HIGHLIGHTING
    // ─────────────────────────────────────────────────
    function updateActiveLink() {
        const scrollPos = window.scrollY + 120; // Offset for fixed nav

        sections.forEach(section => {
            const sectionTop    = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId     = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Update desktop links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
                // Update mobile links
                mobileLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }


    // ─────────────────────────────────────────────────
    // 3. MOBILE HAMBURGER MENU
    // ─────────────────────────────────────────────────
    function toggleMobileMenu() {
        const isOpen = mobileMenu.classList.contains('open');

        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');

        // Accessibility
        hamburger.setAttribute('aria-expanded', !isOpen);
        mobileMenu.setAttribute('aria-hidden', isOpen);

        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? '' : 'hidden';
    }

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // Close menu on mobile CTA click
    const mobileCta = document.getElementById('mobile-cta');
    if (mobileCta) {
        mobileCta.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    }

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            toggleMobileMenu();
        }
    });

    // Close mobile menu on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767 && mobileMenu.classList.contains('open')) {
            toggleMobileMenu();
        }
    });


    // ─────────────────────────────────────────────────
    // 4. HERO FLOATING PARTICLES
    // ─────────────────────────────────────────────────
    function createParticles() {
        if (!heroParticles) return;

        const count = window.innerWidth < 768 ? 20 : 40;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('span');
            particle.classList.add('particle');

            // Randomize position, size, and speed
            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 15;
            const opacity = Math.random() * 0.5 + 0.2;

            particle.style.width      = `${size}px`;
            particle.style.height     = `${size}px`;
            particle.style.left       = `${left}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay    = `${delay}s`;
            particle.style.opacity    = opacity;

            // Randomize color between purple and cyan
            const hue = Math.random() > 0.5 ? '270' : '185';
            particle.style.background = `hsla(${hue}, 70%, 65%, ${opacity})`;

            heroParticles.appendChild(particle);
        }
    }

    createParticles();


    // ─────────────────────────────────────────────────
    // 5. SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
    // ─────────────────────────────────────────────────
    function initScrollReveal() {
        // Add reveal class to elements
        const revealTargets = [
            '.section-header',
            '.about-content',
            '.about-visual',
            '.highlight-card',
            '.service-card',
            '.contact-form',
            '.contact-info',
            '.info-card',
            '.footer-grid'
        ];

        revealTargets.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.classList.add('reveal');
            });
        });

        // Stagger service cards
        const servicesGrid = document.querySelector('.services-grid');
        if (servicesGrid) {
            servicesGrid.classList.add('reveal-stagger');
        }

        // Create observer
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Unobserve once revealed (one-time animation)
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all reveal elements
        document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
            revealObserver.observe(el);
        });
    }

    initScrollReveal();


    // ─────────────────────────────────────────────────
    // 6. ANIMATED STAT COUNTERS
    // ─────────────────────────────────────────────────
    function animateCounters() {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'), 10);
                    const duration = 2000; // ms
                    const startTime = performance.now();

                    function updateCount(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(eased * target);

                        el.textContent = current;

                        if (progress < 1) {
                            requestAnimationFrame(updateCount);
                        } else {
                            el.textContent = target;
                        }
                    }

                    requestAnimationFrame(updateCount);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(num => counterObserver.observe(num));
    }

    animateCounters();


    // ─────────────────────────────────────────────────
    // 7. SMOOTH SCROLL WITH OFFSET
    // ─────────────────────────────────────────────────
    allLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = navbar.offsetHeight;
                    const targetPos = target.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPos,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    // ─────────────────────────────────────────────────
    // 8. CONTACT FORM HANDLING
    // ─────────────────────────────────────────────────
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name    = document.getElementById('form-name').value.trim();
            const email   = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            // Basic validation
            if (!name || !email || !subject || !message) {
                showFormFeedback('Please fill in all fields.', 'error');
                return;
            }

            // Email format check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormFeedback('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission
            const submitBtn = document.getElementById('form-submit');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                showFormFeedback('Message sent successfully! We\'ll get back to you soon. 🎉', 'success');
                contactForm.reset();
                submitBtn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 1500);
        });
    }

    /**
     * Show a temporary feedback message above the form submit button
     */
    function showFormFeedback(message, type) {
        // Remove existing feedback
        const existing = document.querySelector('.form-feedback');
        if (existing) existing.remove();

        const feedback = document.createElement('div');
        feedback.className = 'form-feedback';
        feedback.textContent = message;

        // Style based on type
        Object.assign(feedback.style, {
            gridColumn: '1 / -1',
            padding: '14px 20px',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: '500',
            animation: 'fadeInUp 0.4s ease',
            background: type === 'success'
                ? 'rgba(16, 185, 129, 0.1)'
                : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${type === 'success'
                ? 'rgba(16, 185, 129, 0.3)'
                : 'rgba(239, 68, 68, 0.3)'}`,
            color: type === 'success' ? '#10b981' : '#ef4444'
        });

        const submitBtn = document.getElementById('form-submit');
        contactForm.insertBefore(feedback, submitBtn.parentElement || submitBtn);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            feedback.style.opacity = '0';
            feedback.style.transform = 'translateY(-10px)';
            feedback.style.transition = 'all 0.3s ease';
            setTimeout(() => feedback.remove(), 300);
        }, 5000);
    }


    // ─────────────────────────────────────────────────
    // INITIAL STATE
    // ─────────────────────────────────────────────────
    handleNavbarScroll();
    updateActiveLink();

});
