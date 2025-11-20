# 🎯 Razorpay Payment Integration - Complete Setup Guide

## ✅ What's Implemented

Your HME's Berrysland e-commerce application now has **dual payment options**:

1. **Razorpay Online Payment** (LIVE MODE)
   - Credit/Debit Cards
   - UPI Payments
   - Net Banking
   - Digital Wallets
   
2. **Cash on Delivery** (Existing)

## 🔑 Razorpay Credentials (LIVE MODE)

**Public Key (Already Configured):**
- `key_id`: `rzp_live_Rhcl18cEsz9wEB`
- Location: `/lib/constants.ts`
- Status: ✅ Safe to expose in frontend

**Secret Key (MUST BE SECURED):**
- `key_secret`: `K4FkcvVPqbGju1yJbUO7HpBF`
- Status: ⚠️ NEVER expose in frontend code
- Required for: Backend payment verification

---

## ⚠️ CRITICAL SECURITY REQUIREMENTS

### Current Implementation Status

✅ **Frontend Integration Complete:**
- Razorpay SDK integration
- Payment dialog with all payment methods
- User-friendly payment method selection
- Error handling and success notifications

❌ **Backend Verification NOT Implemented:**
- Payment signature verification MUST be added
- Without this, payments can be faked
- Not production-ready until verification is added

### Why Backend Verification is Critical

Currently, when a user "completes" a payment:
1. Razorpay returns: `payment_id`, `order_id`, and `signature`
2. Your app immediately marks the order as paid ❌
3. **Problem:** A malicious user can fake the payment response

**REQUIRED FIX:** Verify the signature on your backend (Google Apps Script) before accepting the payment.

---

## 🔧 Backend Setup (Google Apps Script)

### Step 1: Update Your Google Apps Script

Add this code to your existing Google Apps Script:

```javascript
// Add at the top of your script
const RAZORPAY_KEY_SECRET = 'K4FkcvVPqbGju1yJbUO7HpBF';

/**
 * Verify Razorpay payment signature
 * This MUST be called before accepting a payment
 */
function verifyRazorpaySignature(orderId, paymentId, signature) {
  try {
    // Create the message: order_id|payment_id
    const message = orderId + '|' + paymentId;
    
    // Compute HMAC SHA256
    const expectedSignature = Utilities.computeHmacSha256Signature(
      message,
      RAZORPAY_KEY_SECRET
    );
    
    // Convert to hex string
    const expectedSignatureHex = expectedSignature
      .map(function(byte) {
        return ('0' + (byte & 0xFF).toString(16)).slice(-2);
      })
      .join('');
    
    // Compare signatures
    return signature === expectedSignatureHex;
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}

/**
 * Handle payment verification request
 */
function handlePaymentVerification(data) {
  const { orderId, paymentId, signature } = data;
  
  // Verify the signature
  const isValid = verifyRazorpaySignature(orderId, paymentId, signature);
  
  if (isValid) {
    // Signature is valid - payment is genuine
    return {
      success: true,
      message: 'Payment verified successfully'
    };
  } else {
    // Invalid signature - potential fraud
    return {
      success: false,
      error: 'Payment verification failed'
    };
  }
}

// Update your main doPost function
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = e.parameter.action || data.action;
    
    // Add this case to your existing switch/if statements
    if (action === 'verifyPayment') {
      return ContentService
        .createTextOutput(JSON.stringify(handlePaymentVerification(data)))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // ... rest of your existing code
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Step 2: Deploy Updated Script

1. In Google Apps Script editor, click **Deploy** → **New deployment**
2. Select type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Click **Deploy**
6. Copy the new URL (it should be the same as your existing one)

---

## 🚀 Testing the Integration

### Test Razorpay Payments (LIVE MODE)

⚠️ **IMPORTANT:** You're using LIVE mode, so test with small amounts only!

**Test Card (Razorpay Provided):**
- Card Number: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- Name: Any name

**Test UPI:**
- Use UPI ID: `success@razorpay`
- This will simulate a successful payment

### Testing Checklist

- [ ] Place order with Razorpay payment
- [ ] Verify payment dialog opens
- [ ] Complete payment with test card
- [ ] Check order appears in admin panel
- [ ] Verify payment ID is recorded
- [ ] Place order with Cash on Delivery
- [ ] Verify both payment methods work

---

## 📱 How It Works for Customers

### Checkout Flow

1. **Add to Cart**: Customer adds products
2. **Proceed to Checkout**: Review order and address
3. **Select Payment Method**:
   - **Pay Online** (Razorpay): Opens payment dialog
     - Card payment
     - UPI payment
     - Net Banking
     - Wallets (Paytm, PhonePe, etc.)
   - **Cash on Delivery**: Order placed directly
4. **Complete Payment**: 
   - For Razorpay: Complete payment in dialog
   - For COD: Confirm order
5. **Order Confirmation**: SMS sent to customer

---

## 🔍 Admin View

Orders will show:
- **Payment Method**: "Razorpay" or "Cash on Delivery"
- **Payment ID**: 
  - Razorpay: `pay_xxxxxxxxxxxxxx`
  - COD: `COD-timestamp`
- **Order Status**: Processing → Assigned → Out for Delivery → Delivered
- **Payment Status**: In Razorpay dashboard

---

## 💰 Razorpay Dashboard

Monitor your payments at: https://dashboard.razorpay.com/

### Key Features:
- **Payments**: View all successful/failed payments
- **Settlements**: Track when money reaches your bank
- **Refunds**: Process refunds if needed
- **Analytics**: Payment trends and insights

### Settlement Time:
- T+2 to T+7 days (depending on your merchant agreement)
- Check your specific settlement schedule in dashboard

---

## 🛡️ Security Best Practices

### ✅ Currently Implemented:
- Public key safely stored in frontend
- Secret key documented but not exposed
- HTTPS required for payment processing
- Razorpay handles payment data (PCI compliant)

### ⚠️ TODO - CRITICAL:
- [ ] Implement backend signature verification
- [ ] Add payment verification before order confirmation
- [ ] Test signature verification with live payments
- [ ] Set up payment reconciliation process
- [ ] Monitor failed/suspicious transactions

### 🔐 Never Do This:
- ❌ Store customer card details
- ❌ Expose secret key in frontend
- ❌ Accept payments without verification
- ❌ Log sensitive payment information

---

## 🐛 Troubleshooting

### Payment Dialog Doesn't Open
**Check:**
1. Browser console for errors
2. Razorpay script loaded (check Network tab)
3. Key ID is correct in `/lib/constants.ts`
4. Pop-ups not blocked by browser

**Solution:**
```javascript
// Test script loading
console.log('Razorpay loaded:', window.Razorpay);
```

### Payment Succeeds but Order Not Created
**Check:**
1. Browser console for callback errors
2. Google Apps Script logs
3. SMS configuration (Infobip)
4. Google Sheets permissions

**Debug:**
```javascript
// In CheckoutPage.tsx, check the onSuccess callback
onSuccess: (paymentId, razorpayOrderId, signature) => {
  console.log('Payment details:', { paymentId, razorpayOrderId, signature });
}
```

### "Payment Failed" Error
**Possible Causes:**
1. Insufficient funds in test/live account
2. Bank declined transaction
3. Network timeout
4. Razorpay service issue

**Check Razorpay Dashboard:**
- Go to Payments section
- Find the failed payment
- Check failure reason

### Signature Verification Fails
**Check:**
1. Secret key is correct in Google Apps Script
2. Order ID and Payment ID match
3. Signature format is correct (SHA256 hex)

**Test Verification:**
```javascript
// In Google Apps Script
function testSignatureVerification() {
  const orderId = 'test_order_123';
  const paymentId = 'pay_test_123';
  const signature = 'generated_signature_here';
  
  const result = verifyRazorpaySignature(orderId, paymentId, signature);
  console.log('Verification result:', result);
}
```

---

## 📊 File Structure

### Frontend Files
```
/lib/razorpay.ts              - Razorpay integration logic
/lib/constants.ts              - Configuration (key_id)
/components/customer/CheckoutPage.tsx - Payment UI
```

### Backend Files
```
Google Apps Script             - Payment verification
  - RAZORPAY_KEY_SECRET        - Secret key storage
  - verifyRazorpaySignature()  - Verification function
  - handlePaymentVerification() - API endpoint
