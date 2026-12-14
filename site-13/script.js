// ===== EVERGREEN - Eco Sustainable =====
document.addEventListener('DOMContentLoaded', () => {

    // ===== Leaf Fall Animation =====
    const leafContainer = document.getElementById('leafContainer');
    const leafEmojis = ['🍃', '🌿', '☘️', '🍂', '🌱'];

    function createLeaf() {
        const leaf = document.createElement('span');
        leaf.className = 'falling-leaf';
        leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
        leaf.style.left = Math.random() * 100 + '%';
        leaf.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        leaf.style.animationDuration = (4 + Math.random() * 6) + 's';
        leaf.style.animationDelay = Math.random() * 2 + 's';
        leafContainer.appendChild(leaf);
        setTimeout(() => leaf.remove(), 12000);
    }

    // Create initial burst of leaves
    for (let i = 0; i < 12; i++) {
        setTimeout(() => createLeaf(), i * 300);
    }

    // Stop leaves after initial burst (3 seconds)
    setTimeout(() => {
        leafContainer.style.opacity = '0';
        setTimeout(() => leafContainer.remove(), 1000);
    }, 5000);

    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== Mobile Menu Toggle =====
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== Cart Counter =====
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function () {
            cartCount++;
            cartCountEl.textContent = cartCount;
            cartCountEl.style.transform = 'scale(1.4)';
            setTimeout(() => cartCountEl.style.transform = 'scale(1)', 300);

            const originalText = this.textContent;
            this.textContent = '✓ Added! 🌱';
            this.style.background = '#1a6b1a';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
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
            });
        });
    });

    // ===== Size Selector =====
    document.querySelectorAll('.product-card').forEach(card => {
        const sizes = card.querySelectorAll('.size-btn');
        sizes.forEach(sizeBtn => {
            sizeBtn.addEventListener('click', () => {
                sizes.forEach(s => s.classList.remove('active'));
                sizeBtn.classList.add('active');
            });
        });
    });

    // ===== Scroll Reveal (Grow from Seed) =====
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
});
