/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hidden */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () =>{
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the bg-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('bg-header') 
                       : header.classList.remove('bg-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== BANNER CAROUSEL ===============*/
class BannerCarousel {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.banner__slide');
        this.indicators = document.querySelectorAll('.banner__indicator');
        this.prevBtn = document.getElementById('banner-prev');
        this.nextBtn = document.getElementById('banner-next');
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds

        this.init();
    }

    init() {
        if (this.slides.length === 0) return;

        // Add event listeners
        this.prevBtn?.addEventListener('click', () => this.prevSlide());
        this.nextBtn?.addEventListener('click', () => this.nextSlide());

        // Add indicator listeners
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Start autoplay
        this.startAutoPlay();

        // Pause autoplay on hover
        const carousel = document.querySelector('.banner__carousel');
        carousel?.addEventListener('mouseenter', () => this.stopAutoPlay());
        carousel?.addEventListener('mouseleave', () => this.startAutoPlay());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });

        // Touch/swipe support
        this.addTouchSupport();
    }

    goToSlide(index) {
        // Remove active class from current slide and indicator
        this.slides[this.currentSlide]?.classList.remove('active');
        this.indicators[this.currentSlide]?.classList.remove('active');

        // Update current slide
        this.currentSlide = index;

        // Add active class to new slide and indicator
        this.slides[this.currentSlide]?.classList.add('active');
        this.indicators[this.currentSlide]?.classList.add('active');
    }

    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }

    startAutoPlay() {
        this.stopAutoPlay(); // Clear any existing interval
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    addTouchSupport() {
        const carousel = document.querySelector('.banner__carousel');
        if (!carousel) return;

        let startX = 0;
        let endX = 0;

        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe();
        });

        carousel.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            carousel.addEventListener('mouseup', this.handleMouseUp);
        });
    }

    handleMouseUp = (e) => {
        const carousel = document.querySelector('.banner__carousel');
        endX = e.clientX;
        this.handleSwipe();
        carousel?.removeEventListener('mouseup', this.handleMouseUp);
    }

    handleSwipe() {
        const threshold = 50; // Minimum distance for swipe
        const diff = startX - endX;

        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.nextSlide(); // Swipe left - next slide
            } else {
                this.prevSlide(); // Swipe right - previous slide
            }
        }
    }
}

/*=============== SHOPPING CART ===============*/
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cartItems')) || [];
        this.cartCount = document.getElementById('cart-count');
        this.cartBtn = document.getElementById('cart-btn');
        
        this.init();
    }

    init() {
        this.updateCartCount();
        this.addEventListeners();
    }

    addEventListeners() {
        // Add to cart buttons
        const addToCartBtns = document.querySelectorAll('.product__btn-cart');
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = btn.getAttribute('data-product');
                this.addToCart(productId);
                this.showAddedToCartAnimation(btn);
            });
        });

        // Cart button click
        this.cartBtn?.addEventListener('click', () => {
            this.showCartModal();
        });
    }

    addToCart(productId) {
        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: productId,
                quantity: 1,
                addedAt: new Date().toISOString()
            });
        }

        this.saveToLocalStorage();
        this.updateCartCount();
    }

    removeFromCart(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToLocalStorage();
        this.updateCartCount();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveToLocalStorage();
                this.updateCartCount();
            }
        }
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    updateCartCount() {
        const count = this.getTotalItems();
        if (this.cartCount) {
            this.cartCount.textContent = count;
            this.cartCount.style.display = count > 0 ? 'block' : 'none';
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('cartItems', JSON.stringify(this.items));
    }

    showAddedToCartAnimation(button) {
        // Create a temporary animation element
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="ri-check-line"></i>';
        button.style.backgroundColor = '#A8E6CF';
        button.style.color = '#fff';

        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.backgroundColor = '';
            button.style.color = '';
        }, 1000);

        // Add bounce animation to cart icon
        if (this.cartBtn) {
            this.cartBtn.style.animation = 'bounce 0.6s ease';
            setTimeout(() => {
                this.cartBtn.style.animation = '';
            }, 600);
        }
    }

    showCartModal() {
        // Simple alert for now - can be enhanced with a proper modal
        const count = this.getTotalItems();
        if (count === 0) {
            alert('Seu carrinho está vazio!');
        } else {
            alert(`Você tem ${count} item(s) no carrinho!`);
        }
    }
}

