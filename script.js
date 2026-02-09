document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    
    if (menuBtn && mobileMenu && closeMenuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        });
        
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        });
    }

    // Sticky Header effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-sm');
        } else {
            header.classList.remove('shadow-sm');
        }
    });

    // Simple Cart count update (mock)
    const cartBtns = document.querySelectorAll('.add-to-cart');
    const cartCount = document.getElementById('cart-count');
    let count = 0;

    cartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            count++;
            if (cartCount) {
                cartCount.innerText = count;
                cartCount.classList.remove('hidden');
                
                // Button feedback
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Added ✓';
                btn.classList.add('bg-stone-800', 'text-white');
                btn.classList.remove('bg-white', 'text-stone-900');
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.add('bg-white', 'text-stone-900');
                    btn.classList.remove('bg-stone-800', 'text-white');
                }, 2000);
            }
        });
    });
});
