# 🔍 Payment Error - Debugging Guide

## Quick Diagnostic Steps

### Step 1: Open Browser Console
1. Right-click on the page → **Inspect** (or press F12)
2. Go to **Console** tab
3. Try to make a payment
4. Look for red error messages
5. Copy the exact error message

### Step 2: Common Errors & Fixes

#### Error: "Cannot read property 'Razorpay' of undefined"
**Cause:** Razorpay script not loaded

**Fix:** Check internet connection, try clearing cache

---

#### Error: "isRazorpayConfigured is not a function"
**Cause:** Import issue in CheckoutPage

**Fix:** Already fixed - refresh page

---

#### Error: "customer.email is undefined"
**Cause:** Using wrong field name

**Fix:** Already fixed - using customer.mail now

---

#### Error: "Payment dialog doesn't open"
**Possible Causes:**
1. Pop-up blocked by browser
2. Razorpay key ID incorrect
3. Script loading failed

**Fixes:**
1. Allow pop-ups for this site
2. Verify key ID in /lib/constants.ts
3. Check Network tab for script loading errors

---

#### Error: "Invalid key_id"
**Cause:** Wrong Razorpay key in constants.ts

**Fix:** 
1. Open `/lib/constants.ts`
2. Verify: `RAZORPAY_KEY_ID = 'rzp_live_Rhcl18cEsz9wEB'`
3. Must start with `rzp_live_` for live mode

---

### Step 3: Test Connection

Open browser console and run:
```javascript
// Test if Razorpay is loaded
console.log('Razorpay loaded:', typeof Razorpay !== 'undefined');

// Test configuration
console.log('Key ID:', 'rzp_live_Rhcl18cEsz9wEB');
```

---

### Step 4: Network Check

1. Go to **Network** tab in browser console
2. Try to make payment
3. Look for failed requests (red color)
4. Check if `checkout.js` loads successfully

---

## Most Common Issue: Customer Email Field

If error mentions "email", it's because Customer type uses `mail` not `email`.

**This is already fixed in the code.**

---

## What to Share for Help

If the error persists, share:
1. **Exact error message** from console
2. **Screenshot** of console errors
3. **Step** where it fails (selecting payment method, clicking pay now, etc.)

---

## Quick Test

Try this to see if Razorpay basics work:

1. Open checkout page
2. Open browser console
3. Run this:

```javascript
const script = document.createElement('script');
script.src = 'https://checkout.razorpay.com/v1/checkout.js';
script.onload = () => {
  console.log('✅ Razorpay loaded successfully');
  const options = {
    key: 'rzp_live_Rhcl18cEsz9wEB',
    amount: 100, // ₹1 in paise
    currency: 'INR',
    name: 'Test',
    description: 'Test Payment',
    handler: function(response) {
      console.log('Payment Success:', response);
    }
  };
  const rzp = new Razorpay(options);
  rzp.open();
};
script.onerror = () => console.log('❌ Razorpay failed to load');
document.body.appendChild(script);
```

If this works, the issue is in the component code. If it doesn't, it's a network/browser issue.

---

## Browser Requirements

Razorpay requires:
- ✅ HTTPS (or localhost)
- ✅ Modern browser (Chrome, Firefox, Safari, Edge)
- ✅ JavaScript enabled
- ✅ Pop-ups allowed
- ✅ Internet connection

---

## Next Steps

**If you see the exact error message, I can provide a specific fix.**

For now, try:
1. Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear cache
3. Allow pop-ups
4. Try in incognito/private window
