// Sample products data with affiliate links
const sampleProducts = [
    {
        id: 1,
        name: "Apple iPhone 15 Pro Max",
        description: "Experience the power of the latest iPhone with A17 Pro chip, advanced camera system, and titanium design.",
        price: 1199.99,
        originalPrice: 1299.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1695902571547-7e8d5d5a1d81?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        reviews: 1250,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/iPhone-15-Pro-Max/dp/B0CHX1W1XY",
        specifications: [
            "6.7-inch Super Retina XDR display",
            "A17 Pro chip with 6-core GPU",
            "48MP main camera with 5x telephoto",
            "Titanium frame and glass back",
            "USB-C connector"
        ],
        additionalImages: [
            "https://images.unsplash.com/photo-1695902571547-7e8d5d5a1d81?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
            "https://images.unsplash.com/photo-1592899678534-256f465f65f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        ]
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        description: "The ultimate Android smartphone with S Pen, 200MP camera, and Galaxy AI features.",
        price: 1299.99,
        originalPrice: 1449.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1701149481201-67ab0f592f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        reviews: 890,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Samsung-Galaxy-S24-Ultra/dp/B0CN8B9Z3S",
        specifications: [
            "6.8-inch Dynamic AMOLED 2X display",
            "Snapdragon 8 Gen 3 processor",
            "200MP main camera with AI enhancements",
            "S Pen included",
            "5000mAh battery with 45W charging"
        ],
        additionalImages: [
            "https://images.unsplash.com/photo-1701149481201-67ab0f592f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
        ]
    },
    {
        id: 3,
        name: "Sony WH-1000XM5 Wireless Headphones",
        description: "Industry-leading noise cancellation with 30 hours of battery life and premium sound quality.",
        price: 399.99,
        originalPrice: 449.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1613428013758-9db617a78b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.9,
        reviews: 2345,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Sony-WH-1000XM5-Canceling-Headphones-Hands-Free/dp/B09XS7KYBQ",
        specifications: [
            "Industry-leading noise cancellation",
            "30 hours battery life",
            "Hi-Res Audio with LDAC support",
            "Touch controls and speak-to-chat",
            "Wearing detection"
        ]
    },
    {
        id: 4,
        name: "Levi's 501 Original Fit Jeans",
        description: "Classic straight fit jeans with signature Levi's quality and timeless style.",
        price: 69.50,
        originalPrice: 89.50,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        reviews: 1567,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Levis-Mens-501-Original-Jeans/dp/B07G9K8L9P",
        specifications: [
            "100% cotton denim",
            "Classic straight fit",
            "Button fly closure",
            "Signature Levi's stitching",
            "Machine washable"
        ]
    },
    {
        id: 5,
        name: "Dyson V15 Detect Absolute Vacuum",
        description: "Cordless vacuum with laser dust detection, powerful suction, and up to 60 minutes runtime.",
        price: 699.99,
        originalPrice: 749.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1586234339629-3bc8e4a2a2cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        reviews: 789,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Dyson-Detect-Absolute-cordless-vacuum/dp/B08N5XMR1G",
        specifications: [
            "125,000 RPM motor",
            "Laser dust detection",
            "60 minutes runtime",
            "LCD screen with real-time feedback",
            "Whole-machine filtration"
        ]
    },
    {
        id: 6,
        name: "Instant Pot Duo 7-in-1 Pressure Cooker",
        description: "Multi-functional pressure cooker that serves as pressure cooker, slow cooker, rice cooker, and more.",
        price: 99.99,
        originalPrice: 119.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1598928508446-7e2689418d96?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        reviews: 3456,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Instant-Pot-Duo-7-in-1-Electric/dp/B01MQV24GM",
        specifications: [
            "7-in-1 functionality",
            "6-quart capacity",
        "Pressure cook, slow cook, rice cooker",
            "Stainless steel inner pot",
            "12 safety features"
        ]
    },
    {
        id: 7,
        name: "Atomic Habits by James Clear",
        description: "Transform your life with small changes using the science of habit formation.",
        price: 12.99,
        originalPrice: 16.99,
        category: "books",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.9,
        reviews: 4567,
        platform: "amazon",
        affiliateLink: "https://www.amazon.com/Atomic-Habits-Proven-Build-Break/dp/0735211299",
        specifications: [
            "Paperback format",
            "320 pages",
            "Published by Avery",
            "English language",
            "Self-help/Personal development"
        ]
    },
    {
        id: 8,
        name: "Nike Air Max 270 React",
        description: "Premium running shoes with React foam cushioning and iconic Air Max bubble.",
        price: 149.99,
        originalPrice: 169.99,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        reviews: 1234,
        platform: "nike",
        affiliateLink: "https://www.nike.com/t/air-max-270-react-mens-shoes-6gK8m1/CZ6474-002",
        specifications: [
            "React foam midsole",
            "Air Max heel unit",
            "Flyknit upper",
            "Rubber outsole",
            "Breathable design"
        ]
    }
];

// Load sample products into Supabase (run once)
async function loadSampleProducts() {
    try {
        // Check if products already exist
        const { data, error } = await supabase
            .from('products')
            .select('id')
            .limit(1);
        
        if (error || !data || data.length === 0) {
            // Insert all sample products
            const { error: insertError } = await supabase
                .from('products')
                .insert(sampleProducts);
            
            if (insertError) {
                console.error('Error inserting products:', insertError);
            } else {
                console.log('Sample products loaded successfully');
            }
        }
    } catch (error) {
        console.error('Error loading sample products:', error);
        // Fallback to local storage
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
}

// Get all products
async function getProducts(category = null, search = null, sort = 'name', page = 1, limit = 12) {
    try {
        let query = supabase
            .from('products')
            .select('*')
            .range((page - 1) * limit, page * limit - 1);
        
        // Apply filters
        if (category) {
            query = query.eq('category', category);
        }
        
        if (search) {
            query = query.ilike('name', `%${search}%`);
        }
        
        // Apply sorting
        switch (sort) {
            case 'price-low':
                query = query.order('price', { ascending: true });
                break;
            case 'price-high':
                query = query.order('price', { ascending: false });
                break;
            case 'name':
            default:
                query = query.order('name', { ascending: true });
                break;
        }
        
        const { data, error } = await query;
        
        if (error) throw error;
        
        // Fallback to local storage if Supabase fails
        if (!data || data.length === 0) {
            const localProducts = JSON.parse(localStorage.getItem('products') || '[]');
            let filteredProducts = localProducts;
            
            if (category) {
                filteredProducts = filteredProducts.filter(p => p.category === category);
            }
            
            if (search) {
                filteredProducts = filteredProducts.filter(p => 
                    p.name.toLowerCase().includes(search.toLowerCase())
                );
            }
            
            // Apply sorting
            filteredProducts.sort((a, b) => {
                switch (sort) {
                    case 'price-low':
                        return a.price - b.price;
                    case 'price-high':
                        return b.price - a.price;
                    case 'name':
                    default:
                        return a.name.localeCompare(b.name);
                }
            });
            
            // Apply pagination
            const start = (page - 1) * limit;
            const end = start + limit;
            return filteredProducts.slice(start, end);
        }
        
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Get single product by ID
async function getProductById(id) {
    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error && error.code !== 'PGRST116') throw error;
        
        // Fallback to local storage
        if (!data) {
            const localProducts = JSON.parse(localStorage.getItem('products') || '[]');
            return localProducts.find(p => p.id == id) || null;
        }
        
        return data;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
}

// Get related products
async function getRelatedProducts(productId, limit = 4) {
    const product = await getProductById(productId);
    if (!product) return [];
    
    const relatedProducts = await getProducts(product.category, null, 'name', 1, limit + 1);
    return relatedProducts.filter(p => p.id != productId).slice(0, limit);
}

// Display products
function displayProducts(products, containerId = 'featured-products') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #6b7280;">No products found.</p>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.originalPrice ? `<span class="product-badge">${((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0)}% OFF</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span>(${product.reviews.toLocaleString()})</span>
                </div>
                <div class="product-platform">
                    <i class="fas fa-${getPlatformIcon(product.platform)} platform-icon"></i>
                    ${getPlatformName(product.platform)}
                </div>
            </div>
        </div>
    `).join('');
}

// Get platform icon
function getPlatformIcon(platform) {
    const icons = {
        amazon: 'fa-shopping-bag',
        flipkart: 'fa-shopping-cart',
        ebay: 'fa-store',
        nike: 'fa-running'
    };
    return icons[platform] || 'fa-globe';
}

// Get platform name
function getPlatformName(platform) {
    const names = {
        amazon: 'Amazon',
        flipkart: 'Flipkart',
        ebay: 'eBay',
        nike: 'Nike'
    };
    return names[platform] || platform.charAt(0).toUpperCase() + platform.slice(1);
}

// Filter products by category
async function filterProducts(category) {
    const products = await getProducts(category);
    displayProducts(products, 'featured-products');
    
    // Update URL
    const url = new URL(window.location);
    if (category) {
        url.searchParams.set('category', category);
    } else {
        url.searchParams.delete('category');
    }
    window.history.replaceState({}, '', url);
    
    // Update active category
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.backgroundColor = category === card.onclick.toString().match(/'([^']+)'/)[1] ? '#2563eb' : 'white';
        card.style.color = category === card.onclick.toString().match(/'([^']+)'/)[1] ? 'white' : '#1e293b';
    });
}

// View product details
async function viewProduct(id) {
    const product = await getProductById(id);
    if (product) {
        localStorage.setItem('currentProduct', JSON.stringify(product));
        window.location.href = `product-detail.html?id=${id}`;
    }
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', async function() {
    const currentPage = document.querySelector('.nav-link.active')?.textContent.toLowerCase() || 'home';
    
    if (currentPage === 'home' || currentPage === 'products') {
        const featuredProducts = await getProducts(null, null, 'name', 1, 8);
        displayProducts(featuredProducts, 'featured-products');
    }
    
    // Setup search and filters for products page
    setupProductFilters();
});

function setupProductFilters() {
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');
    
    if (!searchInput || !categoryFilter || !sortSelect) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(async () => {
            const searchTerm = this.value.trim();
            const category = categoryFilter.value;
            const sort = sortSelect.value;
            
            const products = await getProducts(category, searchTerm, sort);
            displayProducts(products, 'products-grid');
            updatePagination(1, products.length);
        }, 300);
    });
    
    categoryFilter.addEventListener('change', async function() {
        const category = this.value;
        const searchTerm = searchInput.value.trim();
        const sort = sortSelect.value;
        
        const products = await getProducts(category, searchTerm, sort);
        displayProducts(products, 'products-grid');
        updatePagination(1, products.length);
    });
    
    sortSelect.addEventListener('change', async function() {
        const sort = this.value;
        const category = categoryFilter.value;
        const searchTerm = searchInput.value.trim();
        
        const products = await getProducts(category, searchTerm, sort);
        displayProducts(products, 'products-grid');
        updatePagination(1, products.length);
    });
}

function updatePagination(currentPage, totalItems, itemsPerPage = 12) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (!pagination || totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    
    let paginationHTML = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    // Previous button
    paginationHTML += `<button class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>Previous</button>`;
    
    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    paginationHTML += `<button class="pagination-btn ${currentPage === totalPages ? 'disabled' : ''}" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;
    
    pagination.innerHTML = paginationHTML;
}

async function changePage(page) {
    const searchTerm = document.getElementById('search-input')?.value.trim() || '';
    const category = document.getElementById('category-filter')?.value || '';
    const sort = document.getElementById('sort-select')?.value || 'name';
    
    const products = await getProducts(category, searchTerm, sort, page);
    displayProducts(products, 'products-grid');
    updatePagination(page, products.length > 12 ? products.length * page : products.length);
}

// Export functions for global access
window.getProducts = getProducts;
window.getProductById = getProductById;
window.getRelatedProducts = getRelatedProducts;
window.displayProducts = displayProducts;
window.filterProducts = filterProducts;
window.viewProduct = viewProduct;
window.changePage = changePage;