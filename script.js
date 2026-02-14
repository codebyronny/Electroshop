// ===== PRODUCT DATA =====
const products = [
    { id: 1, name: "Samsung Galaxy S24 Ultra", cat: "Mobile", desc: "Titanium Gray, 1 TB (12 GB RAM)", img: "https://s7d1.scene7.com/is/image/dmqualcommprod/galaxy-s24ultra-titaniumgray-device-spen-front?$QC_Responsivecaa20467-a6af-4055-8f88-851b53fa5fe5fmt=png-alpha", price: 149999, stars: 5, rating: 4.8 },
    { id: 2, name: "Lenovo LOQ Intel Core i5 13th Gen", cat: "Laptop", desc: "16 GB/512 GB SSD/Windows 11 Home/6 GB Graphics/NVIDIA GeForce RTX 4050", img: "https://p4-ofp.static.pub//fes/cms/2024/05/20/d6onrgwtki5a57q687ztkqftuog5mf017643.png", price: 86990, stars: 4, rating: 4.5 },
    { id: 3, name: "boAt Stone 358 Bluetooth Speaker", cat: "Audio", desc: "10W, IPX7 Water Resistance, Stereo Sound, Black", img: "https://m.media-amazon.com/images/I/81Dl7qzd40L.jpg", price: 1399, stars: 4, rating: 4.2 },
    { id: 4, name: "Boat Rockerz 425", cat: "Audio", desc: "Bluetooth Wireless Over Ear Headphones with Mic", img: "https://m.media-amazon.com/images/I/61XvYOrqVeL.jpg", price: 1499, stars: 5, rating: 4.6 },
    { id: 5, name: "Apple Watch Series 10", cat: "Wearable", desc: "(GPS, 42mm) Silver Aluminium Case with Denim Sport Band", img: "https://www.designinfo.in/wp-content/uploads/2024/11/Apple-Watch-Series-10-GPS-Cellular-42mm-Jet-Black-Aluminium-Case-with-Black-Sport-Band-ML-2-1.webp", price: 32999, stars: 4, rating: 4.7 },
    { id: 6, name: "PlayStation®5", cat: "Gaming", desc: "SONY PlayStation 5 1TB SSD Digital Slim Gaming Console", img: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Gaming/Gaming%20Consoles/Images/316950_0_zbxarl.png?updatedAt=1752661693734", price: 54999, stars: 5, rating: 4.9 },
    { id: 7, name: "Samsung Galaxy Tab S10 Ultra", cat: "Tablet", desc: "256GB Moonstone Grey and keyboard with trackpad", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTohi76z4jxTRNTdb9fZT5kHbmVZiOhIwD86A&s", price: 319999, stars: 4, rating: 4.4 },
    { id: 8, name: "Smart TV 50in", cat: "TV", desc: "4K HDR, Android OS, 50\" immersive display", img: "https://www.jiomart.com/images/product/original/492579418/onida-139-7-cm-55-inch-ultra-hd-4k-led-smart-tv-55uiv-s-digital-o492579418-p591004127-3-202206212136.jpeg?im=Resize=(420,420)", price: 40999, stars: 5, rating: 4.5 },
    { id: 9, name: "Sony Alpha 7 IV", cat: "Camera", desc: "Full-frame Mirrorless Interchangeable Lens Camera", img: "https://images-cdn.ubuy.co.in/65f314399d244b6db90b1676-sony-alpha-a7-iv-full-frame-mirrorless.jpg", price: 485000, stars: 4, rating: 4.8 },
    { id: 10, name: "boAt EnergyShroom PB435", cat: "Accessories", desc: "Turbo 20000 mAh Power Bank (Black)", img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/5824ada5-acaf-4ddc-877c-f34c9cbc61f0.png", price: 1599, stars: 5, rating: 4.3 },
    { id: 11, name: "Fitness Tracker Lite", cat: "Wearable", desc: "Heart Rate Monitor, Blood Pressure Tracking", img: "https://m.media-amazon.com/images/I/61AeGQhwjxL.jpg", price: 2699, stars: 3, rating: 3.8 },
    { id: 12, name: "USB-C Hub 6in1", cat: "Accessories", desc: "HDMI, 3xUSB, SD reader, ultra-portable", img: "https://baseusindiaofficial.com/cdn/shop/files/dc964d_9eca34c59cdf46fab27be83b16621fd7mv2.jpg?v=1712573944", price: 1599, stars: 4, rating: 4.1 }
];

// ===== STATE MANAGEMENT =====
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let productReviews = JSON.parse(localStorage.getItem('productReviews')) || {};
const filters = { price: 500000, sort: 'relevance', cat: 'All', search: '', rating: 0 };
let carouselIx = 0;
const featuredProducts = [2, 1, 8, 6];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupMobileOptimizations();
});

function initializeApp() {
    initializeSampleReviews();
    // Reload productReviews from localStorage after initializing sample reviews
    productReviews = JSON.parse(localStorage.getItem('productReviews')) || {};
    renderCarousel();
    renderCategories();
    renderProducts();
    updateCartCount();
    updateWishlistCount();
    setupEventListeners();
    setupScrollEffects();
    populateCategoryDropdown();
    initializeTheme();
    renderAllReviews();
}

// ===== INITIALIZE SAMPLE REVIEWS =====
function initializeSampleReviews() {
    // Force reload sample reviews (remove this line after first load if you want to keep user reviews)
    // Comment out the next line if you want to preserve user-submitted reviews
    localStorage.removeItem('productReviews');
    
    // Load fresh sample reviews
    productReviews = {
        1: [
            {
                rating: 5,
                review: "This phone exceeded all my expectations! The camera takes stunning photos even in low light, and the 1TB storage means I never have to worry about space. The titanium build feels incredibly premium and durable. Battery easily lasts a full day with heavy use. Highly recommend for anyone looking for a flagship phone!",
                date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Rajesh Kumar"
            },
            {
                rating: 5,
                review: "Best smartphone I've ever owned! The S-Pen is a game changer for taking notes and editing photos. Display is absolutely gorgeous with vibrant colors. Gaming performance is buttery smooth, and the phone doesn't heat up even during long sessions. ElectroShop delivered it quickly with excellent packaging. Worth every rupee!",
                date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Priya Sharma"
            },
            {
                rating: 5,
                review: "Upgraded from my old phone and the difference is night and day! The 12GB RAM handles multitasking effortlessly. Camera quality is professional-grade, and the zoom feature is incredible. Fast charging is super convenient. ElectroShop's service was excellent with same-day delivery. Couldn't be happier!",
                date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Aditya Verma"
            }
        ],
        4: [
            {
                rating: 5,
                review: "These headphones are absolutely fantastic! Sound quality is crystal clear with deep, rich bass. The noise cancellation is so good I can focus on my music even in noisy environments. Battery lasts for days, and they're super comfortable for long listening sessions. Best purchase I've made this year!",
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Amit Patel"
            },
            {
                rating: 5,
                review: "Amazing value for money! The sound quality rivals headphones twice the price. Bluetooth connectivity is stable and pairs instantly with my devices. The mic quality is excellent for calls. Comfortable enough to wear all day while working from home. ElectroShop's fast delivery was a bonus!",
                date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Sneha Reddy"
            },
            {
                rating: 5,
                review: "Perfect for music lovers! The bass is powerful without being overwhelming, and the highs are crisp. Beast mode for gaming is incredible - I can hear every footstep. Battery life is impressive, easily lasting 3-4 days with regular use. Highly recommend these headphones!",
                date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Karthik Iyer"
            }
        ],
        6: [
            {
                rating: 5,
                review: "This gaming console is absolutely phenomenal! The graphics are stunning in 4K, and games load incredibly fast thanks to the SSD. The controller feels premium and responsive. The game library is extensive with amazing exclusives. ElectroShop delivered it safely with proper packaging. Best gaming investment ever!",
                date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Vikram Singh"
            },
            {
                rating: 5,
                review: "Worth every penny! The gaming experience is next-level with ray tracing and smooth 60fps gameplay. The UI is intuitive and easy to navigate. Online multiplayer is seamless with no lag. The exclusive games alone make it worth buying. ElectroShop's customer service was excellent throughout the purchase process.",
                date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Arjun Mehta"
            },
            {
                rating: 5,
                review: "Best console on the market! The performance is incredible, and the graphics are mind-blowing. Load times are almost non-existent. The controller's haptic feedback adds so much immersion to games. Great value considering the technology packed inside. Delivery was quick and secure!",
                date: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Rohan Desai"
            }
        ],
        2: [
            {
                rating: 5,
                review: "Excellent laptop for both gaming and productivity! The RTX 4050 handles all modern games at high settings smoothly. The 16GB RAM is perfect for multitasking and video editing. Display is vibrant with great color accuracy. Keyboard is comfortable for long coding sessions. ElectroShop's price was the best I found online!",
                date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Neha Gupta"
            },
            {
                rating: 5,
                review: "Perfect laptop for my needs! Gaming performance is outstanding, and it handles my work applications effortlessly. The 512GB SSD is fast and spacious. Build quality feels solid and premium. Cooling system works well even during intense gaming. Great purchase from ElectroShop with excellent after-sales support!",
                date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Sanjay Krishnan"
            }
        ],
        5: [
            {
                rating: 5,
                review: "This smartwatch is incredible! Fitness tracking is accurate, and the health monitoring features are very useful. The display is bright and easy to read even in sunlight. Battery lasts 2 days with all features enabled. Seamlessly syncs with my iPhone. ElectroShop delivered it on time with genuine Apple warranty!",
                date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Divya Nair"
            },
            {
                rating: 5,
                review: "Best smartwatch I've used! The fitness features motivate me to stay active. Notifications are convenient, and I love being able to reply to messages from my wrist. The sport band is comfortable for all-day wear. Build quality is excellent as expected from Apple. Highly satisfied with my purchase!",
                date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
                userName: "Rahul Kapoor"
            }
        ]
    };
    localStorage.setItem('productReviews', JSON.stringify(productReviews));
}

// ===== RENDER ALL REVIEWS =====
let showAllReviews = false;

function renderAllReviews() {
    const container = document.getElementById('allReviewsContainer');
    if (!container) return;
    
    const allReviews = [];
    
    // Collect all reviews with product info
    Object.keys(productReviews).forEach(productId => {
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            productReviews[productId].forEach(review => {
                allReviews.push({
                    ...review,
                    product: product
                });
            });
        }
    });
    
    // Sort by date (newest first)
    allReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (allReviews.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--text-secondary); grid-column: 1/-1;">
                <i class="fas fa-star" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.3;"></i>
                <p>No customer reviews yet. Be the first to review a product!</p>
            </div>
        `;
        return;
    }
    
    // Show only 3 reviews initially, or all if expanded
    const reviewsToShow = showAllReviews ? allReviews : allReviews.slice(0, 3);
    
    container.innerHTML = reviewsToShow.map(review => `
        <div class="review-card">
            <div class="review-header">
                <img src="${review.product.img}" alt="${escapeHtml(review.product.name)}" class="review-product-img">
                <div class="review-info">
                    <div class="review-product-name">${escapeHtml(review.product.name)}</div>
                    <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                </div>
            </div>
            <div class="review-meta">
                <div class="review-author">
                    <i class="fas fa-user-circle"></i>
                    ${escapeHtml(review.userName)}
                </div>
                <div class="review-date">${new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
            </div>
            <p class="review-text">${escapeHtml(review.review)}</p>
            <div class="verified-badge">
                <i class="fas fa-check-circle"></i>
                Verified Purchase
            </div>
        </div>
    `).join('');
    
    // Add show more/less button if there are more than 3 reviews
    if (allReviews.length > 3) {
        const buttonContainer = document.getElementById('showMoreReviewsBtn');
        if (buttonContainer) {
            buttonContainer.innerHTML = `
                <button class="show-more-btn" onclick="toggleShowAllReviews()">
                    <i class="fas fa-${showAllReviews ? 'chevron-up' : 'chevron-down'}"></i>
                    ${showAllReviews ? 'Show Less Reviews' : `Show All ${allReviews.length} Reviews`}
                </button>
            `;
            buttonContainer.style.display = 'block';
        }
    } else {
        const buttonContainer = document.getElementById('showMoreReviewsBtn');
        if (buttonContainer) {
            buttonContainer.style.display = 'none';
        }
    }
}

function toggleShowAllReviews() {
    showAllReviews = !showAllReviews;
    renderAllReviews();
    
    // Smooth scroll to reviews section
    if (showAllReviews) {
        document.getElementById('allReviewsContainer').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ===== THEME MANAGEMENT =====
function initializeTheme() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Setup theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update toggle button icon
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-moon';
        } else {
            icon.className = 'fas fa-sun';
        }
    }
    
    // Add smooth transition
    document.body.style.transition = 'background 0.3s ease, color 0.3s ease';
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    
    // Show toast notification
    showToast(`${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated`, 'info');
    
    // Add animation to toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
    }
}

// ===== MOBILE OPTIMIZATIONS =====
function setupMobileOptimizations() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // Add mobile class to body
        document.body.classList.add('mobile-device');
        
        // Disable hover effects on mobile
        document.body.classList.add('touch-device');
        
        // Optimize touch events
        let touchStartX = 0;
        let touchEndX = 0;
        
        const carousel = document.getElementById('carousel');
        if (carousel) {
            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            
            carousel.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });
        }
        
        function handleSwipe() {
            if (touchEndX < touchStartX - 50) {
                slideCarousel(1); // Swipe left
            }
            if (touchEndX > touchStartX + 50) {
                slideCarousel(-1); // Swipe right
            }
        }
    }
    
    // Viewport height fix for mobile browsers
    const setVH = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    // Prevent zoom on double tap for iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, { passive: false });
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const navLinks = document.getElementById('navLinks');
    
    const closeMobileMenu = () => {
        navLinks?.classList.remove('active');
        mobileMenuOverlay?.classList.remove('active');
    };
    
    mobileMenuBtn?.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
    });
    
    mobileMenuOverlay?.addEventListener('click', closeMobileMenu);
    
    // Close menu when clicking on nav links
    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu with close button (X)
    navLinks?.addEventListener('click', (e) => {
        if (e.target === navLinks && window.innerWidth <= 768) {
            const rect = navLinks.getBoundingClientRect();
            if (e.clientX > rect.right - 60 && e.clientY < 60) {
                closeMobileMenu();
            }
        }
    });
    
    // Modal buttons
    document.getElementById('aboutBtn')?.addEventListener('click', () => openModal('aboutModal'));
    document.getElementById('cartBtn')?.addEventListener('click', () => {
        renderCart();
        openModal('cartModal');
    });
    document.getElementById('wishlistBtn')?.addEventListener('click', () => {
        renderWishlist();
        openModal('wishlistModal');
    });
    document.getElementById('userBtn')?.addEventListener('click', () => openModal('userModal'));
    
    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const view = btn.dataset.view;
            const grid = document.getElementById('productGrid');
            if (view === 'list') {
                grid.classList.add('list-view');
            } else {
                grid.classList.remove('list-view');
            }
        });
    });
    
    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

function setupScrollEffects() {
    const nav = document.querySelector('nav');
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            nav?.classList.add('scrolled');
        } else {
            nav?.classList.remove('scrolled');
        }
        
        if (window.pageYOffset > 300) {
            scrollToTopBtn?.classList.add('show');
        } else {
            scrollToTopBtn?.classList.remove('show');
        }
    });
    
    scrollToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== CAROUSEL =====
function renderCarousel() {
    const cp = document.getElementById('carouselProduct');
    if (!cp) return;
    
    const prod = products.find(p => p.id === featuredProducts[carouselIx]);
    cp.innerHTML = `
        <img src="${prod.img}" alt="${escapeHtml(prod.name)}" loading="lazy">
        <h3>${escapeHtml(prod.name)}</h3>
        <div class="stars">${'★'.repeat(prod.stars)}${'☆'.repeat(5 - prod.stars)}</div>
        <div class="price">₹${formatPrice(prod.price)}</div>
        <p>${escapeHtml(prod.desc)}</p>
        <button class="shopbtn" onclick="viewProduct(${prod.id})">View Details</button>
    `;
}

function slideCarousel(delta) {
    carouselIx = (carouselIx + delta + featuredProducts.length) % featuredProducts.length;
    renderCarousel();
}

// Auto-rotate carousel
let carouselTimer = setInterval(() => slideCarousel(1), 5000);
document.getElementById('carousel')?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
document.getElementById('carousel')?.addEventListener('mouseleave', () => {
    carouselTimer = setInterval(() => slideCarousel(1), 5000);
});

// ===== CATEGORIES =====
const categories = ["All", ...new Set(products.map(p => p.cat))];

function renderCategories() {
    const bar = document.getElementById('categoryBar');
    if (!bar) return;
    
    bar.innerHTML = categories.map(c => {
        const active = (filters.cat === c) ? ' active' : '';
        return `<button class="${active}" onclick="filterByCategory('${c}')">${escapeHtml(c)}</button>`;
    }).join('');
}

function populateCategoryDropdown() {
    const dropdown = document.getElementById('categoryDropdown');
    if (!dropdown) return;
    
    dropdown.innerHTML = categories.map(c => 
        `<a href="#products" onclick="filterByCategory('${c}')">${escapeHtml(c)}</a>`
    ).join('');
}

function filterByCategory(cat) {
    filters.cat = cat;
    renderCategories();
    renderProducts();
    showToast(`Showing ${cat} products`, 'info');
}

// ===== SEARCH & FILTERS =====
function searchProducts() {
    filters.search = document.getElementById('searchInput').value.trim().toLowerCase();
    renderProducts();
    if (filters.search) {
        showToast(`Searching for "${filters.search}"`, 'info');
    }
}

function searchFromNav() {
    const searchInput = document.getElementById('navSearchInput');
    if (searchInput) {
        filters.search = searchInput.value.trim().toLowerCase();
        document.getElementById('searchInput').value = searchInput.value;
        renderProducts();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

function searchFromMobile() {
    const searchInput = document.getElementById('mobileSearchInput');
    if (searchInput) {
        filters.search = searchInput.value.trim().toLowerCase();
        document.getElementById('searchInput').value = searchInput.value;
        renderProducts();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

// Show mobile search on mobile devices
if (window.innerWidth <= 768) {
    const mobileSearch = document.getElementById('mobileSearch');
    if (mobileSearch) {
        mobileSearch.style.display = 'block';
    }
}

window.addEventListener('resize', () => {
    const mobileSearch = document.getElementById('mobileSearch');
    if (mobileSearch) {
        if (window.innerWidth <= 768) {
            mobileSearch.style.display = 'block';
        } else {
            mobileSearch.style.display = 'none';
        }
    }
});

function sortProducts(val) {
    filters.sort = val;
    renderProducts();
}

function filterByPrice(val) {
    filters.price = Number(val);
    document.getElementById('priceRangeVal').textContent = formatPrice(val);
    renderProducts();
}

function filterByRating(val) {
    filters.rating = Number(val);
    renderProducts();
}

function clearFilters() {
    filters.price = 500000;
    filters.sort = 'relevance';
    filters.cat = 'All';
    filters.search = '';
    filters.rating = 0;
    
    document.getElementById('priceRange').value = 500000;
    document.getElementById('priceRangeVal').textContent = formatPrice(500000);
    document.getElementById('sortSelect').value = 'relevance';
    document.getElementById('searchInput').value = '';
    document.getElementById('ratingFilter').value = 0;
    
    renderCategories();
    renderProducts();
    showToast('Filters cleared', 'info');
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
    let list = products.filter(p =>
        (filters.cat === "All" || p.cat === filters.cat) &&
        (filters.search === "" || 
         p.name.toLowerCase().includes(filters.search) || 
         p.desc.toLowerCase().includes(filters.search) ||
         p.cat.toLowerCase().includes(filters.search)) &&
        p.price <= filters.price &&
        (filters.rating === 0 || p.rating >= filters.rating)
    );

    // Sorting
    if (filters.sort === 'lowhigh') {
        list.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'highlow') {
        list.sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
    } else if (filters.sort === 'newest') {
        list.sort((a, b) => b.id - a.id);
    }

    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    if (list.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 4rem; color: var(--text-secondary); margin-bottom: 16px;"></i>
                <h3 style="color: var(--text-secondary);">No products found</h3>
                <p style="color: var(--text-secondary); margin-top: 8px;">Try adjusting your filters or search terms</p>
                <button class="shopbtn" onclick="clearFilters()" style="margin-top: 20px;">Clear Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = '';
    list.forEach((prod, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.05}s`;
        const isInWishlist = wishlist.includes(prod.id);
        
        // Get customer reviews
        const avgRating = getAverageRating(prod.id);
        const reviewCount = getReviewCount(prod.id);
        const displayRating = avgRating || prod.rating;
        const displayStars = avgRating ? Math.round(avgRating) : prod.stars;
        
        card.innerHTML = `
            <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" 
                    onclick="toggleWishlist(event, ${prod.id})" 
                    title="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                ${isInWishlist ? '❤' : '♡'} <span class="wishlist-text">${isInWishlist ? 'Saved' : 'Wishlist'}</span>
            </button>
            <img src="${prod.img}" alt="${escapeHtml(prod.name)}" loading="lazy">
            <div class="category">${escapeHtml(prod.cat)}</div>
            <h3>${escapeHtml(prod.name)}</h3>
            <p>${escapeHtml(prod.desc)}</p>
            <div class="price">₹${formatPrice(prod.price)}</div>
            <div class="stars">
                ${'★'.repeat(displayStars)}${'☆'.repeat(5 - displayStars)} 
                (${displayRating})
                ${reviewCount > 0 ? `<span style="color: var(--text-secondary); font-size: 0.85rem;"> • ${reviewCount} review${reviewCount > 1 ? 's' : ''}</span>` : ''}
            </div>
            ${reviewCount > 0 ? `<button class="view-reviews-btn" onclick="viewProductReviews(${prod.id})" style="font-size: 0.85rem; color: var(--primary); background: none; border: none; cursor: pointer; text-decoration: underline; margin-bottom: 8px;">View Customer Reviews</button>` : ''}
            <div class="actions">
                <button class="shopbtn secondary" onclick="viewProduct(${prod.id})">
                    <span><i class="fas fa-eye"></i> View</span>
                </button>
                <button class="shopbtn" onclick="addToCart(${prod.id}, this)">
                    <span><i class="fas fa-shopping-cart"></i> Add</span>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ===== WISHLIST =====
function toggleWishlist(ev, id) {
    ev.stopPropagation();
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(x => x !== id);
        showToast('Removed from wishlist', 'info');
    } else {
        wishlist.push(id);
        showToast('Added to wishlist', 'success');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    renderProducts();
}

function updateWishlistCount() {
    const count = document.getElementById('navWishlistCount');
    if (count) count.textContent = wishlist.length;
}

function renderWishlist() {
    const container = document.getElementById('wishlistItems');
    if (!container) return;
    
    if (wishlist.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: var(--text-secondary);">
                <i class="far fa-heart" style="font-size: 4rem; margin-bottom: 16px;"></i>
                <p>Your wishlist is empty</p>
                <button class="shopbtn" onclick="closeModal('wishlistModal')" style="margin-top: 20px;">
                    Start Shopping
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = wishlist.map(id => {
        const prod = products.find(p => p.id === id);
        if (!prod) return '';
        return `
            <div style="display: flex; gap: 16px; padding: 16px; border-bottom: 1px solid var(--border); align-items: center;">
                <img src="${prod.img}" alt="${escapeHtml(prod.name)}" style="width: 80px; height: 80px; object-fit: contain; border-radius: var(--radius-md);">
                <div style="flex: 1;">
                    <h4 style="margin-bottom: 4px;">${escapeHtml(prod.name)}</h4>
                    <div class="price" style="font-size: 1.1rem; margin-bottom: 8px;">₹${formatPrice(prod.price)}</div>
                    <button class="shopbtn" onclick="addToCart(${id}); closeModal('wishlistModal');" style="padding: 6px 12px; font-size: 0.9rem;">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
                <button onclick="toggleWishlist(event, ${id}); renderWishlist();" style="background: none; border: none; color: var(--danger); font-size: 1.5rem;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    }).join('');
}

// ===== CART =====
function addToCart(id, btn) {
    cart.push(id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    if (btn) {
        btn.classList.add('added-anim');
        setTimeout(() => btn.classList.remove('added-anim'), 600);
    }
    
    showToast('Added to cart', 'success');
}

function updateCartCount() {
    const count = document.getElementById('cartCount');
    if (count) count.textContent = cart.length;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: var(--text-secondary);">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; margin-bottom: 16px;"></i>
                <p>Your cart is empty</p>
                <button class="shopbtn" onclick="closeModal('cartModal')" style="margin-top: 20px;">
                    Start Shopping
                </button>
            </div>
        `;
        if (cartTotal) cartTotal.innerHTML = '';
        if (checkoutBtn) checkoutBtn.style.display = 'none';
        return;
    }

    let total = 0;
    const uniq = [...new Set(cart)];
    
    cartItems.innerHTML = uniq.map(id => {
        const prod = products.find(p => p.id === id);
        if (!prod) return '';
        const qty = cart.filter(i => i === id).length;
        const itemTotal = prod.price * qty;
        total += itemTotal;

        return `
            <div style="display: flex; gap: 16px; align-items: center;">
                <img src="${prod.img}" alt="${escapeHtml(prod.name)}">
                <div style="flex: 1;">
                    <h4 style="margin-bottom: 4px;">${escapeHtml(prod.name)}</h4>
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 8px;">
                        ₹${formatPrice(prod.price)} × ${qty}
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button onclick="updateCartQty(${id}, -1)" style="background: var(--bg); border: none; width: 28px; height: 28px; border-radius: 50%; font-weight: bold;">-</button>
                        <span style="font-weight: 600; min-width: 30px; text-align: center;">${qty}</span>
                        <button onclick="updateCartQty(${id}, 1)" style="background: var(--primary); color: white; border: none; width: 28px; height: 28px; border-radius: 50%; font-weight: bold;">+</button>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; font-size: 1.1rem; color: var(--primary); margin-bottom: 8px;">
                        ₹${formatPrice(itemTotal)}
                    </div>
                    <button onclick="removeFromCart(${id})" style="background: none; border: none; color: var(--danger); font-size: 0.9rem; cursor: pointer;">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    }).join('');

    if (cartTotal) {
        cartTotal.innerHTML = `
            <div style="display: flex; justify-content: space-between; padding: 16px 0; border-top: 2px solid var(--border);">
                <span style="font-size: 1.2rem;">Total Amount:</span>
                <span style="font-size: 1.5rem; color: var(--primary);">₹${formatPrice(total)}</span>
            </div>
        `;
    }
    
    if (checkoutBtn) checkoutBtn.style.display = 'inline-block';
}

function updateCartQty(id, delta) {
    const index = cart.indexOf(id);
    if (delta > 0) {
        cart.push(id);
    } else if (delta < 0 && index !== -1) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showToast('Removed from cart', 'info');
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    const total = cart.reduce((sum, id) => {
        const prod = products.find(p => p.id === id);
        return sum + (prod ? prod.price : 0);
    }, 0);
    
    // Get purchased products
    const purchasedProducts = [...new Set(cart)].map(id => products.find(p => p.id === id));
    
    showToast(`Order placed successfully! Total: ₹${formatPrice(total)}`, 'success');
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    
    // Close cart modal
    closeModal('cartModal');
    
    // Show review modal after 2 seconds
    setTimeout(() => {
        showReviewModal(purchasedProducts);
    }, 2000);
}

// ===== PRODUCT DETAILS =====
function viewProduct(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    
    const modal = document.getElementById('productModal');
    const details = document.getElementById('modalDetails');
    
    if (!details) return;
    
    const isInWishlist = wishlist.includes(id);
    
    details.innerHTML = `
        <div style="text-align: center;">
            <img src="${prod.img}" alt="${escapeHtml(prod.name)}" 
                 style="width: 100%; max-width: 300px; height: 250px; object-fit: contain; border-radius: var(--radius-lg); margin-bottom: 20px;">
            <h3 id="productTitle" style="font-size: 1.5rem; margin-bottom: 8px;">${escapeHtml(prod.name)}</h3>
            <div class="category" style="margin-bottom: 12px;">${escapeHtml(prod.cat)}</div>
            <div class="stars" style="margin-bottom: 12px;">${'★'.repeat(prod.stars)}${'☆'.repeat(5 - prod.stars)} (${prod.rating}/5)</div>
            <p style="color: var(--text-secondary); margin-bottom: 16px; line-height: 1.6;">${escapeHtml(prod.desc)}</p>
            <div class="price" style="font-size: 2rem; margin-bottom: 20px;">₹${formatPrice(prod.price)}</div>
            <div style="display: flex; gap: 12px; justify-content: center;">
                <button class="shopbtn" onclick="addToCart(${id}); closeModal('productModal');" style="flex: 1; max-width: 200px;">
                    <span><i class="fas fa-shopping-cart"></i> Add to Cart</span>
                </button>
                <button class="shopbtn secondary" onclick="toggleWishlist(event, ${id}); viewProduct(${id});" style="flex: 1; max-width: 200px;">
                    <span><i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i> 
                    ${isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                </button>
            </div>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border); text-align: left;">
                <h4 style="margin-bottom: 12px;">Product Features:</h4>
                <ul style="color: var(--text-secondary); line-height: 1.8; padding-left: 20px;">
                    <li>100% Genuine Product</li>
                    <li>1 Year Manufacturer Warranty</li>
                    <li>Free Shipping & Easy Returns</li>
                    <li>Cash on Delivery Available</li>
                </ul>
            </div>
        </div>
    `;
    openModal('productModal');
}

// ===== REVIEW SYSTEM =====
function showReviewModal(products) {
    const reviewProducts = document.getElementById('reviewProducts');
    if (!reviewProducts) return;
    
    reviewProducts.innerHTML = products.map(prod => `
        <div class="review-item" data-product-id="${prod.id}">
            <div style="display: flex; gap: 16px; align-items: center; margin-bottom: 16px; padding: 16px; background: var(--bg); border-radius: var(--radius-lg);">
                <img src="${prod.img}" alt="${escapeHtml(prod.name)}" style="width: 60px; height: 60px; object-fit: contain; border-radius: var(--radius-md);">
                <div style="flex: 1;">
                    <h4 style="margin-bottom: 4px; font-size: 1rem;">${escapeHtml(prod.name)}</h4>
                    <div style="color: var(--text-secondary); font-size: 0.9rem;">${escapeHtml(prod.cat)}</div>
                </div>
            </div>
            <div class="rating-input" style="margin-bottom: 16px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Your Rating:</label>
                <div class="star-rating" data-product-id="${prod.id}">
                    ${[5, 4, 3, 2, 1].map(star => `
                        <input type="radio" id="star${star}-${prod.id}" name="rating-${prod.id}" value="${star}" />
                        <label for="star${star}-${prod.id}" title="${star} stars">
                            <i class="fas fa-star"></i>
                        </label>
                    `).join('')}
                </div>
            </div>
            <div style="margin-bottom: 24px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Your Review:</label>
                <textarea 
                    id="review-text-${prod.id}" 
                    placeholder="Share your experience with this product..."
                    style="width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-md); min-height: 80px; font-family: inherit; background: var(--card-bg); color: var(--text-primary); resize: vertical;"
                ></textarea>
            </div>
        </div>
    `).join('<hr style="border: none; border-top: 1px solid var(--border); margin: 24px 0;">');
    
    openModal('reviewModal');
}

function submitReviews() {
    const reviewItems = document.querySelectorAll('.review-item');
    let reviewsSubmitted = 0;
    
    reviewItems.forEach(item => {
        const productId = item.dataset.productId;
        const rating = document.querySelector(`input[name="rating-${productId}"]:checked`);
        const reviewText = document.getElementById(`review-text-${productId}`).value;
        
        if (rating || reviewText) {
            reviewsSubmitted++;
            
            // Store review in localStorage
            if (!productReviews[productId]) {
                productReviews[productId] = [];
            }
            
            productReviews[productId].push({
                rating: rating ? parseInt(rating.value) : 0,
                review: reviewText,
                date: new Date().toISOString(),
                userName: 'Customer' // In real app, use actual user name
            });
            
            localStorage.setItem('productReviews', JSON.stringify(productReviews));
            
            console.log('Review submitted:', {
                productId,
                rating: rating ? rating.value : null,
                review: reviewText
            });
        }
    });
    
    if (reviewsSubmitted > 0) {
        showToast(`Thank you! ${reviewsSubmitted} review${reviewsSubmitted > 1 ? 's' : ''} submitted successfully! 🌟`, 'success');
        // Re-render products to show new reviews
        renderProducts();
        // Re-render all reviews section
        renderAllReviews();
    } else {
        showToast('No reviews to submit', 'info');
    }
    
    closeModal('reviewModal');
}

// Get average rating for a product
function getAverageRating(productId) {
    const reviews = productReviews[productId];
    if (!reviews || reviews.length === 0) return null;
    
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
}

// Get review count for a product
function getReviewCount(productId) {
    return productReviews[productId] ? productReviews[productId].length : 0;
}

// View product reviews
function viewProductReviews(productId) {
    const prod = products.find(p => p.id === productId);
    const reviews = productReviews[productId] || [];
    
    if (reviews.length === 0) {
        showToast('No reviews yet for this product', 'info');
        return;
    }
    
    const modal = document.getElementById('productModal');
    const details = document.getElementById('modalDetails');
    
    if (!details) return;
    
    const avgRating = getAverageRating(productId);
    
    details.innerHTML = `
        <div>
            <div style="text-align: center; margin-bottom: 24px;">
                <img src="${prod.img}" alt="${escapeHtml(prod.name)}" 
                     style="width: 100px; height: 100px; object-fit: contain; border-radius: var(--radius-md); margin-bottom: 12px;">
                <h3 style="font-size: 1.3rem; margin-bottom: 8px;">${escapeHtml(prod.name)}</h3>
                <div style="font-size: 1.5rem; color: var(--accent); margin-bottom: 8px;">
                    ${'★'.repeat(Math.round(avgRating))}${'☆'.repeat(5 - Math.round(avgRating))}
                </div>
                <div style="font-size: 1.2rem; font-weight: 600; color: var(--text-primary);">
                    ${avgRating} out of 5
                </div>
                <div style="color: var(--text-secondary); font-size: 0.9rem;">
                    Based on ${reviews.length} customer review${reviews.length > 1 ? 's' : ''}
                </div>
            </div>
            
            <h4 style="margin-bottom: 16px; color: var(--text-primary);">Customer Reviews</h4>
            <div style="max-height: 400px; overflow-y: auto;">
                ${reviews.map(review => `
                    <div style="padding: 16px; background: var(--bg); border-radius: var(--radius-md); margin-bottom: 12px; border: 1px solid var(--border);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                            <div>
                                <div style="font-weight: 600; color: var(--text-primary);">${escapeHtml(review.userName)}</div>
                                <div style="color: var(--accent); font-size: 0.9rem;">
                                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                                </div>
                            </div>
                            <div style="color: var(--text-secondary); font-size: 0.85rem;">
                                ${new Date(review.date).toLocaleDateString()}
                            </div>
                        </div>
                        ${review.review ? `<p style="color: var(--text-secondary); line-height: 1.6; margin: 0;">${escapeHtml(review.review)}</p>` : ''}
                    </div>
                `).join('')}
            </div>
            
            <div style="margin-top: 20px; text-align: center;">
                <button class="shopbtn" onclick="closeModal('productModal')" style="padding: 10px 24px;">
                    <span>Close</span>
                </button>
            </div>
        </div>
    `;
    
    openModal('productModal');
}

// ===== MODALS =====
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Close modal on outside click
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
});