/*=============== SEARCH FUNCTIONALITY ===============*/
class SearchManager {
    constructor() {
        this.searchInput = document.getElementById('search-input');
        this.searchBtn = document.getElementById('search-btn');
        this.products = document.querySelectorAll('.product__card');
        
        this.init();
    }

    init() {
        if (!this.searchInput) return;

        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        this.searchBtn?.addEventListener('click', () => {
            this.handleSearch(this.searchInput.value);
        });

        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch(this.searchInput.value);
            }
        });
    }

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        if (searchTerm === '') {
            this.showAllProducts();
            return;
        }

        this.products.forEach(product => {
            const title = product.querySelector('.product__title')?.textContent.toLowerCase() || '';
            const description = product.querySelector('.product__description')?.textContent.toLowerCase() || '';
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                product.style.display = 'block';
                product.classList.add('search-highlight');
            } else {
                product.style.display = 'none';
                product.classList.remove('search-highlight');
            }
        });

        // Scroll to products section
        const productsSection = document.getElementById('featured-products');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    showAllProducts() {
        this.products.forEach(product => {
            product.style.display = 'block';
            product.classList.remove('search-highlight');
        });
    }
}

/*=============== NEWSLETTER FORM ===============*/
class NewsletterManager {
    constructor() {
        this.form = document.getElementById('newsletter-form');
        this.emailInput = document.getElementById('newsletter-email');
        
        this.init();
    }

