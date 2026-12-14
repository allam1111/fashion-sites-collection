// ===== NORDIK — Script =====

document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    // --- Minimal Fade Animations ---
    const fadeEls = document.querySelectorAll('.fade-minimal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

    fadeEls.forEach(el => observer.observe(el));

    // --- Mobile Menu ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // --- Smooth Scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Color Selector ---
    document.querySelectorAll('.product-card').forEach(card => {
        const dots = card.querySelectorAll('.color-dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });
    });

    // --- Size Selector ---
    document.querySelectorAll('.product-card').forEach(card => {
        const sizeBtns = card.querySelectorAll('.size-btn');
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // --- Add to Cart ---
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            cartCount++;
            cartCountEl.textContent = cartCount;
            
            // Subtle scale animation on count
            cartCountEl.style.transform = 'scale(1.3)';
            cartCountEl.style.transition = 'transform 0.2s ease';
            setTimeout(() => { cartCountEl.style.transform = 'scale(1)'; }, 200);

            // Button feedback
            const original = btn.textContent;
            btn.textContent = '✓ Added';
            btn.style.background = '#A8C5DA';
            btn.style.color = '#2D2D2D';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                btn.style.color = '';
            }, 1200);
        });
    });
});