```

---

## 🎉 Going Live Checklist

Before accepting real payments:

- [ ] Backend signature verification implemented ⚠️ CRITICAL
- [ ] Test with small live transaction
- [ ] Verify order flow end-to-end
- [ ] Check SMS notifications working
- [ ] Confirm settlements setup in Razorpay
- [ ] Add Terms & Conditions for payments
- [ ] Set up refund policy
- [ ] Test refund process in Razorpay dashboard
- [ ] Monitor transactions for first week
- [ ] Set up daily reconciliation process

---

## 🆘 Support

### Razorpay Support:
- Dashboard: https://dashboard.razorpay.com/
- Docs: https://razorpay.com/docs/
- Support: support@razorpay.com
- Phone: 1800-123-0034 (India)

### Your App Support:
- Email: hmeberrysland@gmail.com
- SMS Admin: 8885734723

---

## 📝 Next Steps

### Immediate (REQUIRED):
1. **Add backend verification** (see Step 1 above)
2. **Test verification** with a live payment
3. **Update order flow** to check verification before accepting

### Optional Enhancements:
1. **Webhooks**: Get real-time payment updates from Razorpay
2. **Auto-refunds**: Process refunds for cancelled orders
3. **Payment Analytics**: Track payment methods, success rates
4. **Retry Logic**: Auto-retry failed payments
5. **Save Cards**: Let customers save cards for future (requires PCI compliance)

---

## 📚 Additional Resources

- [Razorpay Payment Gateway Docs](https://razorpay.com/docs/payments/)
- [Razorpay Signature Verification](https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/)
- [Google Apps Script HMAC](https://developers.google.com/apps-script/reference/utilities/utilities#computeHmacSha256Signature(Byte,Byte))
- [Razorpay Test Mode vs Live Mode](https://razorpay.com/docs/payments/dashboard/test-live-mode/)

---

**Remember:** DO NOT accept live payments until backend verification is implemented! 🚨
