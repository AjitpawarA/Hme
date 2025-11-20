# 🔍 Order Debugging Guide

## 🚨 ISSUE: Orders Not Showing Up

You're reporting that orders placed by customers are not visible in:
1. ❌ Customer Portal → "My Orders"
2. ❌ Admin Dashboard → Orders Tab

Let's debug this step by step!

---

## ✅ Step 1: Open Browser Console

**CRITICAL: You MUST check the browser console to see what's happening!**

### How to Open Console:
1. **Chrome/Edge:** Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
2. **Firefox:** Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
3. **Safari:** Press `Cmd+Option+C`

### Look for these messages:

**When placing an order, you should see:**
```
🛒 ORDER SUBMISSION STARTED
Payment ID: COD-1234567890
Order ID: ORD-1234567890
Customer: {id: "...", name: "...", ...}
📦 Order Object: {...}
💾 Saving order to Google Sheets...
=== Submitting to Google Sheets ===
Sheet Name: Orders
Data: {...}
URL: https://script.google.com/macros/s/...
Payload: {...}
✅ Request sent to Google Sheets (no-cors mode)
💾 Save Result: true
📊 Updating product quantities...
🔄 Refreshing products...
📱 Sending SMS notifications...
✅ ORDER SUBMISSION COMPLETED
```

---

## 🔍 Step 2: Check What You See

### Scenario A: No Console Logs at All
**Problem:** Order submission function not being called

**Fix:**
1. Check if you're logged in as a customer
2. Check if items are in cart
3. Try placing a new order
4. Click "Place Order (Cash on Delivery)" button

---

### Scenario B: See Logs but "Save Result: false"
**Problem:** Google Sheets API not receiving data

**Possible Causes:**
1. ❌ Apps Script URL is wrong
2. ❌ Apps Script not deployed as web app
3. ❌ Apps Script permissions not granted

**Fix:**
1. Check `/lib/constants.ts` - verify `GOOGLE_APPS_SCRIPT_URL`
2. Re-deploy your Apps Script
3. Make sure it's deployed as "Anyone" can access

---

### Scenario C: See Logs, "Save Result: true", But Orders Not in Sheets
**Problem:** Apps Script `doPost` function issue

**Fix:**
1. Open your Apps Script
2. Click "Executions" tab
3. Check for errors
4. Verify `doPost` function exists
5. Check if `Orders` sheet exists (exact spelling)

---

### Scenario D: Orders in Google Sheets, But Not Showing in App
**Problem:** `fetchOrders()` function issue

**Fix:**
1. Check Google Sheets → Orders tab
2. Verify orders are there
3. Check if sheet is published (File → Share → Publish to web)
4. Try Connection Test in Admin Dashboard

---

## 🛠️ Step 3: Run Connection Test

### In Admin Dashboard:

1. **Login to Admin Dashboard**
2. **Click "Connection Test" tab**
3. **Click "Run All Tests"**
4. **Check results:**

You should see:
```
✅ Test Apps Script Endpoint
✅ Fetch Admins Sheet
✅ Fetch Customers Sheet
✅ Fetch Products Sheet
✅ Fetch Orders Sheet ← IMPORTANT!
✅ Fetch Delivery Partners Sheet
✅ Submit Test Data
```

**If "Fetch Orders Sheet" fails:**
- ❌ Orders sheet doesn't exist
- ❌ Orders sheet not published
- ❌ Google Sheets not accessible

---

## 📋 Step 4: Verify Google Sheets Setup

### Check 1: Orders Sheet Exists
```
1. Open your Google Sheet
2. Look for tab named "Orders" (exact spelling)
3. If missing, run setupSheets() in Apps Script
```

### Check 2: Orders Sheet Headers
**Row 1 should have these headers (in order):**
```
Order ID | Customer ID | Customer Name | Customer Mobile | 
Delivery Address | Items | Total | Payment ID | 
Payment Status | Order Status | Delivery Partner ID | 
Delivery Partner Name | Delivery Partner Mobile | 
Created At | Updated At
```

### Check 3: Sheet is Published
```
1. File → Share → Publish to web
2. Select your entire spreadsheet
3. Publish as "Web page"
4. Click "Publish"
```

---

## 🧪 Step 5: Manual Test Order

Let's place a test order and track it:

### A. Place Order
1. Open Customer Portal
2. Login (or signup if needed)
3. Add 1-2 products to cart
4. Go to Checkout
5. **Open Browser Console (F12)**
6. Click "Place Order (Cash on Delivery)"
7. **Watch console logs**