// ===== NEWSLETTER =====
function subscribeNewsletter(event) {
    event.preventDefault();
    const emailInput = event.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    // Validate Gmail address
    if (!email.endsWith('@gmail.com')) {
        showToast('Please enter a valid Gmail address', 'error');
        return;
    }
    
    // Store subscription (you can send this to a backend later)
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers')) || [];
    
    if (subscribers.includes(email)) {
        showToast('You are already subscribed!', 'info');
    } else {
        subscribers.push(email);
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
        showToast(`🎉 Thank you for subscribing! Welcome to ElectroShop family!`, 'success');
    }
    
    event.target.reset();
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) {
        const newContainer = document.createElement('div');
        newContainer.id = 'toastContainer';
        newContainer.className = 'toast-container';
        document.body.appendChild(newContainer);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.info}"></i>
        <span>${escapeHtml(message)}</span>
    `;
    
    const toastContainer = document.getElementById('toastContainer');
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== UTILITY FUNCTIONS =====
function escapeHtml(str) {
    if (!str && str !== 0) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
}

function formatPrice(price) {
    return Number(price).toLocaleString('en-IN');
}

// ===== SCROLL TO TOP =====
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollToTopBtn);

// ===== PERFORMANCE OPTIMIZATION =====
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    // Observe images after they're rendered
    setTimeout(() => {
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }, 100);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Escape key closes modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            closeModal(modal.id);
        });
    }
    
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('navSearchInput')?.focus();
    }
    
    // Ctrl/Cmd + D for dark mode toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        toggleTheme();
    }
});

// ===== ANALYTICS (Placeholder) =====
function trackEvent(category, action, label) {
    console.log('Analytics Event:', { category, action, label });
    // Integrate with Google Analytics or other analytics service
}

// Track page view
trackEvent('Page', 'View', 'Home');

console.log('%c🛒 ElectroShop - Professional E-commerce Platform', 'color: #38bf83; font-size: 16px; font-weight: bold;');
console.log('%cVersion 2.0 - Market Ready', 'color: #2874f0; font-size: 12px;');
console.log('%c💡 Keyboard Shortcuts:', 'color: #667eea; font-size: 14px; font-weight: bold;');
console.log('%c  • Ctrl/Cmd + K: Search', 'color: #764ba2; font-size: 12px;');
console.log('%c  • Ctrl/Cmd + D: Toggle Dark Mode', 'color: #764ba2; font-size: 12px;');
console.log('%c  • Esc: Close Modals', 'color: #764ba2; font-size: 12px;');
