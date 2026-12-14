// ===== SEOUL STYLE - Script =====
document.addEventListener('DOMContentLoaded', () => {
    // ===== Cart Counter =====
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.5)';
        setTimeout(() => cartCountEl.style.transform = 'scale(1)', 300);
        createStarBurst(event);
    }

    // ===== Star Burst Effect =====
    function createStarBurst(e) {
        const container = document.getElementById('starContainer');
        const stars = ['⭐', '✨', '💜', '💖', '🌟'];
        for (let i = 0; i < 6; i++) {
            const star = document.createElement('div');
            star.className = 'star-burst';
            star.textContent = stars[Math.floor(Math.random() * stars.length)];
            star.style.left = (e ? e.clientX : Math.random() * window.innerWidth) + Math.random() * 60 - 30 + 'px';
            star.style.top = (e ? e.clientY : Math.random() * window.innerHeight) + 'px';
            container.appendChild(star);
            setTimeout(() => star.remove(), 3000);
        }
    }

    // ===== Add to Cart =====
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            updateCart();
            btn.textContent = '✓ Added! 💜';
            btn.style.background = 'linear-gradient(135deg, #8B00FF, #FF1493)';
            setTimeout(() => {
                btn.textContent = 'Add to Bag ✨';
                btn.style.background = '';
            }, 2000);
        });
    });

    // ===== Color Selector =====
    document.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.color-swatch').forEach(swatch => {
            swatch.addEventListener('click', () => {
                card.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');
            });
        });
    });

    // ===== Size Selector =====
    document.querySelectorAll('.product-card').forEach(card => {
        card.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // ===== Scroll Animations =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 120);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-animate], .product-card, .about-content').forEach(el => {
        observer.observe(el);
    });

    // ===== Navbar Scroll =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    });

    // ===== Mobile Menu =====
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ===== Remove Spotlight =====
    setTimeout(() => {
        const intro = document.getElementById('spotlightIntro');
        if (intro) intro.style.display = 'none';
    }, 3500);
});