### B. Check Console Output
**Copy the console output and check:**
- ✅ Order ID generated (e.g., ORD-1734567890)
- ✅ Payment ID generated (e.g., COD-1734567890)
- ✅ Order object created
- ✅ "Request sent to Google Sheets"
- ✅ Save Result: true

### C. Check Google Sheets
1. Open your Google Sheet
2. Go to "Orders" tab
3. **Refresh the page** (F5)
4. Look for the Order ID from console
5. Check if row was added

### D. Check Customer Portal
1. After order success, click "Track Your Order"
2. OR click the package icon in header
3. Look for your order

### E. Check Admin Dashboard
1. Login to Admin Dashboard
2. Click "Orders" tab
3. Look for your order
4. Click "Refresh" if needed

---

## 🔍 Step 6: Check fetchOrders() Function

### Test in Browser Console:

**While on any page, open console and type:**

```javascript
// Import the function
import { fetchOrders } from './lib/googleSheets';

// Fetch orders
fetchOrders().then(orders => {
  console.log('📦 Fetched Orders:', orders);
  console.log('📊 Total Orders:', orders.length);
});
```

**You should see:**
```
📦 Fetched Orders: [{orderId: "ORD-...", ...}, ...]
📊 Total Orders: 1
```

**If you see `Total Orders: 0`:**
- ❌ Orders sheet is empty
- ❌ Orders sheet not accessible
- ❌ CSV export not working

---

## 🚨 Common Issues & Fixes

### Issue 1: "Orders sheet doesn't exist"
**Fix:**
```
1. Open Apps Script
2. Run setupSheets() function
3. Refresh Google Sheet
4. Verify "Orders" tab exists
```

### Issue 2: "CORS error" or "Network error"
**Fix:**
```
1. Google Sheets not published
2. File → Share → Publish to web
3. Publish entire spreadsheet
```

### Issue 3: "Orders show in Sheets but not in app"
**Fix:**
```
1. Check sheet name is exactly "Orders" (case-sensitive)
2. Verify Sheet ID in /lib/constants.ts
3. Make sure sheet is published
4. Try clearing browser cache
```

### Issue 4: "Save Result: true but no data in Sheets"
**Fix:**
```
1. Apps Script doPost() function issue
2. Check Apps Script Executions tab for errors
3. Verify doPost has permission to edit sheet
4. Re-deploy Apps Script
```

### Issue 5: "Order shows but items are empty"
**Fix:**
```
This is a JSON parsing issue. The items array is being saved
but not parsed correctly when reading.

Check console for: "Could not parse order items"
```

---

## ✅ Quick Checklist

Run through this checklist:

- [ ] Browser console open when placing order
- [ ] See "🛒 ORDER SUBMISSION STARTED" in console
- [ ] See "✅ ORDER SUBMISSION COMPLETED" in console
- [ ] "Save Result: true" in console
- [ ] Google Sheets has "Orders" tab
- [ ] Orders tab has correct headers in row 1
- [ ] Google Sheet is published to web
- [ ] Apps Script deployed as web app
- [ ] Apps Script URL correct in /lib/constants.ts
- [ ] SHEET_ID correct in /lib/constants.ts
- [ ] Connection Test passes all tests
- [ ] Can see order data in Google Sheets manually
- [ ] Waited 2-3 seconds after placing order
- [ ] Tried refreshing the Orders page

---

## 🎯 What to Share for Help

If orders still don't show, share these details:

### 1. Console Output
```
Copy and paste the console output when placing an order
```

### 2. Connection Test Results
```
Screenshot or text of Connection Test results
```

### 3. Google Sheets Status
```
- Does "Orders" tab exist? (Yes/No)
- Does it have headers in row 1? (Yes/No)
- Do you see any order rows? (Yes/No)
- Is sheet published to web? (Yes/No)
```

### 4. Apps Script Status
```
- Is Apps Script deployed? (Yes/No)
- Deployment type: Web app
- Execute as: Me
- Who has access: Anyone
- Any errors in Executions tab? (Yes/No)
```

---

## 💡 Most Likely Issue

Based on the symptoms, the most likely issue is:

**1. Apps Script not receiving data**
- Order submission says "success" (no-cors mode)
- But Apps Script doPost() not called
- Check Apps Script Executions tab

**2. Orders sheet doesn't exist**
- Run setupSheets() in Apps Script
- Creates all required sheets

**3. Sheet not published**
- fetchOrders() can't access the sheet
- Publish to web as described above

---

## 🚀 Next Step

**RIGHT NOW, do this:**

1. **Open Browser Console** (F12)
2. **Place a test order**
3. **Copy ALL console output**
4. **Check Google Sheets for order data**
5. **Report what you see**

The console logs will tell us exactly what's happening!

---

**Let's get your orders working!** 🔍🛒📦
