/* ===== POP THREADS — Pop Art Script ===== */
(function () {
    'use strict';

    const powWords = ['POW!', 'BANG!', 'ZAP!', 'WHAM!', 'BOOM!', 'POP!'];
    const powColors = ['#FF0000', '#FFD700', '#0000FF', '#FF6600'];
    const powContainer = document.getElementById('powContainer');

    // ---- POW! Click Effect ----
    document.addEventListener('click', (e) => {
        const pow = document.createElement('div');
        pow.classList.add('pow-burst');
        pow.textContent = powWords[Math.floor(Math.random() * powWords.length)];
        pow.style.left = e.clientX - 30 + 'px';
        pow.style.top = e.clientY - 20 + 'px';
        pow.style.color = powColors[Math.floor(Math.random() * powColors.length)];
        powContainer.appendChild(pow);
        setTimeout(() => pow.remove(), 800);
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
            this.textContent = 'ADDED! ✓';
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = 'ADD TO CART 💥';
            }, 1500);
        });
    });

    // ---- Scroll Reveal (Comic pop-in) ----
    const revealCards = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('revealed'), i * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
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
