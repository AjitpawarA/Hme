// ===================================
// Google Sheets & Apps Script Configuration
// ===================================
export const SHEET_ID = '1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758';

// ⚠️ IMPORTANT: This is your deployed Google Apps Script URL
export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGSLmHrdMkwmRuu3lMzY1e3yeXCed5XlKB26nRuQOPkcHi-gQ6z9nnIA0enS5jVhZC/exec';

// ===================================
// Infobip SMS Configuration
// ===================================
export const INFOBIP_API_KEY = 'd6f210069422d905889905662d6cd2d6-de2af72d-3f99-45e0-b464-5420b4d02b36';
export const INFOBIP_BASE_URL = 'https://38xdzn.api.infobip.com';

// ===================================
// Admin Configuration
// ===================================
export const ADMIN_MOBILE = '8885734723';

// ===================================
// App Configuration
// ===================================
export const APP_NAME = "HME's Berrysland";
export const DASHBOARD_REFRESH_INTERVAL = 2000; // 2 seconds

// ===================================
// Payment Configuration
// ===================================
// Cash on Delivery + Razorpay (Online Payment)
// Fixed delivery charge for all orders
export const DELIVERY_CHARGE = 100; // Fixed ₹100 delivery charge

// ===================================
// Razorpay Payment Configuration (LIVE MODE)
// ===================================
// Get your Razorpay credentials from: https://dashboard.razorpay.com/
// 
// SECURITY WARNING:
// - Only key_id (public key) is stored here - safe to expose
// - key_secret MUST NEVER be stored in frontend code
// - key_secret should be stored securely in Google Apps Script
// - All payment verifications MUST happen on backend
// ===================================

export const RAZORPAY_KEY_ID = 'rzp_live_Rhcl18cEsz9wEB'; // Live public key
export const RAZORPAY_MODE: 'test' | 'live' = 'live'; // Live mode for production

// ⚠️ NEVER ADD key_secret HERE - It must stay on backend only
// key_secret: K4FkcvVPqbGju1yJbUO7HpBF (Store this in Google Apps Script)

// Check if Razorpay is configured
export const isRazorpayConfigured = () => {
  return RAZORPAY_KEY_ID && RAZORPAY_KEY_ID.trim() !== '';
};
