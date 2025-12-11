// Cart management
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// Initialize cart
function initializeCart() {
    // Merge local cart with user cart from Supabase if logged in
    if (isUserLoggedIn()) {
        mergeCarts();
    }
    updateCartDisplay();
    updateCartCount();
}

// Check if user is logged in
function isUserLoggedIn() {
    return !!supabase.auth.getSession().data.session;
}

// Merge local cart with user cart
async function mergeCarts() {
    try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        
        const { data: userCart, error } = await supabase
            .from('user_carts')
            .select('*')
            .eq('user_id', session.user.id)
            .single();
        
        if (error && error.code !== 'PGRST116') {
            console.error('Error fetching user cart:', error);
            return;
        }
        
        if (userCart && userCart.items) {
            const userCartItems = JSON.parse(userCart.items);
            // Merge logic: add local cart items to user cart, avoiding duplicates
            userCartItems.forEach(userItem => {
                const existingItem = cart.find(item => item.productId === userItem.productId);
                if (existingItem) {
                    existingItem.quantity += userItem.quantity;
                } else {
                    cart.push(userItem);
                }
            });
            
            // Save merged cart
            localStorage.setItem('cart', JSON.stringify(cart));
            saveCartToSupabase();
        }
    } catch (error) {
        console.error('Error merging carts:', error);
    }
}

// Add item to cart
async function addToCart(productId, quantity = 1) {
    if (!isUserLoggedIn()) {
        // For demo purposes, allow adding to local cart
        // In production, redirect to login
        showMessage('Please login to add items to cart', 'error');
        return false;
    }
    
    try {
        const product = await getProductById(productId);
        if (!product) {
            showMessage('Product not found', 'error');
            return false;
        }
        
        // Check if item already exists in cart
        const existingItemIndex = cart.findIndex(item => item.productId === productId);
        
        if (existingItemIndex > -1) {
            // Update quantity
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Add new item
            cart.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                platform: product.platform,
                affiliateLink: product.affiliateLink
            });
        }
        
        // Save to localStorage and Supabase
        localStorage.setItem('cart', JSON.stringify(cart));
        await saveCartToSupabase();
        
        updateCartDisplay();
        updateCartCount();
        
        showMessage(`${product.name} added to cart!`, 'success');
        return true;
    } catch (error) {
        console.error('Error adding to cart:', error);
                showMessage('Failed to add item to cart', 'error');
        return false;
    }
}

// Remove item from cart
async function removeFromCart(productId) {
    try {
        const initialLength = cart.length;
        cart = cart.filter(item => item.productId !== productId);
        
        if (cart.length < initialLength) {
            localStorage.setItem('cart', JSON.stringify(cart));
            await saveCartToSupabase();
            updateCartDisplay();
            updateCartCount();
            showMessage('Item removed from cart', 'success');
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
        showMessage('Failed to remove item from cart', 'error');
    }
}

// Update item quantity in cart
async function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        await removeFromCart(productId);
        return;
    }
    
    try {
        const itemIndex = cart.findIndex(item => item.productId === productId);
        if (itemIndex > -1) {
            cart[itemIndex].quantity = parseInt(newQuantity);
            localStorage.setItem('cart', JSON.stringify(cart));
            await saveCartToSupabase();
            updateCartDisplay();
            updateCartCount();
        }
    } catch (error) {
        console.error('Error updating cart quantity:', error);
        showMessage('Failed to update cart quantity', 'error');
    }
}

// Save cart to Supabase
async function saveCartToSupabase() {
    try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        
        const { error } = await supabase
            .from('user_carts')
            .upsert({
                user_id: session.user.id,
                items: JSON.stringify(cart),
                updated_at: new Date().toISOString()
            });
        
        if (error) {
            console.error('Error saving cart to Supabase:', error);
        }
    } catch (error) {
        console.error('Error saving cart:', error);
    }
}

// Load user cart from Supabase
async function loadUserCart() {
    try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) return;
        
        const { data, error } = await supabase
            .from('user_carts')
            .select('items')
            .eq('user_id', session.user.id)
            .single();
        
        if (error && error.code !== 'PGRST116') {
            console.error('Error loading user cart:', error);
            return;
        }
        
        if (data && data.items) {
            const userCartItems = JSON.parse(data.items);
            // Merge with local cart
            userCartItems.forEach(userItem => {
                const existingItem = cart.find(item => item.productId === userItem.productId);
                if (existingItem) {
                    existingItem.quantity = Math.max(existingItem.quantity, userItem.quantity);
                } else {
                    cart.push(userItem);
                }
            });
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
        }
    } catch (error) {
        console.error('Error loading user cart:', error);
    }
}

// Update cart display
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const cartContent = document.getElementById('cart-content');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartShipping = document.getElementById('cart-shipping');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItemsContainer || !cartEmptyMessage || !cartContent) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartEmptyMessage.style.display = 'block';
        cartContent.style.display = 'none';
        if (cartSubtotal) cartSubtotal.textContent = '$0.00';
        if (cartShipping) cartShipping.textContent = '$0.00';
        if (cartTotal) cartTotal.textContent = '$0.00';
        return;
    }
    
    cartEmptyMessage.style.display = 'none';
    cartContent.style.display = 'grid';
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="cart-item-info">
                <h3 class="cart-item-title">${item.name}</h3>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, ${item.quantity - 1})">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.productId}, this.value)">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">
                    Total: $${(item.price * item.quantity).toFixed(2)}
                </div>
                <a href="#" class="remove-item" onclick="removeFromCart(${item.productId}); return false;">
                    <i class="fas fa-trash"></i> Remove
                </a>
            </div>
        </div>
    `).join('');
    
    // Update summary
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
    const total = subtotal + shipping;
    
    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartShipping) cartShipping.textContent = `$${shipping.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update cart count in navigation
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Proceed to checkout
async function proceedToCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }
    
    if (!isUserLoggedIn()) {
        showMessage('Please login to checkout', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    // For demo purposes, show a mock checkout
    // In production, this would redirect to a payment processor
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const checkoutData = {
        items: cart,
        subtotal: total,
        shipping: total > 50 ? 0 : 9.99,
        total: total + (total > 50 ? 0 : 9.99),
        timestamp: new Date().toISOString()
    };
    
    // Save order to Supabase
    try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            await supabase
                .from('orders')
                .insert({
                    user_id: session.user.id,
                    items: JSON.stringify(checkoutData.items),
                    subtotal: checkoutData.subtotal,
                    shipping: checkoutData.shipping,
                    total: checkoutData.total,
                    status: 'pending',
                    created_at: checkoutData.timestamp
                });
            
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            await saveCartToSupabase();
            
            showMessage('Order placed successfully! Check your email for confirmation.', 'success');
            updateCartDisplay();
            updateCartCount();
            
            // Redirect to order confirmation
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error placing order:', error);
        showMessage('Failed to place order. Please try again.', 'error');
    }
}

// Clear entire cart
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    saveCartToSupabase();
    updateCartDisplay();
    updateCartCount();
    showMessage('Cart cleared', 'success');
}

// Export cart functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.proceedToCheckout = proceedToCheckout;
window.clearCart = clearCart;
window.updateCartDisplay = updateCartDisplay;
window.updateCartCount = updateCartCount;
window.initializeCart = initializeCart;
window.cart = cart; // For debugging