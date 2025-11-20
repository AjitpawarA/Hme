# 🚀 COMPLETE DEPLOYMENT GUIDE - NEW DATABASE

## 🎯 What You're Deploying

A **COMPLETE E-COMMERCE BACKEND** using Google Sheets as database with:
- ✅ Customer Registration & Login (Authentication)
- ✅ Admin Authentication
- ✅ Products Management (5 Sample Products)
- ✅ Orders Management
- ✅ Razorpay Payment Gateway (LIVE MODE)
- ✅ SMS Notifications (Infobip)
- ✅ Delivery Partners Management

---

## 📊 NEW DATABASE

**Google Sheet URL:**
```
https://docs.google.com/spreadsheets/d/1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758/edit
```

**Status:** 🆕 Fresh, empty sheet (will be auto-populated)

---

## 🔧 STEP-BY-STEP DEPLOYMENT

### ✅ STEP 1: Open Your New Google Sheet

1. **Click this link:**
   ```
   https://docs.google.com/spreadsheets/d/1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758/edit
   ```

2. **Make sure you have edit access**
   - You should see a blank spreadsheet
   - No sheets/tabs yet - that's perfect! ✅

---

### ✅ STEP 2: Open Apps Script Editor

1. **In your Google Sheet, click:**
   - **Extensions** → **Apps Script**

2. **You'll see a code editor**
   - Delete any existing code (should be empty)

---

### ✅ STEP 3: Copy & Paste Backend Code

1. **Open this file:** `/NEW_GOOGLE_APPS_SCRIPT_COMPLETE.js`

2. **Copy ALL the code** (Ctrl+A, Ctrl+C)

3. **Paste into Apps Script editor** (Ctrl+V)

4. **Verify the CONFIG section** at the top:
   ```javascript
   const CONFIG = {
     SPREADSHEET_ID: '1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758', ✅
     RAZORPAY_KEY_ID: 'rzp_live_Rhcl18cEsz9wEB', ✅
     RAZORPAY_KEY_SECRET: 'K4FkcvVPqbGju1yJbUO7HpBF', ✅
     INFOBIP_API_KEY: 'b00b4f2eb16e41c3d3d7e13efadc8aa8-...', ✅
     ADMIN_PHONE: '8885734723', ✅
   }
   ```

5. **Save** (Ctrl+S or File → Save)
   - Name it: "HME Berrysland Backend"

---

### ✅ STEP 4: Initialize Database

**This creates all sheets and adds sample data**

1. **At the top, find the function dropdown**
   - Should say: "Select function"

2. **Click dropdown and select:**
   ```
   initializeDatabase
   ```

3. **Click the ▶️ RUN button**

4. **Grant Permissions** (First time only):
   - Click "Review Permissions"
   - Select your Google account
   - Click "Advanced"
   - Click "Go to HME Berrysland Backend (unsafe)"
   - Click "Allow"

5. **Wait for execution** (takes 5-10 seconds)

6. **Check the logs:**
   - View → Logs (or Ctrl+Enter)
   - You should see:
     ```
     ✅✅✅ DATABASE INITIALIZATION COMPLETE! ✅✅✅
     ```

7. **Go back to your Google Sheet**
   - Refresh the page (F5)
   - You should now see **6 TABS** at the bottom:
     1. **Customers** (empty - will fill on registration)
     2. **Products** (5 sample products) ✅
     3. **Orders** (empty - will fill on orders)
     4. **Payments** (empty - will fill on payments)
     5. **DeliveryPartners** (1 sample partner)
     6. **Admins** (1 default admin)

---

### ✅ STEP 5: Deploy as Web App

1. **In Apps Script editor, click:**
   - **Deploy** → **New deployment**

2. **Click the gear icon ⚙️** next to "Select type"
   - Select: **Web app**

3. **Fill in the form:**
   ```
   Description: HME Berrysland Backend v1.0
   Execute as: Me (your-email@gmail.com)
   Who has access: Anyone
   ```

4. **Click "Deploy"**

5. **Authorize again if prompted**
   - Click "Authorize access"
   - Select your account
   - Allow

