// Authentication handling
async function checkAuthStatus() {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
        showUserInterface(session.user);
    } else {
        showAuthInterface();
    }
}

function showUserInterface(user) {
    const navAuth = document.getElementById('nav-auth');
    const navUser = document.getElementById('nav-user');
    const userName = document.getElementById('user-name');
    
    if (navAuth) navAuth.style.display = 'none';
    if (navUser) navUser.style.display = 'flex';
    if (userName) userName.textContent = `Welcome, ${user.email || user.user_metadata?.full_name || 'User'}`;
    
    // Update cart for logged-in user
    loadUserCart();
}

function showAuthInterface() {
    const navAuth = document.getElementById('nav-auth');
    const navUser = document.getElementById('nav-user');
    
    if (navAuth) navAuth.style.display = 'flex';
    if (navUser) navUser.style.display = 'none';
}

// Login form handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            
            if (error) {
                showMessage('Login failed: ' + error.message, 'error');
            } else {
                showMessage('Login successful!', 'success');
                window.location.href = 'index.html';
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const name = document.getElementById('signup-name').value;
            
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name
                    }
                }
            });
            
            if (error) {
                showMessage('Signup failed: ' + error.message, 'error');
            } else {
                showMessage('Check your email for verification!', 'success');
                // Auto-login after signup
                await supabase.auth.signInWithPassword({ email, password });
                window.location.href = 'index.html';
            }
        });
    }
});

async function loginWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: window.location.origin
        }
    });
    
    if (error) {
        showMessage('Google login failed: ' + error.message, 'error');
    }
}

async function logout() {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
        showMessage('Logout failed: ' + error.message, 'error');
    } else {
        showMessage('Logged out successfully!', 'success');
        // Clear local cart and reload
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
    }
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        ${message}
    `;
    
    // Insert at top of body or specific container
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Listen for auth changes
supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN') {
        showUserInterface(session.user);
    } else if (event === 'SIGNED_OUT') {
        showAuthInterface();
    }
});