/* ============================================
   KAWAII CLOSET - Pastel Kawaii - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Sparkle Effect (Canvas) ===
    const canvas = document.getElementById('sparkleCanvas');
    const ctx = canvas.getContext('2d');
    let sparkles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Sparkle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 4 + 2;
            this.life = 1;
            this.decay = Math.random() * 0.02 + 0.015;
            this.color = ['#FFB6C1', '#E6E6FA', '#B5EAD7', '#FFFACD', '#FFD1DC'][Math.floor(Math.random() * 5)];
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.life -= this.decay;
            this.size *= 0.98;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.life;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            // Draw star shape
            const spikes = 4;
            const outerRadius = this.size;
            const innerRadius = this.size / 2;
            let rot = Math.PI / 2 * 3;
            let step = Math.PI / spikes;
            ctx.moveTo(this.x, this.y - outerRadius);
            for (let i = 0; i < spikes; i++) {
                ctx.lineTo(this.x + Math.cos(rot) * outerRadius, this.y + Math.sin(rot) * outerRadius);
                rot += step;
                ctx.lineTo(this.x + Math.cos(rot) * innerRadius, this.y + Math.sin(rot) * innerRadius);
                rot += step;
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.7) {
            sparkles.push(new Sparkle(e.clientX, e.clientY));
        }
    });

    function animateSparkles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        sparkles = sparkles.filter(s => s.life > 0);
        sparkles.forEach(s => {
            s.update();
            s.draw();
        });
        requestAnimationFrame(animateSparkles);
    }
    animateSparkles();

    // === Cart Counter ===
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');
    const cartIcon = document.getElementById('cartIcon');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        // Heartbeat effect
        cartIcon.querySelector('.cart-emoji').style.animation = 'heartbeat 0.4s ease';
        setTimeout(() => {
            cartIcon.querySelector('.cart-emoji').style.animation = '';
        }, 400);
    }

    // === Add to Cart ===
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            btn.textContent = '✓ Added! 💖';
            btn.style.background = 'linear-gradient(135deg, #E91E8C, #FF6B9D)';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = 'Add to Cart 🛒';
                btn.style.background = '';
                btn.style.pointerEvents = 'auto';
            }, 1500);
        });
    });

    // === Color Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const candies = card.querySelectorAll('.color-candy');
        candies.forEach(candy => {
            candy.addEventListener('click', () => {
                candies.forEach(c => c.classList.remove('active'));
                candy.classList.add('active');
                const color = candy.dataset.color;
                const img = card.querySelector('.product-image');
                if (img) {
                    img.style.background = `linear-gradient(135deg, ${color} 0%, #E6E6FA 50%, ${color} 100%)`;
                    img.style.transition = 'background 0.5s ease';
                }
            });
        });
    });

    // === Size Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const bubbles = card.querySelectorAll('.size-bubble');
        bubbles.forEach(bubble => {
            bubble.addEventListener('click', () => {
                bubbles.forEach(b => b.classList.remove('active'));
                bubble.classList.add('active');
            });
        });
    });

    // === Scroll Animations ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const idx = Array.from(document.querySelectorAll('[data-animate]')).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, idx * 120);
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
            spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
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
