/* ============================================
   和 WABI - Japanese Minimalism - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Cart Counter ===
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCountEl.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            cartCountEl.style.transform = 'scale(1)';
        }, 200);
    }

    // === Add to Cart ===
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            btn.textContent = '— Added —';
            btn.style.background = 'var(--charcoal)';
            btn.style.color = 'var(--offwhite)';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.style.background = 'transparent';
                btn.style.color = 'var(--charcoal)';
                btn.style.pointerEvents = 'auto';
            }, 1800);
        });
    });

    // === Color Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const swatches = card.querySelectorAll('.color-swatch');
        swatches.forEach(swatch => {
            swatch.addEventListener('click', () => {
                swatches.forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');
                const color = swatch.dataset.color;
                const imageEl = card.querySelector('.product-image');
                if (imageEl) {
                    imageEl.style.background = `linear-gradient(180deg, ${color}33 0%, ${color}88 50%, ${color} 100%)`;
                    imageEl.style.transition = 'background 0.8s ease';
                }
            });
        });
    });

    // === Size Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const chips = card.querySelectorAll('.size-chip');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
            });
        });
    });

    // === Scroll Animations ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 200); // Stagger for zen-like sequential reveal
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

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
            spans[0].style.transform = 'rotate(45deg) translate(3px, 4px)';
            spans[1].style.transform = 'rotate(-45deg) translate(3px, -4px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.transform = 'none';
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
