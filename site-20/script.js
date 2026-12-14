/* ===== TROPICANA — Tropical Paradise Script ===== */
(function () {
    'use strict';

    // ---- Splash Effect on Click ----
    const splashColors = ['#00A86B', '#FF6F61', '#87CEEB', '#FFD700'];

    document.addEventListener('click', (e) => {
        const splash = document.createElement('div');
        splash.classList.add('splash-effect');
        splash.style.left = e.clientX - 10 + 'px';
        splash.style.top = e.clientY - 10 + 'px';
        splash.style.background = splashColors[Math.floor(Math.random() * splashColors.length)];
        document.body.appendChild(splash);
        setTimeout(() => splash.remove(), 600);
    });

    // ---- Cart Counter ----
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');

    // ---- Product Card Interactions ----
    document.querySelectorAll('.product-card').forEach(card => {
        // Color selector
        card.querySelectorAll('.color-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });

        // Size selector
        card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Add to cart
        card.querySelector('.add-to-cart').addEventListener('click', function (e) {
            e.stopPropagation();
            cartCount++;
            cartCountEl.textContent = cartCount;
            this.classList.add('added');
            this.textContent = 'Added! 🌴';
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Add to Cart 🌊';
            }, 1500);
        });
    });

    // ---- Scroll Reveal ----
    const revealCards = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('revealed'), i * 120);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealCards.forEach(el => observer.observe(el));

    // ---- Mobile Menu ----
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('open');
    });

    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navLinks.classList.remove('open');
            }
        });
    });
})();