6. **COPY THE DEPLOYMENT URL** ⚠️ IMPORTANT!
   - It looks like:
     ```
     https://script.google.com/macros/s/AKfycbz1234567890abcdefghijklmnopqrstuvwxyz/exec
     ```
   - **SAVE THIS URL!** You'll need it in the next step

---

### ✅ STEP 6: Update Frontend Configuration

1. **Open this file:** `/lib/constants.ts`

2. **Find this line:**
   ```typescript
   export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_NEW_DEPLOYMENT_URL_HERE';
   ```

3. **Replace with your deployment URL:**
   ```typescript
   export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz.../exec';
   ```
   *(Use the URL you copied in Step 5)*

4. **Save the file** (Ctrl+S)

---

### ✅ STEP 7: Test Backend Connection

**Open these URLs in your browser:**

#### Test 1: Backend Status
```
https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec?action=test
```

**Expected Response:**
```json
{
  "success": true,
  "message": "🎉 Backend is working perfectly!",
  "timestamp": "2025-11-20T...",
  "database": "Connected to HME Berrysland Database"
}
```

#### Test 2: Get Products
```
https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec?action=getProducts
```

**Expected Response:**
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
    ... (4 more products)
  ]
}
```

---

### ✅ STEP 8: Test Your Application

1. **Open your application** in browser

2. **You should see:**
   - 🍓 **5 Products displayed** on home page
   - All products should have images
   - Prices should be visible

3. **Test Shopping Flow:**
   - Click "Add to Cart" on any product ✅
   - View Cart ✅
   - Proceed to Checkout ✅
   - Fill delivery details ✅
   - Select "Pay Online" (Razorpay) ✅
   - Click "Place Order" ✅
   - **Razorpay payment gateway should open!** 🎉

4. **Test Customer Registration:**
   - Click "Sign Up"
   - Fill details (name, mobile, email, password, address)
   - Click "Register"
   - Should show success message ✅
   - Check "Customers" sheet in Google Sheet - new row added! ✅

5. **Test Admin Login:**
   - Go to Admin Panel
   - Username: `admin`
   - Password: `admin123`
   - Should see dashboard ✅

---

## 📊 DATABASE STRUCTURE

After initialization, your Google Sheet has these tabs:

### 1. **Customers Sheet**
| Customer ID | Name | Email | Mobile | Password | Address Line 1 | Address Line 2 | City | State | Pincode | Created At | Last Login |

**Sample:** Empty (fills when customers register)

---

### 2. **Products Sheet**
| Product ID | Name | Price | Unit | Category | Image | Stock | Active |

**Sample Data:**
- PROD-001: Fresh Strawberries (₹299)
- PROD-002: Organic Strawberries (₹399)
- PROD-003: Strawberry Jam (₹249)
- PROD-004: Strawberry Smoothie Mix (₹199)
- PROD-005: Dried Strawberries (₹349)

---

### 3. **Orders Sheet**
| Order ID | Customer ID | Customer Name | Customer Mobile | Items (JSON) | Subtotal | Delivery Charge | Total Amount | Payment Method | Payment ID | Delivery Address | Status | Delivery Partner ID | Delivery Partner Name | Delivery Partner Mobile | Created At | Updated At |

**Sample:** Empty (fills when orders placed)

---

### 4. **Payments Sheet**
| Payment ID | Razorpay Order ID | Razorpay Payment ID | Razorpay Signature | Customer ID | Customer Name | Customer Mobile | Amount (INR) | Currency | Status | Created At | Verified At |

**Sample:** Empty (fills when payments made)

---

### 5. **DeliveryPartners Sheet**
| Partner ID | Name | Mobile | Password | Vehicle Type | Vehicle Number | Status | Current Orders | Total Deliveries | Created At |

**Sample Data:**
- DEL-001: Raj Kumar (Bike - KA01AB1234)

---

### 6. **Admins Sheet**
| Admin ID | Username | Password | Name | Email | Mobile | Created At |

**Sample Data:**
- ADMIN-001: admin / admin123

---

## 🎯 COMPLETE FLOW TEST

### 1. Customer Registration Flow
```
Customer clicks "Sign Up"
  ↓
