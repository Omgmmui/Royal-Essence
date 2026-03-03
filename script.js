/* ================================================
   ROYAL ESSENCE - JavaScript
   Interactive Features & Animations
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initLoader();
    initNavbar();
    initParticles();
    initScrollAnimations();
    initSmoothScroll();
    initCarousel();
    initCart();
    initNewsletter();
});

/* ================================================
   LOADER
   ================================================ */
function initLoader() {
    const loader = document.querySelector('.loader');
    
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 1500);
    });
    
    // Fallback in case window.load doesn't fire
    setTimeout(function() {
        loader.classList.add('hidden');
    }, 2500);
}

/* ================================================
   NAVBAR
   ================================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ================================================
   HERO PARTICLES
   ================================================ */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random positioning and animation
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 15 + Math.random() * 10;
        const size = 2 + Math.random() * 4;
        
        particle.style.left = left + '%';
        particle.style.animationDelay = delay + 's';
        particle.style.animationDuration = duration + 's';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
    }
}

/* ================================================
   SCROLL ANIMATIONS
   ================================================ */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(function() {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ================================================
   SMOOTH SCROLL
   ================================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/* ================================================
   BEST SELLERS CAROUSEL
   ================================================ */
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!track) return;
    
    const cards = track.querySelectorAll('.bestseller-card');
    let currentIndex = 0;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    
    const cardWidth = cards[0].offsetWidth + 30; // Including gap
    const maxIndex = Math.max(0, cards.length - 3);
    
    // Button navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });
    }
    
    // Drag functionality
    track.addEventListener('mousedown', dragStart);
    track.addEventListener('mousemove', drag);
    track.addEventListener('mouseup', dragEnd);
    track.addEventListener('mouseleave', dragEnd);
    
    // Touch support
    track.addEventListener('touchstart', dragStart);
    track.addEventListener('touchmove', drag);
    track.addEventListener('touchend', dragEnd);
    
    function dragStart(e) {
        isDragging = true;
        startPos = getPositionX(e);
        track.style.cursor = 'grabbing';
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        const currentPosition = getPositionX(e);
        const diff = currentPosition - startPos;
        
        // Add resistance at boundaries
        if (currentIndex === 0 && diff > 0) {
            currentTranslate = prevTranslate + diff * 0.3;
        } else if (currentIndex === maxIndex && diff < 0) {
            currentTranslate = prevTranslate + diff * 0.3;
        } else {
            currentTranslate = prevTranslate + diff;
        }
    }
    
    function dragEnd() {
        isDragging = false;
        track.style.cursor = 'grab';
        
        const movedBy = currentTranslate - prevTranslate;
        
        // Update index based on drag
        if (movedBy < -50 && currentIndex < maxIndex) {
            currentIndex += 1;
        } else if (movedBy > 50 && currentIndex > 0) {
            currentIndex -= 1;
        }
        
        updateCarousel();
    }
    
    function getPositionX(e) {
        return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    }
    
    function updateCarousel() {
        currentTranslate = currentIndex * -cardWidth;
        prevTranslate = currentTranslate;
        track.style.transform = `translateX(${currentTranslate}px)`;
        
        // Update button states
        if (prevBtn) {
            prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
            prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        }
        
        if (nextBtn) {
            nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
            nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
        }
    }
    
    // Initialize button states
    updateCarousel();
    
    // Auto slide (optional - commented out for manual control)
    // setInterval(function() {
    //     if (currentIndex < maxIndex) {
    //         currentIndex++;
    //     } else {
    //         currentIndex = 0;
    //     }
    //     updateCarousel();
    // }, 5000);
}

/* ================================================
   CART FUNCTIONALITY
   ================================================ */
function initCart() {
    const cartBtn = document.getElementById('cartBtn');
    const cartPopup = document.getElementById('cartPopup');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const addToCartBtns = document.querySelectorAll('.btn-add-cart');
    
    let cart = [];
    
    // Open/close cart
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            cartPopup.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    function closeCart() {
        cartPopup.classList.remove('active');
        cartOverlay.classList.remove('active');
    }
    
    // Add to cart
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = parseFloat(this.getAttribute('data-price'));
            
            // Add to cart array
            cart.push({
                name: product,
                price: price,
                image: getProductImage(product)
            });
            
            // Update cart UI
            updateCartUI();
            
            // Show toast
            showToast(product + ' added to cart');
            
            // Update cart count
            cartCount.textContent = cart.length;
        });
    });
    
    function getProductImage(productName) {
        // Map product names to their images
        const images = {
            'Royal Oud': 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=100&h=100&fit=crop',
            'Midnight Rose': 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=100&h=100&fit=crop',
            'Golden Amber': 'https://images.unsplash.com/photo-1523293188086-b431e93f9afb?w=100&h=100&fit=crop',
            'Silver Mist': 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=100&h=100&fit=crop',
            'Velvet Noir': 'https://images.unsplash.com/photo-1578862336106-2bfd4757c9d5?w=100&h=100&fit=crop',
            'Ivory Bloom': 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=100&h=100&fit=crop'
        };
        
        return images[productName] || 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=100&h=100&fit=crop';
    }
    
    function updateCartUI() {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Your bag is empty</p>
                </div>
            `;
            cartTotal.textContent = '$0.00';
            return;
        }
        
        let total = 0;
        let itemsHTML = '';
        
        cart.forEach((item, index) => {
            total += item.price;
            itemsHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        });
        
        cartItems.innerHTML = itemsHTML;
        cartTotal.textContent = '$' + total.toFixed(2);
    }
    
    // Global function for removing items
    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCartUI();
        cartCount.textContent = cart.length;
        
        if (cart.length === 0) {
            showToast('Item removed from cart');
        }
    };
}

/* ================================================
   NEWSLETTER
   ================================================ */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                // Show success message
                showToast('Thank you for subscribing!');
                
                // Reset form
                this.reset();
            }
        });
    }
}

/* ================================================
   TOAST NOTIFICATION
   ================================================ */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast) return;
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(function() {
        toast.classList.remove('show');
    }, 3000);
}

/* ================================================
   ADDITIONAL EFFECTS
   ================================================ */

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    
    if (hero && scrolled < window.innerHeight) {
        const parallax = scrolled * 0.4;
        hero.style.backgroundPositionY = parallax + 'px';
    }
});

// Add hover effect to product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Intersection Observer for counter animations (if needed in future)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const cartPopup = document.getElementById('cartPopup');
        const cartOverlay = document.getElementById('cartOverlay');
        
        if (cartPopup && cartPopup.classList.contains('active')) {
            cartPopup.classList.remove('active');
            cartOverlay.classList.remove('active');
        }
        
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Preload images for smoother experience
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1523293188086-b431e93f9afb?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1578862336106-2bfd4757c9d5?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=400&h=500&fit=crop'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Run preload
preloadImages();
