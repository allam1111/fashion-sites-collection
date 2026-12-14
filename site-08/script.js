/* ============================================
   VELOCITY - Sporty Athletic - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Cart Counter with Bounce ===
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');
    const cartIcon = document.getElementById('cartIcon');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        // Bouncing cart animation
        cartIcon.classList.remove('bounce');
        void cartIcon.offsetWidth; // trigger reflow
        cartIcon.classList.add('bounce');
    }

    // === Add to Cart ===
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            const origText = btn.textContent;
            btn.textContent = '✓ ADDED!';
            btn.style.background = 'var(--blue)';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = origText;
                btn.style.background = '';
                btn.style.pointerEvents = 'auto';
            }, 1200);
        });
    });

    // === Color Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const options = card.querySelectorAll('.color-option');
        options.forEach(opt => {
            opt.addEventListener('click', () => {
                options.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                const color = opt.dataset.color;
                const img = card.querySelector('.product-image');
                if (img) {
                    img.style.background = `linear-gradient(135deg, ${color} 0%, var(--dark) 100%)`;
                    img.style.transition = 'background 0.4s ease';
                }
            });
        });
    });

    // === Size Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const btns = card.querySelectorAll('.sz-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // === Scroll Animations ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Alternate slide-in from left/right
                const idx = Array.from(document.querySelectorAll('[data-animate]')).indexOf(entry.target);
                const delay = (idx % 3) * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    if (idx % 2 === 0) {
                        entry.target.style.animation = `slideInLeft 0.6s ease-out forwards`;
                    } else {
                        entry.target.style.animation = `slideInRight 0.6s ease-out forwards`;
                    }
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // === Navbar Scroll ===
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // === Mobile Menu ===
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans.forEach(s => { s.style.transform = 'none'; s.style.opacity = '1'; });
        }
    });

    // === Smooth Scroll ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                navLinks.classList.remove('active');
            }
        });
    });
});
