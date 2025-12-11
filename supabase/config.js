// Supabase configuration
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Replace with your Supabase URL
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your Supabase anon key

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Initialize the application
async function initializeApp() {
    await checkAuthStatus();
    await loadSampleProducts();
    updateCartCount();
}

// Export for other modules
window.supabase = supabase;
window.initializeApp = initializeApp;