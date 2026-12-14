// ========== FIRENZE — Italian Renaissance Script ==========
document.addEventListener('DOMContentLoaded', () => {

    // ===== Cart Counter =====
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.4)';
        setTimeout(() => cartCountEl.style.transition = 'transform 0.3s ease', 0);
        setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
    }

    // ===== Add to Cart =====
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            const originalText = btn.textContent;
            btn.textContent = '✓ Aggiunto!';
            btn.style.background = '#DAA520';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 1500);
        });
    });

    // ===== Color Selector =====
    document.querySelectorAll('.product-card').forEach(card => {
        const dots = card.querySelectorAll('.color-dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                // Golden shimmer on image
                const image = card.querySelector('.product-image');
                image.style.filter = 'brightness(1.15) saturate(1.2)';
                setTimeout(() => image.style.filter = '', 500);
            });
        });
    });

    // ===== Size Selector =====
    document.querySelectorAll('.product-card').forEach(card => {
        const sizeBtns = card.querySelectorAll('.size-btn');
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // ===== Scroll Animations (Fresco Reveal) =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.animate-on-scroll, .product-card, .atelier-card, .about-content, .about-image').forEach(el => {
        observer.observe(el);
    });

    // ===== Navbar Scroll =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 80);
    });

    // ===== Mobile Menu =====
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== Parallax effect on hero ornament =====
    const ornament = document.querySelector('.hero-ornament');
    if (ornament) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            ornament.style.transform = `rotate(${scrolled * 0.5}deg)`;
        });
    }
});
