/* ===== SAHARA — Desert Nomad Script ===== */
(function () {
    'use strict';

    // ---- Sand Drift Particles ----
    const sandContainer = document.getElementById('sandDrift');
    const PARTICLE_COUNT = 30;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('div');
        particle.classList.add('sand-particle');
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = -Math.random() * 200 + 'px';
        particle.style.animationDuration = (Math.random() * 12 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.opacity = Math.random() * 0.25 + 0.05;
        sandContainer.appendChild(particle);
    }

    // ---- Cart Counter ----
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');

    // ---- Product Card Interactions ----
    document.querySelectorAll('.product-card').forEach(card => {
        // Color selector
        card.querySelectorAll('.color-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });

        // Size selector
        card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Add to cart
        card.querySelector('.add-to-cart').addEventListener('click', function () {
            cartCount++;
            cartCountEl.textContent = cartCount;
            this.classList.add('added');
            this.textContent = 'Added ✓';
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'Add to Cart';
            }, 1500);
        });
    });

    // ---- Scroll Reveal ----
    const revealCards = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('revealed'), i * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealCards.forEach(el => observer.observe(el));

    // ---- Mobile Menu ----
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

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
