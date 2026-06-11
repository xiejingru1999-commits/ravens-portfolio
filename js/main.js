/* ============================================
   Raven Hsieh — Interactive Portfolio
   GSAP Animations, Lenis Smooth Scroll,
   Custom Cursor, FAQ Accordion
   ============================================ */

(function() {
    'use strict';

    // --- Register GSAP Plugin ---
    gsap.registerPlugin(ScrollTrigger);

    // --- Lenis Smooth Scroll ---
    const lenis = new Lenis({
        duration: 1.2,
        easing: function(t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add(function(time) {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // --- Custom Cursor ---
    const cursor = document.getElementById('cursor');
    const cursorDot = cursor.querySelector('.cursor-dot');
    const cursorRing = cursor.querySelector('.cursor-ring');
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function updateCursor() {
        cursorX += (mouseX - cursorX) * 0.5;
        cursorY += (mouseY - cursorY) * 0.5;
        cursorDot.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px)';

        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        cursorRing.style.transform = 'translate(' + ringX + 'px, ' + ringY + 'px)';

        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Hover effects for interactive elements
    const hoverElements = document.querySelectorAll('a, button, .featured-item, .gallery-item, .process-img-item, .services-visual-item, .service-card, .faq-question');
    hoverElements.forEach(function(el) {
        el.addEventListener('mouseenter', function() {
            cursor.classList.add('hovering');
        });
        el.addEventListener('mouseleave', function() {
            cursor.classList.remove('hovering');
        });
    });

    // Hide cursor on touch devices
    if ('ontouchstart' in window) {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
        document.querySelectorAll('a, button').forEach(function(el) {
            el.style.cursor = 'pointer';
        });
    }

    // --- Loader ---
    const loader = document.getElementById('loader');

    function hideLoader() {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initHeroAnimation();
    }

    window.addEventListener('load', function() {
        setTimeout(hideLoader, 1800);
    });

    // --- Navigation ---
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Scroll-based nav styling
    lenis.on('scroll', function() {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    menuBtn.addEventListener('click', function() {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        if (mobileMenu.classList.contains('active')) {
            lenis.stop();
            mobileLinks.forEach(function(link, i) {
                link.style.transitionDelay = (i * 0.05 + 0.1) + 's';
            });
        } else {
            lenis.start();
            mobileLinks.forEach(function(link) {
                link.style.transitionDelay = '0s';
            });
        }
    });

    // Close mobile menu on link click
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            lenis.start();
            mobileLinks.forEach(function(l) {
                l.style.transitionDelay = '0s';
            });
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });

    // --- Hero Animation ---
    function initHeroAnimation() {
        // Animate hero image scale on load
        var heroImg = document.querySelector('.hero-image');
        if (heroImg) {
            if (heroImg.complete) {
                heroImg.classList.add('loaded');
            } else {
                heroImg.addEventListener('load', function() {
                    heroImg.classList.add('loaded');
                });
            }
        }

        var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Animate name lines
        tl.to('.hero-name-inner', {
            y: 0,
            duration: 1.4,
            stagger: 0.15,
        }, 0.3);

        // Animate subtitle
        tl.to('.hero-subtitle', {
            opacity: 1,
            duration: 1,
        }, 0.8);

        // Animate hero statement
        tl.to('.hero-statement', {
            opacity: 1,
            duration: 1,
        }, 1.0);

        // Animate scroll indicator
        tl.to('.hero-scroll-indicator', {
            opacity: 1,
            duration: 1,
        }, 1.4);

        // Parallax on hero image
        gsap.to('.hero-image', {
            y: 80,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
            }
        });

        // Fade out hero content on scroll
        gsap.to('.hero-content', {
            y: -50,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: '60% top',
                end: 'bottom top',
                scrub: 1,
            }
        });
    }

    // --- About Section Animations ---
    function initAboutAnimations() {
        // Animate portrait from left
        gsap.from('.portrait-frame', {
            x: -60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        // Animate text from right
        gsap.from('.about-text', {
            x: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        // Animate detail items
        gsap.utils.toArray('.detail-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 20,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.about-details',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Philosophy Section Animations ---
    function initPhilosophyAnimations() {
        // Animate the quote line
        gsap.from('.philosophy-line', {
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.philosophy',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        // Animate the body text
        gsap.from('.philosophy-body', {
            y: 40,
            opacity: 0,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.philosophy',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        // Parallax on philosophy line
        gsap.to('.philosophy-line', {
            y: -20,
            ease: 'none',
            scrollTrigger: {
                trigger: '.philosophy',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
            }
        });
    }

    // --- Works Section Animations ---
    function initWorksAnimations() {
        // Featured works
        gsap.utils.toArray('.featured-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 60,
                opacity: 0,
                duration: 1.2,
                delay: i * 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.works-featured',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                }
            });
        });

        // Gallery rows
        gsap.utils.toArray('.gallery-row').forEach(function(row, i) {
            gsap.from(row, {
                y: 80,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: row,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Process Section Animations ---
    function initProcessAnimations() {
        gsap.from('.process-text', {
            x: -60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.process',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        gsap.utils.toArray('.process-img-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.process-gallery',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Services Section Animations ---
    function initServicesAnimations() {
        gsap.utils.toArray('.service-card').forEach(function(card, i) {
            gsap.from(card, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.services',
                    start: 'top 70%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- FAQ Accordion ---
    function initFAQ() {
        var faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(function(item) {
            var question = item.querySelector('.faq-question');
            var answer = item.querySelector('.faq-answer');

            question.addEventListener('click', function() {
                var isOpen = question.getAttribute('aria-expanded') === 'true';

                // Close all other items
                faqItems.forEach(function(otherItem) {
                    var otherQuestion = otherItem.querySelector('.faq-question');
                    var otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherQuestion !== question) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                        otherAnswer.classList.remove('open');
                    }
                });

                // Toggle current item
                if (isOpen) {
                    question.setAttribute('aria-expanded', 'false');
                    answer.classList.remove('open');
                } else {
                    question.setAttribute('aria-expanded', 'true');
                    answer.classList.add('open');
                }
            });
        });

        // Animate FAQ items on scroll
        gsap.utils.toArray('.faq-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 30,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.faq',
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Contact Section Animations ---
    function initContactAnimations() {
        gsap.from('.contact-intro', {
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.contact',
                start: 'top 70%',
                toggleActions: 'play none none reverse',
            }
        });

        gsap.from('.contact-cta', {
            y: 40,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.contact',
                start: 'top 60%',
                toggleActions: 'play none none reverse',
            }
        });

        gsap.from('.contact-details', {
            y: 30,
            opacity: 0,
            duration: 1,
            delay: 0.4,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.contact',
                start: 'top 50%',
                toggleActions: 'play none none reverse',
            }
        });
    }

    // --- Section Headers Animation ---
    function initSectionHeaderAnimations() {
        var headers = document.querySelectorAll(
            '.about-label, .philosophy-label, .works-header, .process-header, .services-header, .faq-header'
        );
        headers.forEach(function(header) {
            gsap.from(header, {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Image Loading & Reveal ---
    function initImageLoading() {
        var images = document.querySelectorAll('img[loading]');
        images.forEach(function(img) {
            if (img.complete) {
                img.classList.add('loaded');
            } else {
                img.addEventListener('load', function() {
                    img.classList.add('loaded');
                });
                img.addEventListener('error', function() {
                    img.classList.add('loaded');
                    img.style.opacity = '0.3';
                });
            }
        });
    }

    // --- Philosophy Detail Parallax ---
    function initPhilosophyDetailAnimations() {
        gsap.utils.toArray('.philosophy-detail-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.philosophy-details',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });

        // Parallax on detail images
        gsap.utils.toArray('.philosophy-detail-img').forEach(function(img) {
            gsap.to(img, {
                y: -15,
                ease: 'none',
                scrollTrigger: {
                    trigger: img.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                }
            });
        });
    }

    // --- Services Visual Animations ---
    function initServicesVisualAnimations() {
        gsap.utils.toArray('.services-visual-item').forEach(function(item, i) {
            gsap.from(item, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.services-visual',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    // --- Initialize All Animations ---
    function init() {
        initImageLoading();
        initAboutAnimations();
        initPhilosophyAnimations();
        initPhilosophyDetailAnimations();
        initWorksAnimations();
        initProcessAnimations();
        initServicesAnimations();
        initServicesVisualAnimations();
        initFAQ();
        initContactAnimations();
        initSectionHeaderAnimations();
    }

    // Wait for DOM and fonts to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // --- Refresh ScrollTrigger on resize ---
    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            ScrollTrigger.refresh();
        }, 250);
    });

})();