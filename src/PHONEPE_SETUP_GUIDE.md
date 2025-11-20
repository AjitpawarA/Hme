# 📱 PhonePe Payment Setup - Quick Guide

## 🎯 Current Status

**Mode:** TEST (Sandbox)  
**Credentials:** Not Configured  
**Test Payments:** ✅ Working via "Simulate Payment"

---

## 🚀 5-Minute PhonePe Setup

### Step 1: Get Credentials (5 minutes)

1. Visit: **https://business.phonepe.com/**
2. Login to your PhonePe Business account
3. Navigate to: **Developers → API Keys**
4. Copy these 3 values:
   - ✅ Merchant ID (e.g., `M22XXXXXXXXXX`)
   - ✅ Salt Key (e.g., `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)
   - ✅ Salt Index (usually `1`)

---

### Step 2: Update Configuration (1 minute)

**File:** `/lib/constants.ts`

Find this section (around line 28):

```typescript
// ===================================
// PhonePe Payment Configuration
// ===================================

export const PHONEPE_MODE: 'test' | 'production' = 'test'; 

// Replace these with your actual PhonePe credentials
export const PHONEPE_MERCHANT_ID = 'YOUR_PHONEPE_MERCHANT_ID';
export const PHONEPE_SALT_KEY = 'YOUR_PHONEPE_SALT_KEY'; 
export const PHONEPE_SALT_INDEX = 1;
```

**Replace with your credentials:**

```typescript
// ===================================
// PhonePe Payment Configuration
// ===================================

export const PHONEPE_MODE: 'test' | 'production' = 'test'; // Keep 'test' for now

// Your actual PhonePe credentials
export const PHONEPE_MERCHANT_ID = 'M22XXXXXXXXXX'; // ← Paste your Merchant ID
export const PHONEPE_SALT_KEY = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'; // ← Paste your Salt Key
export const PHONEPE_SALT_INDEX = 1; // ← Your Salt Index (usually 1)
```

---

### Step 3: Test in Sandbox Mode (2 minutes)

1. **Keep** `PHONEPE_MODE = 'test'`
2. **Login** as customer
3. **Add** products to cart
4. **Checkout** and click **"Pay with PhonePe"**
5. **Complete** payment in PhonePe sandbox
6. **Verify** order creation and tracking

---

### Step 4: Switch to Production (When Ready)

**File:** `/lib/constants.ts`

```typescript
// Change this line:
export const PHONEPE_MODE: 'test' | 'production' = 'production'; // ← Changed to 'production'
```

---

## 🧪 Testing Options

### Option 1: Simulate Payment (No PhonePe Needed)
**Button:** "Simulate Payment (Test)" (outline button)

**Use when:**
- Testing complete flow
- No PhonePe credentials yet
- Development/staging
- Demos

**What happens:**
✅ 2-second delay  
✅ Order created in Google Sheets  
✅ SMS sent to customer & admin  
✅ Inventory updated  
✅ Order tracking enabled  
❌ No real payment processed

---

### Option 2: PhonePe Test Mode (Sandbox)
**Button:** "Pay with PhonePe" (purple button)

**Use when:**
- PhonePe credentials added
- `PHONEPE_MODE = 'test'`
- Testing payment gateway
- UAT/staging environment

**What happens:**
✅ Redirects to PhonePe sandbox  
✅ Test payment gateway  
✅ Full integration test  
✅ Order created on success  
❌ No real money charged

---

### Option 3: PhonePe Production (Live)
**Button:** "Pay with PhonePe" (purple button)

**Use when:**
- PhonePe credentials added
- `PHONEPE_MODE = 'production'`
- Production environment
- Real customers

**What happens:**
✅ Redirects to PhonePe live gateway  
✅ Real payment processed  
✅ Money charged to customer  
✅ Order created on success  
✅ Full SMS notifications

---

## ⚠️ Important Warnings

### Configuration Alerts

**Alert 1: PhonePe Not Configured** (Red Alert)
```
PhonePe Not Configured: Please add your PhonePe credentials 
in /lib/constants.ts to enable live payments. 
Use "Simulate Payment" for testing.
```
**When shown:** PhonePe credentials not added  
**Action:** Add credentials OR use "Simulate Payment"

---

**Alert 2: Test Mode Active** (Yellow Alert)
```
Test Mode Active: PhonePe is in TEST mode. 
Change PHONEPE_MODE to 'production' in /lib/constants.ts 
for live payments.
```
**When shown:** Credentials added but in test mode  
**Action:** Switch to production when ready

---

## 🔒 Security Best Practices

### DO's ✅
- Keep credentials in `/lib/constants.ts`
- Test in sandbox before production
- Use "Simulate Payment" for development
- Monitor payment logs
- Secure Salt Key properly

### DON'Ts ❌
- Don't commit credentials to Git
- Don't share Salt Key publicly
- Don't test production with large amounts
- Don't skip sandbox testing
- Don't hardcode credentials in components

---

## 🎨 Checkout Page UI

### Payment Buttons (Top to Bottom):

**1. PhonePe Payment Button (Purple)**
```
[📱 Pay with PhonePe]
```
- Gradient purple background
- Redirects to PhonePe gateway
- Requires credentials
- Shows loading: "Redirecting to PhonePe..."

**2. Simulate Payment Button (Outline)**
```
[💳 Simulate Payment (Test)]
```
- Outline style
- No PhonePe needed
- 2-second processing
- Shows loading: "Processing..."

**Helper Text:**
```
Secure payment powered by PhonePe
Use "Simulate Payment" button for testing without actual payment
```

---

## 📊 Payment Flow Comparison

| Feature | Simulate Payment | PhonePe Test | PhonePe Live |
|---------|------------------|--------------|--------------|
| **Credentials Needed** | ❌ No | ✅ Yes | ✅ Yes |
| **Mode Required** | Any | `test` | `production` |
| **Real Payment** | ❌ No | ❌ No | ✅ Yes |
| **Order Created** | ✅ Yes | ✅ Yes | ✅ Yes |
| **SMS Sent** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Inventory Updated** | ✅ Yes | ✅ Yes | ✅ Yes |
| **Gateway Redirect** | ❌ No | ✅ Yes | ✅ Yes |
| **Payment ID** | Test ID | Test ID | Real ID |
| **Use For** | Development | UAT/Testing | Production |

---

## 🔧 Troubleshooting

### Problem: "Pay with PhonePe" button not working

**Solution 1:** Check credentials
```typescript
// Verify in /lib/constants.ts
export const PHONEPE_MERCHANT_ID = 'M22...' // ← Should NOT be 'YOUR_PHONEPE_MERCHANT_ID'
export const PHONEPE_SALT_KEY = 'xxxx...' // ← Should NOT be 'YOUR_PHONEPE_SALT_KEY'
```

**Solution 2:** Check browser console
- Open DevTools (F12)
- Check Console tab for errors
- Look for API errors

**Solution 3:** Use "Simulate Payment" instead
- Always available
- No credentials needed
- Tests complete flow

---

### Problem: Payment succeeds but order not created

**Check:**
1. Google Sheets integration working?
2. SMS notifications configured?
3. Browser console for errors?
4. Network tab for API calls?

**Temporary Fix:**
Use "Simulate Payment" which works offline

---

### Problem: Red alert showing "PhonePe Not Configured"

**This is normal!** It means:
- PhonePe credentials not added yet
- You can still use "Simulate Payment"
- Add credentials to remove alert

**To remove:**
1. Add PhonePe credentials in `/lib/constants.ts`
2. Alert will disappear automatically

---

## 📞 PhonePe Support

**Business Dashboard:** https://business.phonepe.com/  
**Developer Docs:** https://developer.phonepe.com/  
**Support Email:** business.support@phonepe.com  
**Support Phone:** 080-68727374

---

## ✅ Setup Checklist

### Phase 1: Get Credentials
- [ ] Login to PhonePe Business
- [ ] Navigate to Developers → API Keys
- [ ] Copy Merchant ID
- [ ] Copy Salt Key
- [ ] Copy Salt Index

### Phase 2: Configure
- [ ] Open `/lib/constants.ts`
- [ ] Paste Merchant ID
- [ ] Paste Salt Key
- [ ] Set Salt Index
- [ ] Keep mode as `'test'`

### Phase 3: Test Sandbox
- [ ] Login as customer
- [ ] Add items to cart
- [ ] Go to checkout
- [ ] Click "Pay with PhonePe"
- [ ] Complete sandbox payment
- [ ] Verify order creation
- [ ] Check SMS notifications
- [ ] Check order tracking

### Phase 4: Go Live
- [ ] Change `PHONEPE_MODE` to `'production'`
- [ ] Test with small amount (₹1-10)
- [ ] Verify live payment
- [ ] Monitor orders
- [ ] Deploy!

---

## 🎯 Quick Reference

### Configuration File
```
/lib/constants.ts (Lines 13-35)
```

### Required Values
```
1. PHONEPE_MERCHANT_ID → From PhonePe Dashboard
2. PHONEPE_SALT_KEY → From PhonePe Dashboard
3. PHONEPE_SALT_INDEX → Usually 1
4. PHONEPE_MODE → 'test' or 'production'
```

### Test Mode vs Production
```
Test:       PHONEPE_MODE = 'test'
Production: PHONEPE_MODE = 'production'
```

### When to Switch
```
Test → Use for development, UAT, staging
Production → Use for live customers only
```

---

## 🍓 You're Almost There!

**Current Status:**  
✅ App is 100% functional  
✅ Test payments working  
✅ Order tracking enabled  
✅ All features complete  

**To Enable Live Payments:**  
Just add PhonePe credentials (5 minutes!)

**Or Continue Testing:**  
Use "Simulate Payment" - works perfectly!

---

*Need help? Check PRODUCTION_SETUP.md for complete guide*