    init() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    handleSubmit() {
        const email = this.emailInput.value.trim();
        
        if (!this.isValidEmail(email)) {
            this.showMessage('Por favor, insira um e-mail válido.', 'error');
            return;
        }

        // Simulate API call
        this.showMessage('Inscrição realizada com sucesso!', 'success');
        this.emailInput.value = '';
        
        // Save to localStorage for demo purposes
        const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers')) || [];
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type) {
        // Create temporary message element
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.className = `newsletter-message newsletter-message--${type}`;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease;
            background-color: ${type === 'success' ? '#A8E6CF' : '#FF9EC7'};
        `;

        document.body.appendChild(messageEl);

        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
}

/*=============== SCROLL ANIMATIONS ===============*/
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.product__card, .section__title, .section__subtitle');
        this.init();
    }

    init() {
        this.observeElements();
        this.addScrollUpButton();
    }

    observeElements() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-on-scroll', 'animated');
                }
            });
        }, options);

        this.elements.forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    }

    addScrollUpButton() {
        const scrollUp = document.getElementById('scroll-up');
        if (!scrollUp) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY >= 350) {
                scrollUp.classList.add('show-scroll');
            } else {
                scrollUp.classList.remove('show-scroll');
            }
        });

        scrollUp.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/*=============== SMOOTH SCROLLING FOR NAVIGATION ===============*/
class SmoothScrolling {
    constructor() {
        this.init();
    }

    init() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

/*=============== LAZY LOADING IMAGES ===============*/
class LazyLoading {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observeImages();
        } else {
            // Fallback for older browsers
            this.loadAllImages();
        }
    }

    observeImages() {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    this.loadImage(img);
                    imageObserver.unobserve(img);
                }
            });
        });

        this.images.forEach(img => imageObserver.observe(img));
    }

    loadImage(img) {
        img.classList.add('loading');
        
        img.addEventListener('load', () => {
            img.classList.remove('loading');
            img.classList.add('loaded');
        });

        img.addEventListener('error', () => {
            img.classList.remove('loading');
            img.classList.add('error');
        });
    }

    loadAllImages() {
        this.images.forEach(img => this.loadImage(img));
    }
}

/*=============== PERFORMANCE OPTIMIZATION ===============*/
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        // Debounce scroll events
        this.debounceScrollEvents();
        
        // Preload critical resources
        this.preloadCriticalResources();
        
        // Add loading states
        this.addLoadingStates();
    }

    debounceScrollEvents() {
        let scrollTimeout;
        const originalScrollHandler = window.onscroll;
        
        window.onscroll = () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (originalScrollHandler) originalScrollHandler();
            }, 16); // ~60fps
        };
    }

    preloadCriticalResources() {
        // Preload hero images
        const criticalImages = [
            'images/banners/banner_papelaria_fofa.png',
            'images/banners/banner_material_escolar.jpg'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    addLoadingStates() {
        // Add loading class to body initially
        document.body.classList.add('loading');
        
        window.addEventListener('load', () => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        });
    }
}

/*=============== ACCESSIBILITY ENHANCEMENTS ===============*/
class AccessibilityManager {
    constructor() {
        this.init();
    }

    init() {
        this.addKeyboardNavigation();
        this.addAriaLabels();
        this.addFocusManagement();
        this.respectReducedMotion();
    }

    addKeyboardNavigation() {
        // Tab navigation for carousel
        const carousel = document.querySelector('.banner__carousel');
        if (carousel) {
            carousel.setAttribute('tabindex', '0');
            carousel.setAttribute('role', 'region');
            carousel.setAttribute('aria-label', 'Banner carousel');
        }

        // Escape key to close mobile menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const navMenu = document.getElementById('nav-menu');
                if (navMenu.classList.contains('show-menu')) {
                    navMenu.classList.remove('show-menu');
                }
            }
        });
    }

    addAriaLabels() {
        // Add aria-labels to interactive elements without text
        const interactiveElements = document.querySelectorAll('button:not([aria-label])');
        interactiveElements.forEach(el => {
            if (!el.textContent.trim()) {
                const icon = el.querySelector('i');
                if (icon) {
                    const iconClass = icon.className;
                    if (iconClass.includes('cart')) {
                        el.setAttribute('aria-label', 'Adicionar ao carrinho');
                    } else if (iconClass.includes('search')) {
                        el.setAttribute('aria-label', 'Buscar');
                    } else if (iconClass.includes('menu')) {
                        el.setAttribute('aria-label', 'Abrir menu');
                    }
                }
            }
        });
    }

    addFocusManagement() {
        // Trap focus in mobile menu when open
        const navMenu = document.getElementById('nav-menu');
        const focusableElements = navMenu?.querySelectorAll('a, button');
        
        if (focusableElements && focusableElements.length > 0) {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            navMenu.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    if (e.shiftKey) {
                        if (document.activeElement === firstElement) {
                            e.preventDefault();
                            lastElement.focus();
                        }
                    } else {
                        if (document.activeElement === lastElement) {
                            e.preventDefault();
                            firstElement.focus();
                        }
                    }
                }
            });
        }
    }

    respectReducedMotion() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.body.classList.add('reduce-motion');
        }

        prefersReducedMotion.addEventListener('change', () => {
            if (prefersReducedMotion.matches) {
                document.body.classList.add('reduce-motion');
            } else {
                document.body.classList.remove('reduce-motion');
            }
        });
    }
}

/*=============== INITIALIZE ALL COMPONENTS ===============*/
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    new BannerCarousel();
    new ShoppingCart();
    new SearchManager();
    new NewsletterManager();
    new ScrollAnimations();
    new SmoothScrolling();
    new LazyLoading();
    new PerformanceOptimizer();
    new AccessibilityManager();

    // Add some CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes bounce {
            0%, 20%, 60%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            80% { transform: translateY(-5px); }
        }
        
        .loading img {
            opacity: 0.5;
            filter: blur(2px);
        }
        
        .loaded img {
            opacity: 1;
            filter: none;
            transition: all 0.3s ease;
        }
        
        .search-highlight {
            animation: highlight 0.6s ease;
        }
        
        @keyframes highlight {
            0% { background-color: transparent; }
            50% { background-color: var(--first-color); }
            100% { background-color: transparent; }
        }
        
        .reduce-motion * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
});

/*=============== SERVICE WORKER REGISTRATION ===============*/
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be added later for PWA features
        console.log('Service Worker support detected');
    });
}

