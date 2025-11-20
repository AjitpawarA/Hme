# 📄 Quick Reference - HME Berrysland Backend

## 🎯 What You Have

**ONE complete Google Apps Script** that handles:
✅ Customer signup/login  
✅ Razorpay payments (LIVE mode)  
✅ Order management  
✅ Product catalog  
✅ SMS notifications  
✅ Admin dashboard data  
✅ Delivery partner tracking  

---

## 📁 Files Created

### Main Script
- **`/COMPLETE_GOOGLE_APPS_SCRIPT.js`** - Complete backend code

### Documentation
- **`/🚀_SETUP_INSTRUCTIONS.md`** - Step-by-step setup guide
- **`/📄_QUICK_REFERENCE.md`** - This file

---

## ⚡ Quick Setup (3 Steps)

### 1️⃣ Create Google Sheet
- Go to https://sheets.google.com
- Create new sheet
- Copy the Sheet ID from URL

### 2️⃣ Setup Apps Script
- Extensions → Apps Script
- Paste code from `/COMPLETE_GOOGLE_APPS_SCRIPT.js`
- Update `SPREADSHEET_ID` with your Sheet ID
- Save

### 3️⃣ Deploy
- Deploy → New deployment → Web app
- Set "Who has access" to **"Anyone"**
- Copy deployment URL
- Update `/lib/constants.ts` with the URL

---

## 🔑 Configuration Required

**In Google Apps Script, update:**

```javascript
// Line 23: Your Google Sheet ID
const SPREADSHEET_ID = 'YOUR_SHEET_ID_HERE';

// Lines 26-27: Already configured (Live mode)
const RAZORPAY_KEY_ID = 'rzp_live_Rhcl18cEsz9wEB';
const RAZORPAY_KEY_SECRET = 'K4FkcvVPqbGju1yJbUO7HpBF';

// Lines 30-31: Optional (for SMS)
const INFOBIP_API_KEY = 'YOUR_API_KEY';
const INFOBIP_BASE_URL = 'YOUR_BASE_URL';
```

**In Frontend (`/lib/constants.ts`):**

```typescript
export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_DEPLOYMENT_URL';
```

---

## 📊 Google Sheets Structure

After initialization, you'll have 5 sheets:

### 1. Customers
Customer accounts, addresses, login info

### 2. Orders
All orders with payment and delivery details

### 3. Products
Product catalog (name, price, stock)

### 4. DeliveryPartners
Delivery partner info and availability

### 5. Payments
Razorpay payment records and verification

---

## 🧪 Testing

### Test Backend
```
YOUR_DEPLOYMENT_URL?action=getProducts
```

Should return:
```json
{"success":true,"products":[...]}
```

### Test Payment
1. Add to cart
2. Checkout
3. Select "Pay Online"
4. Razorpay opens = ✅ Working!

---

## 🔧 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Failed to fetch" | Set "Who has access" to "Anyone" |
| No products showing | Run `initializeSheets` function |
| Payment not opening | Check Razorpay credentials |
| CORS error | Script properly handles CORS now |

---

## 📞 Support

**Email:** hmeberrysland@gmail.com  
**Admin Mobile:** 8885734723  

---

## 🎯 Next Steps

After setup:
1. ✅ Test customer signup
2. ✅ Test product browsing
3. ✅ Test order placement
4. ✅ Test Razorpay payment
5. ✅ Check Google Sheet for data
6. ✅ Configure SMS (optional)

---

## ⚠️ Important Notes

- **Security:** In production, hash passwords!
- **Razorpay:** Already in LIVE mode with your keys
- **CORS:** Fully configured in script
- **Access:** Must be "Anyone" for web app to work
- **Sheet ID:** Must be exact, no extra characters

---

## 🎉 You're Ready!

Follow **`/🚀_SETUP_INSTRUCTIONS.md`** for detailed steps!
