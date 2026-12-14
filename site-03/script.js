// ===== MAISON LUXE — Script =====

document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    // --- Parallax Scroll Animations ---
    const parallaxEls = document.querySelectorAll('.parallax-element');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 120);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    parallaxEls.forEach(el => observer.observe(el));

    // --- Parallax on scroll (subtle) ---
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
            heroContent.style.opacity = 1 - scrolled / 800;
        }
    });

    // --- Mobile Menu ---
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');

    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileNav.classList.remove('open'));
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
                // Update product image gradient tint
                const img = card.querySelector('.product-image');
                if (img) {
                    img.style.boxShadow = `inset 0 0 80px ${dot.dataset.color}40`;
                }
            });
        });
    });

    // --- Size Dropdown highlight ---
    document.querySelectorAll('.size-dropdown').forEach(dropdown => {
        dropdown.addEventListener('change', () => {
            dropdown.style.borderColor = '#B76E79';
            dropdown.style.color = '#1B2A4A';
        });
    });

    // --- Add to Cart ---
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            // Check if size is selected
            const card = btn.closest('.product-card');
            const dropdown = card.querySelector('.size-dropdown');
            if (dropdown && !dropdown.value) {
                dropdown.style.borderColor = '#e74c3c';
                dropdown.focus();
                return;
            }

            cartCount++;
            cartCountEl.textContent = cartCount;
            cartCountEl.style.transform = 'scale(1.4)';
            setTimeout(() => { cartCountEl.style.transform = 'scale(1)'; }, 250);

            const original = btn.textContent;
            btn.textContent = '✓ Added to Bag';
            btn.style.background = '#B76E79';
            btn.style.borderColor = '#B76E79';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                btn.style.borderColor = '';
            }, 1500);
        });
    });
});
