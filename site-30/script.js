document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });

    // Color Selector
    document.querySelectorAll('.colors').forEach(container => {
        const circles = container.querySelectorAll('.color-circle');
        circles.forEach(circle => {
            circle.addEventListener('click', (e) => {
                circles.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                const color = e.target.getAttribute('data-color');
                const card = e.target.closest('.product-card');
                card.style.borderColor = color;
                card.style.boxShadow = `0 15px 30px ${color}33`; // 33 is 20% opacity hex
            });
        });
    });

    // Size Selector
    document.querySelectorAll('.sizes').forEach(container => {
        const btns = container.querySelectorAll('.size-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                btns.forEach(b => b.classList.remove('selected'));
                e.target.classList.add('selected');
            });
        });
    });

    // Add to Cart Counter
    let count = 0;
    const countDisplay = document.querySelector('.cart-count');
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            count++;
            countDisplay.textContent = count;
            countDisplay.style.transform = 'scale(1.5)';
            setTimeout(() => {
                countDisplay.style.transform = 'scale(1)';
            }, 200);
            
            const originalText = this.textContent;
            this.textContent = 'Added! ✨';
            this.style.background = 'var(--star-gold)';
            this.style.color = 'var(--midnight-blue)';
            this.style.borderColor = 'var(--star-gold)';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = 'transparent';
                this.style.color = 'var(--midnight-blue)';
                this.style.borderColor = 'var(--midnight-blue)';
            }, 1500);
        });
    });
});
