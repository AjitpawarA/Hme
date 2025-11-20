# 🔍 Complete Debug & Test Guide

## 🎯 Your Current Status

✅ **Backend is working!** (You got `{"success":true,"products":[]}`)  
⚠️ **Products array is empty** (Even though products are in the sheet)

---

## 🔧 STEP 1: Fix Products Issue

### Problem: Active Column Check

Your products might not be showing because the **"Active" column** value isn't exactly "true".

### Solution A: Update Google Apps Script (RECOMMENDED)

1. **Open:** `/COMPLETE_GOOGLE_APPS_SCRIPT.js` (in this project)
2. **I've already fixed it!** - The `getProducts()` function now accepts:
   - 'true' (string)
   - true (boolean)
   - 'TRUE'
   - 'True'
   - 1 (number)
   - '1' (string)

3. **Copy the ENTIRE updated script**
4. **Go to:** Google Apps Script
5. **Replace ALL code**
6. **Save**
7. **Deploy → Manage deployments → Edit → New version → Deploy**

### Solution B: Fix Data in Google Sheet

1. **Open your Google Sheet:** https://docs.google.com/spreadsheets/d/149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E/edit
2. **Click "Products" tab**
3. **Check column H (Active)**
4. **Make sure it says exactly:** `true` (lowercase, no spaces)
5. **Test again**

---

## 🧪 STEP 2: Test Products API

### Test 1: Basic Test
```
https://script.google.com/macros/s/AKfycbz6MOq8TO8Dea_xNspZukl-aVztXCCxikiMoE_o3MQ76k2byVhEhTRee3xNIuKlRyZe/exec?action=getProducts
```

**Expected Result:**
```json
{
  "success": true,
  "products": [
    {
      "id": "PROD-001",
      "name": "Fresh Strawberries",
      "price": 299,
      "unit": "250g",
      "category": "Fresh Fruits",
      "image": "https://images.unsplash.com/...",
      "stock": 100
    },
    ...
  ]
}
```

### If Still Empty:
Run this in Google Apps Script:

1. **Open Apps Script**
2. **Select function:** `getProducts`
3. **Click Run** ▶️
4. **Check the logs:** View → Logs
5. **Look for:**
   ```
   Total rows in sheet: X
   Active products found: Y
   ```

---

## 💳 STEP 3: Test Payment Flow

### Test 3A: Create Razorpay Order

**Open this in Postman or use curl:**

```bash
curl -X POST \
  https://script.google.com/macros/s/AKfycbz6MOq8TO8Dea_xNspZukl-aVztXCCxikiMoE_o3MQ76k2byVhEhTRee3xNIuKlRyZe/exec \
  -H 'Content-Type: application/json' \
  -d '{
    "action": "createRazorpayOrder",
    "amount": 100,
    "currency": "INR",
    "receipt": "test_receipt_123",
    "customerId": "CUST-TEST",
    "customerName": "Test Customer",
    "customerEmail": "test@test.com",
    "customerMobile": "9999999999"
  }'
```

**Expected Result:**
```json
{
  "success": true,
  "order": {
    "id": "order_xxxxx",
    "amount": 10000,
    "currency": "INR",
    "status": "created"
  }
}
```

---

## 🔍 STEP 4: Check Your Google Sheet

After running `initializeSheets`, you should have **5 tabs**:

### 1. **Customers**
Headers: Customer ID, Name, Email, Mobile, Password, Address Line 1, Address Line 2, City, State, Pincode, Created At, Last Login

### 2. **Orders**
Headers: Order ID, Customer ID, Customer Name, Customer Mobile, Items, Subtotal, Delivery Charge, Total Amount, Payment Method, Payment ID, Delivery Address, Status, Delivery Partner, Created At, Updated At

### 3. **Products** ⚠️ CHECK THIS ONE!
Headers: Product ID, Name, Price, Unit, Category, Image, Stock, Active

**Sample Data:**
| Product ID | Name | Price | Unit | Category | Image | Stock | Active |
|-----------|------|-------|------|----------|-------|-------|--------|
| PROD-001 | Fresh Strawberries | 299 | 250g | Fresh Fruits | https://... | 100 | true |

### 4. **DeliveryPartners**
Headers: Partner ID, Name, Mobile, Vehicle, Status, Current Orders

### 5. **Payments**
Headers: Razorpay Order ID, Customer ID, Amount, Status, Payment ID, Signature, Created At, Verified At

---

## 🎯 STEP 5: Test Complete Payment Flow

### In Your App:

1. **Open your application**
2. **Browse products** - Should show 3 products ✅
3. **Add to cart**
4. **Go to checkout**
5. **Fill delivery details**
6. **Select "Pay Online"**
7. **Click "Place Order"**
8. **Watch Browser Console (F12)** - You should see:
   ```
   🚀 PRODUCTION MODE - Creating Razorpay order via backend...
   📡 Backend URL: https://script.google.com/...
   📡 Backend response status: 200
   📦 Backend response data: {...}
   ✅ Razorpay order created: {...}
   🟦 Loading Razorpay script...
   ✅ Razorpay script loaded
   🟦 Opening Razorpay payment gateway...
   ```
9. **Razorpay dialog should open!** 🎉

---

## ❌ Common Issues & Fixes

### Issue 1: Products Array Empty
**Fix:** Check Active column in Products sheet = "true"

### Issue 2: "Failed to fetch"
**Fix:** 
- Deploy → Manage deployments
- Set "Who has access" = "Anyone"
- Redeploy with new version

### Issue 3: Razorpay Not Opening
**Fix:**
- Check browser console (F12)
- Look for specific error
- Verify RAZORPAY_KEY_ID in `/lib/constants.ts`

### Issue 4: Payment Verification Failed
**Fix:**
- Check RAZORPAY_KEY_SECRET in Google Apps Script
- Make sure it matches: `K4FkcvVPqbGju1yJbUO7HpBF`

---

## 📸 Screenshots to Check

### In Google Sheet:
- ✅ 5 tabs at bottom
- ✅ Products tab has data
- ✅ Active column says "true"

### In Browser Console (F12):
- ✅ No red errors
- ✅ Green success messages
- ✅ "Razorpay order created" message

### In Razorpay Dialog:
- ✅ Shows order amount
- ✅ Shows your name/email
- ✅ Shows payment options

---

## 🆘 Still Having Issues?

**Send me:**
1. **Screenshot of your Products sheet** (showing all columns)
2. **Browser console log** (copy all text)
3. **Exact error message**
4. **Which step failed?**

---

## ✅ Success Checklist

- [ ] Updated Google Apps Script with fixed code
- [ ] Redeployed script
- [ ] Ran initializeSheets
- [ ] Verified 5 tabs exist
- [ ] Tested getProducts URL - got products! ✅
- [ ] Opened app - products visible ✅
- [ ] Added to cart ✅
- [ ] Went to checkout ✅
- [ ] Clicked "Place Order" ✅
- [ ] Razorpay opened! 🎉
- [ ] Completed payment ✅
- [ ] Order saved in sheet ✅

---

## 🚀 DO THIS NOW:

1. **Update Google Apps Script** with the fixed code from `/COMPLETE_GOOGLE_APPS_SCRIPT.js`
2. **Redeploy**
3. **Test products URL**
4. **Tell me the result!**

I'll help you fix any remaining issues! 💪
