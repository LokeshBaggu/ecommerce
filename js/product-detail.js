// Product detail page functionality
document.addEventListener('DOMContentLoaded', async function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        await loadProductDetails(productId);
    } else {
        // Redirect to products page if no product ID
        window.location.href = 'products.html';
    }
});

async function loadProductDetails(productId) {
    const product = await getProductById(productId);
    if (!product) {
        showMessage('Product not found', 'error');
        window.location.href = 'products.html';
        return;
    }
    
    // Populate product details
    document.getElementById('product-title').textContent = product.name;
    document.getElementById('product-price').innerHTML = `
        $${product.price.toFixed(2)}
        ${product.originalPrice ? `<span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
    `;
    
    // Rating stars
    const ratingElement = document.getElementById('product-rating');
    if (ratingElement) {
        const fullStars = Math.floor(product.rating);
        const hasHalfStar = product.rating % 1 !== 0;
        let stars = '★'.repeat(fullStars);
        if (hasHalfStar) stars += '☆';
        stars += '☆'.repeat(5 - Math.ceil(product.rating));
        ratingElement.innerHTML = stars;
    }
    
    document.getElementById('product-reviews-count').textContent = `(${product.reviews.toLocaleString()} reviews)`;
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('main-product-image').src = product.image;
    document.getElementById('buy-now-button').href = product.affiliateLink;
    
    // Load specifications
    const specsContainer = document.getElementById('product-specifications');
    if (specsContainer && product.specifications) {
        specsContainer.innerHTML = product.specifications.map(spec => `<li>${spec}</li>`).join('');
    }
    
    // Load additional images
    loadProductImages(product.additionalImages || []);
    
    // Load related products
    loadRelatedProducts(productId);
    
    // Setup platform redirect
    setupPlatformRedirect(product.platform, product.affiliateLink);
}

function loadProductImages(additionalImages) {
    const thumbnailContainer = document.querySelector('.thumbnail-images');
    if (!thumbnailContainer) return;
    
    if (additionalImages.length === 0) {
        thumbnailContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #6b7280;">No additional images</p>';
        return;
    }
    
    const allImages = [document.getElementById('main-product-image').src, ...additionalImages];
    
    thumbnailContainer.innerHTML = allImages.map((imageSrc, index) => `
        <div class="thumbnail-image ${index === 0 ? 'active' : ''}" onclick="changeMainImage(${index}, '${imageSrc}')">
            <img src="${imageSrc}" alt="Product thumbnail" loading="lazy">
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.thumbnail-image').forEach((thumb, index) => {
        thumb.addEventListener('click', () => changeMainImage(index, allImages[index]));
    });
}

function changeMainImage(index, imageSrc) {
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail-image');
    
    if (mainImage) {
        mainImage.src = imageSrc;
        mainImage.alt = `Product image ${index + 1}`;
    }
    
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

async function loadRelatedProducts(productId) {
    const relatedProducts = await getRelatedProducts(productId, 4);
    displayProducts(relatedProducts, 'related-products');
    
    // Add click handlers to related products
    document.querySelectorAll('#related-products .product-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
                const productId = parseInt(this.getAttribute('onclick').match(/viewProduct\((\d+)\)/)[1]);
                viewProduct(productId);
            }
        });
    });
}

function setupPlatformRedirect(defaultPlatform, defaultLink) {
    // Set up platform buttons
    const platforms = {
        amazon: {
            name: 'Amazon',
            icon: 'fab fa-amazon',
            link: defaultLink || `https://www.amazon.com/s?k=${encodeURIComponent(document.getElementById('product-title')?.textContent || '')}`
        },
        flipkart: {
            name: 'Flipkart',
            icon: 'fas fa-shopping-bag',
            link: `https://www.flipkart.com/search?q=${encodeURIComponent(document.getElementById('product-title')?.textContent || '')}`
        },
        ebay: {
            name: 'eBay',
            icon: 'fab fa-ebay',
            link: `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(document.getElementById('product-title')?.textContent || '')}`
        }
    };
    
    // Update platform buttons with actual links
    Object.keys(platforms).forEach(platform => {
        const btn = document.querySelector(`.platform-btn.${platform}`);
        if (btn) {
            const platformData = platforms[platform];
            btn.innerHTML = `<i class="${platformData.icon}"></i> ${platformData.name}`;
            btn.onclick = function() { 
                window.open(platformData.link, '_blank');
                return false;
            };
        }
    });
}

function redirectToPlatform(platform) {
    const productTitle = document.getElementById('product-title')?.textContent || '';
    let redirectUrl;
    
    switch (platform) {
        case 'amazon':
            redirectUrl = `https://www.amazon.com/s?k=${encodeURIComponent(productTitle)}`;
            break;
        case 'flipkart':
            redirectUrl = `https://www.flipkart.com/search?q=${encodeURIComponent(productTitle)}`;
            break;
        case 'ebay':
            redirectUrl = `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(productTitle)}`;
            break;
        default:
            redirectUrl = `https://www.google.com/search?q=${encodeURIComponent(productTitle)}+buy`;
    }
    
    // Track affiliate redirect
    trackAffiliateClick(platform, redirectUrl);
    
    window.open(redirectUrl, '_blank');
}

async function trackAffiliateClick(platform, url) {
    try {
        const { data: { session } } = await supabase.auth.getSession();
        const userId = session?.user?.id || 'anonymous';
        
        await supabase
            .from('affiliate_clicks')
            .insert({
                user_id: userId,
                platform: platform,
                url: url,
                product_name: document.getElementById('product-title')?.textContent || '',
                timestamp: new Date().toISOString()
            });
        
        console.log(`Affiliate click tracked: ${platform}`);
    } catch (error) {
        console.error('Error tracking affiliate click:', error);
    }
}

// Export functions for global access
window.loadProductDetails = loadProductDetails;
window.changeMainImage = changeMainImage;
window.redirectToPlatform = redirectToPlatform;
window.trackAffiliateClick = trackAffiliateClick;