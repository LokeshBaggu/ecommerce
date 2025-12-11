// Main application initialization and utilities
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize Supabase client
    await initializeSupabase();
    
    // Initialize authentication
    await checkAuthStatus();
    
    // Initialize cart
    initializeCart();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup global event listeners
    setupGlobalListeners();
    
    // Page-specific initialization
    await initializeCurrentPage();
    
    // Load initial content
    await loadPageContent();
});

async function initializeSupabase() {
    try {
        // Check if Supabase tables exist, create if needed
        await createSupabaseTables();
        console.log('Supabase initialized successfully');
    } catch (error) {
        console.error('Error initializing Supabase:', error);
        // Continue with local storage fallback
        console.log('Using local storage fallback');
    }
}

async function createSupabaseTables() {
    try {
        // Create products table
        const { error: productsError } = await supabase
            .rpc('create_products_table');
        
        if (productsError) console.error('Error creating products table:', productsError);
        
        // Create user_carts table
        const { error: cartsError } = await supabase
            .rpc('create_user_carts_table');
        
        if (cartsError) console.error('Error creating user_carts table:', cartsError);
        
        // Create orders table
        const { error: ordersError } = await supabase
            .rpc('create_orders_table');
        
        if (ordersError) console.error('Error creating orders table:', ordersError);
        
        // Create affiliate_clicks table
        const { error: clicksError } = await supabase
            .rpc('create_affiliate_clicks_table');
        
        if (clicksError) console.error('Error creating affiliate_clicks table:', clicksError);
        
    } catch (error) {
        console.error('Error creating Supabase tables:', error);
    }
}

function setupMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const bars = mobileMenu.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'rotate(0deg) translate(0, 0)';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'rotate(0deg) translate(0, 0)';
            }
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenu.querySelectorAll('.bar').forEach((bar, index) => {
                    bar.style.transform = 'rotate(0deg) translate(0, 0)';
                    if (index === 1) bar.style.opacity = '1';
                });
            });
        });
    }
}

function setupGlobalListeners() {
    // Navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all nav links
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Back to top button (if needed)
    window.addEventListener('scroll', function() {
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.style.display = 'block';
            } else {
                backToTop.style.display = 'none';
            }
        }
    });
}

async function initializeCurrentPage() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const pageType = currentPath.replace('.html', '');
    
    switch (pageType) {
        case 'index':
        case '':
            await initializeHomePage();
            break;
        case 'products':
            await initializeProductsPage();
            break;
        case 'product-detail':
            // Handled in product-detail.js
            break;
        case 'cart':
            await initializeCartPage();
            break;
        case 'login':
            initializeAuthPage();
            break;
        default:
            console.log(`Page type: ${pageType}`);
    }
}

async function loadPageContent() {
    // Load featured products on home page
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPath === 'index.html' || currentPath === '') {
        try {
            const featuredProducts = await getProducts(null, null, 'name', 1, 8);
            displayProducts(featuredProducts, 'featured-products');
        } catch (error) {
            console.error('Error loading featured products:', error);
        }
    }
    
    // Update cart count
    updateCartCount();
}

async function initializeHomePage() {
    console.log('Initializing home page');
    
    // Animate elements on scroll
    setupScrollAnimations();
    
    // Load categories
    setupCategoryFilters();
}

async function initializeProductsPage() {
    console.log('Initializing products page');
    
    // Setup search and filters
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');
    
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(async () => {
                const searchTerm = this.value.trim();
                const category = categoryFilter ? categoryFilter.value : '';
                const sort = sortSelect ? sortSelect.value : 'name';
                
                const products = await getProducts(category, searchTerm, sort, 1, 12);
                displayProducts(products, 'products-grid');
                
                // Update pagination
                const totalProducts = await getProducts(category, searchTerm, sort, 1, 9999);
                updatePagination(1, totalProducts.length);
            }, 300);
        });
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', async function() {
            const category = this.value;
            const searchTerm = searchInput ? searchInput.value.trim() : '';
            const sort = sortSelect ? sortSelect.value : 'name';
            
            const products = await getProducts(category, searchTerm, sort, 1, 12);
            displayProducts(products, 'products-grid');
            
            const totalProducts = await getProducts(category, searchTerm, sort, 1, 9999);
            updatePagination(1, totalProducts.length);
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', async function() {
            const sort = this.value;
            const category = categoryFilter ? categoryFilter.value : '';
            const searchTerm = searchInput ? searchInput.value.trim() : '';
            
            const products = await getProducts(category, searchTerm, sort, 1, 12);
            displayProducts(products, 'products-grid');
            
            const totalProducts = await getProducts(category, searchTerm, sort, 1, 9999);
            updatePagination(1, totalProducts.length);
        });
    }
    
    // Load initial products
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || '';
    const search = urlParams.get('search') || '';
    const sort = urlParams.get('sort') || 'name';
    const page = parseInt(urlParams.get('page')) || 1;
    
    if (category && categoryFilter) {
        categoryFilter.value = category;
    }
    
    if (search && searchInput) {
        searchInput.value = search;
    }
    
    if (sort && sortSelect) {
        sortSelect.value = sort;
    }
    
    const products = await getProducts(category, search, sort, page, 12);
    displayProducts(products, 'products-grid');
    
    const totalProducts = await getProducts(category, search, sort, 1, 9999);
    updatePagination(page, totalProducts.length);
}

async function initializeCartPage() {
    console.log('Initializing cart page');
    updateCartDisplay();
}

function initializeAuthPage() {
    console.log('Initializing auth page');
    
    // Check if user is already logged in
    checkAuthStatus().then(() => {
        const { data: { session } } = supabase.auth.getSession();
        if (session) {
            // Redirect to home if already logged in
            window.location.href = 'index.html';
        }
    });
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

function setupCategoryFilters() {
    // Add click handlers to category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('onclick').match(/filterProducts\('([^']+)'\)/)[1];
            
            // Remove active state from all cards
            document.querySelectorAll('.category-card').forEach(c => {
                c.classList.remove('active');
            });
            
            // Add active state to clicked card
            this.classList.add('active');
            
            // Filter products
            filterProducts(category);
            
            // Smooth scroll to products section
            document.getElementById('featured-products').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Utility functions
function showLoading(element) {
    if (typeof element === 'string') {
        element = document.getElementById(element);
    }
    
    if (element) {
        element.innerHTML = '<div class="loading"></div> Loading...';
    }
}

function hideLoading(element) {
    if (typeof element === 'string') {
        element = document.getElementById(element);
    }
    
    if (element) {
        // Remove loading state - this depends on specific implementation
        const loading = element.querySelector('.loading');
        if (loading) {
            loading.remove();
        }
    }
}

function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(price);
}

function formatDate(dateString) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(dateString));
}

// Error handling utility
function handleError(error, context = 'General error') {
    console.error(`Error in ${context}:`, error);
    
    let userMessage = 'An unexpected error occurred. Please try again.';
    
    if (error.message) {
        if (error.message.includes('network')) {
            userMessage = 'Network error. Please check your connection and try again.';
        } else if (error.message.includes('auth')) {
            userMessage = 'Authentication error. Please log in again.';
        } else if (error.code === 'PGRST116') {
            userMessage = 'Data not found.';
        }
    }
    
    showMessage(userMessage, 'error');
}

// Export main functions for global access
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.formatPrice = formatPrice;
window.formatDate = formatDate;
window.handleError = handleError;
window.setupScrollAnimations = setupScrollAnimations;