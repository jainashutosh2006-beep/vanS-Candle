/* ===================================================
   vanS Candle — Anti-Gravity Interactions v2
   =================================================== */

(function () {
    'use strict';

    // ---- Scroll Reveal (Intersection Observer) ----
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Stagger children inside grids
                    const parent = entry.target.closest(
                        '.products-grid, .why-grid, .about-visual, .testimonials-grid'
                    );
                    if (parent) {
                        const siblings = Array.from(parent.querySelectorAll('.reveal'));
                        const visibleSiblings = siblings.filter(s => !s.classList.contains('hidden'));
                        const index = visibleSiblings.indexOf(entry.target);
                        if (index >= 0) {
                            entry.target.style.transitionDelay = `${index * 0.1}s`;
                        }
                    }
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // ---- Navbar Scroll Effect ----
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ---- Mobile Menu Toggle ----
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = mobileMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Cursor Glow (Desktop Only) ----
    if (window.matchMedia('(pointer: fine)').matches) {
        const glow = document.createElement('div');
        glow.classList.add('cursor-glow');
        document.body.appendChild(glow);

        let mouseX = -400;
        let mouseY = -400;
        let glowX = -400;
        let glowY = -400;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.07;
            glowY += (mouseY - glowY) * 0.07;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }

    // ---- Parallax Floating Effect for Orbs (Desktop) ----
    const orbs = document.querySelectorAll('.orb');

    if (window.matchMedia('(pointer: fine)').matches && orbs.length) {
        document.addEventListener('mousemove', (e) => {
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            const dx = (e.clientX - cx) / cx;
            const dy = (e.clientY - cy) / cy;

            orbs.forEach((orb, i) => {
                const factor = (i + 1) * 6;
                orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
            });
        });
    }

    // ---- Smooth Scroll for all anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- Product Filter Tabs ----
    const filterTabs = document.querySelectorAll('.filter-tab');
    const productCards = document.querySelectorAll('.product-card');

    filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            // Update active tab
            filterTabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;

            productCards.forEach((card, i) => {
                const scent = card.dataset.scent;
                const shouldShow = filter === 'all' || scent === filter;

                if (shouldShow) {
                    card.classList.remove('hidden');
                    card.style.transitionDelay = `${i * 0.05}s`;
                    // Re-trigger reveal if needed
                    if (!card.classList.contains('visible')) {
                        requestAnimationFrame(() => {
                            card.classList.add('visible');
                        });
                    }
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ---- Newsletter Form Feedback ----
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const btn = this.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = '✓ Joined!';
            btn.style.background = '#8fb08f';
            input.value = '';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2500);
        });
    }

    // ---- Add to Cart Button Feedback ----
    document.querySelectorAll('.btn-cart').forEach((btn) => {
        btn.addEventListener('click', function () {
            const original = this.textContent;
            this.textContent = '✓ Added';
            this.style.background = '#8fb08f';

            setTimeout(() => {
                this.textContent = original;
                this.style.background = '';
            }, 1800);
        });
    });
})();
