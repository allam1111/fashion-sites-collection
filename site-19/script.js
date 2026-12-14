/* ===== MARITIME — Nautical Script ===== */
(function () {
    'use strict';

    // ---- Wave Canvas Animation ----
    const canvas = document.getElementById('waveCanvas');
    const ctx = canvas.getContext('2d');
    let time = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = 120;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function drawWave(yOffset, amplitude, frequency, speed, color, alpha) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x++) {
            const y = yOffset + Math.sin(x * frequency + time * speed) * amplitude
                     + Math.sin(x * frequency * 0.5 + time * speed * 1.3) * (amplitude * 0.5);
            ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    function animateWaves() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawWave(60, 12, 0.015, 0.03, '#003366', 0.06);
        drawWave(75, 10, 0.02, 0.025, '#003366', 0.04);
        drawWave(90, 8, 0.018, 0.035, '#87CEEB', 0.03);
        time++;
        requestAnimationFrame(animateWaves);
    }
    animateWaves();

    // ---- Cart Counter ----
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');

    // ---- Product Card Interactions ----
    document.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.color-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });

        card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        card.querySelector('.add-to-cart').addEventListener('click', function () {
            cartCount++;
            cartCountEl.textContent = cartCount;
            this.classList.add('added');
            this.textContent = 'Added ⚓';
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
                setTimeout(() => entry.target.classList.add('revealed'), i * 130);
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