Fills: Name, Mobile, Email, Password, Address
  ↓
Clicks "Register"
  ↓
Frontend → POST to Apps Script
  action: registerCustomer
  ↓
Backend checks if mobile exists
  ↓
If new → Saves to Customers sheet
  ↓
Sends welcome SMS via Infobip
  ↓
Returns customer data
  ↓
Customer logged in automatically ✅
```

### 2. Shopping & Payment Flow
```
Customer browses products (fetched from Products sheet)
  ↓
Adds items to cart
  ↓
Proceeds to checkout
  ↓
Fills delivery address
  ↓
Selects "Pay Online"
  ↓
Clicks "Place Order"
  ↓
Frontend → POST: createRazorpayOrder
  ↓
Backend creates Razorpay order (LIVE API)
  ↓
Saves to Payments sheet
  ↓
Returns order ID to frontend
  ↓
Frontend opens Razorpay checkout dialog
  ↓
Customer enters card details & pays
  ↓
Razorpay processes payment
  ↓
Razorpay callback to frontend
  ↓
Frontend → POST: verifyRazorpayPayment
  ↓
Backend verifies signature (HMAC SHA256)
  ↓
Updates Payments sheet (status = paid)
  ↓
Frontend → POST: saveOrder
  ↓
Backend saves to Orders sheet
  ↓
Updates product stock in Products sheet
  ↓
Sends SMS to customer & admin
  ↓
Order complete! ✅
```

---

## 🔍 TROUBLESHOOTING

### Issue 1: "Failed to fetch" error
**Solution:**
1. Go to Apps Script → Deploy → Manage deployments
2. Click ⚙️ next to active deployment
3. Set "Who has access" = **Anyone**
4. Click "Update"
5. Test again

---

### Issue 2: Products not showing
**Solution:**
1. Test products API directly:
   ```
   YOUR_URL/exec?action=getProducts
   ```
2. Should return JSON with 5 products
3. If empty, run `initializeDatabase` again in Apps Script

---

### Issue 3: Razorpay not opening
**Solution:**
1. Check browser console (F12)
2. Look for error messages
3. Verify `GOOGLE_APPS_SCRIPT_URL` in `/lib/constants.ts`
4. Make sure it ends with `/exec`

---

### Issue 4: SMS not sending
**Solution:**
- SMS will send to real phone numbers
- Check Infobip dashboard for delivery status
- Phone numbers auto-formatted (+91 prefix)

---

## ✅ SUCCESS CHECKLIST

- [ ] Opened new Google Sheet
- [ ] Pasted code into Apps Script
- [ ] Ran `initializeDatabase` successfully
- [ ] See 6 tabs in Google Sheet
- [ ] Products sheet has 5 products
- [ ] Deployed as Web App
- [ ] Copied deployment URL
- [ ] Updated `/lib/constants.ts` with URL
- [ ] Tested: `?action=test` ✅
- [ ] Tested: `?action=getProducts` ✅
- [ ] Opened app - products visible ✅
- [ ] Added to cart - works ✅
- [ ] Checkout - Razorpay opens ✅

---

## 🎉 YOU'RE DONE!

Your complete e-commerce backend is now live with:

✅ **Customer authentication** (register/login)  
✅ **5 Products** with images  
✅ **Razorpay LIVE payments** (real money!)  
✅ **SMS notifications** (real SMS!)  
✅ **Order management**  
✅ **Delivery partner system**  
✅ **Admin dashboard**  

**Start shopping! 🍓**

---

## 📞 SUPPORT

If you need help:
1. Check Apps Script logs (View → Logs)
2. Check browser console (F12)
3. Test each API endpoint individually
4. Verify all credentials in CONFIG section

**Email:** hmeberrysland@gmail.com  
**Admin Phone:** 8885734723

---

## 🔐 CREDENTIALS

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Sample Delivery Partner:**
- Mobile: `9876543210`
- Password: `delivery123`

**Change these after deployment!**
