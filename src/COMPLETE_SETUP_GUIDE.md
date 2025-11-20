# 🚀 COMPLETE SETUP GUIDE - Fix All Errors

## ⚠️ CRITICAL: Follow EVERY step in order!

---

## 📋 STEP 1: Setup Google Sheet Structure

### 1.1 Open Your Google Sheet
Open: https://docs.google.com/spreadsheets/d/1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg/edit

### 1.2 Verify Sheet Tabs
Your spreadsheet MUST have these 5 tabs (sheets):
- ✅ Customers
- ✅ Products  
- ✅ Orders
- ✅ DeliveryPartners
- ✅ Admins

### 1.3 Verify "Orders" Sheet Headers
**CRITICAL:** The "Orders" sheet Row 1 must have EXACTLY these headers in this order:

```
Order ID | Customer ID | Customer Name | Customer Mobile | Delivery Address | Items  | Total | Payment ID | Payment Status | Order Status | Delivery Partner ID | Delivery Partner Name | Delivery Partner Mobile | Created At | Updated At
```

**⚠️ IMPORTANT NOTES:**
- Notice "Items " has a SPACE after it (column F)
- Headers are case-sensitive
- Order matters!

---

## 📋 STEP 2: Setup Google Apps Script

### 2.1 Open Apps Script Editor
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. You'll see the script editor

### 2.2 Delete Old Code
1. Select ALL existing code
2. Delete it

### 2.3 Paste New Code
1. Open the file `/GOOGLE_APPS_SCRIPT.js` in this project
2. Copy ALL the code
3. Paste it into the Apps Script editor
4. Click **Save** (💾 icon or Ctrl+S)
5. Name it: "Berrysland API"

### 2.4 Test the Script
1. In the function dropdown (top), select **testAddOrder**
2. Click **Run** (▶️ button)
3. **First time only:** You'll see "Authorization required"
   - Click **Review Permissions**
   - Select your Google account
   - Click **Advanced**
   - Click **Go to Berrysland API (unsafe)**
   - Click **Allow**
4. After authorization, click **Run** again
5. Check the **Execution log** at the bottom
6. Should see: `✅ Check your Orders sheet for the test order!`
7. **Open your Orders sheet** - you should see a TEST order row!

### 2.5 Deploy as Web App
1. Click **Deploy** → **New deployment**
2. Click the **gear icon** (⚙️) next to "Select type"
3. Select **Web app**
4. Configure settings:
   ```
   Description: Berrysland API
   Execute as: Me (your-email@gmail.com)
   Who has access: Anyone ⚠️ MUST BE "ANYONE"!
   ```
5. Click **Deploy**
6. You'll see "New deployment created successfully"
7. **COPY** the **Web app URL** (looks like: `https://script.google.com/macros/s/ABC.../exec`)
8. **IMPORTANT:** Save this URL! You need it for the next step

---

## 📋 STEP 3: Update App Configuration

### 3.1 Update Constants File
1. Open `/lib/constants.ts` in this project
2. Update line 3 with YOUR Apps Script URL from Step 2.5:
   ```typescript
   export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_ACTUAL_URL_HERE/exec';
   ```
3. Verify line 2 has your Sheet ID:
   ```typescript
   export const SHEET_ID = '1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg';
   ```
4. Verify line 10 has the correct mobile:
   ```typescript
   export const ADMIN_MOBILE = '8885734723';
   ```

---

## 📋 STEP 4: Test the Integration

### 4.1 Clear Browser Cache
1. Open Chrome/Firefox
2. Press **F12** (Developer Tools)
3. Right-click the refresh button
4. Select **Empty Cache and Hard Reload**

### 4.2 Test Order Submission
1. **Refresh your app** (reload the page)
2. **Login** as a customer or create new account:
   ```
   Email: test@test.com
   Password: test123
   ```
3. **Add products** to cart
4. **Go to Checkout**
5. **Place Order** (COD)

### 4.3 Check Browser Console
1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Look for these logs:
   ```
   🛒 ORDER SUBMISSION STARTED
   📦 Order Object: {...}
   💾 Saving order to Google Sheets...
   === SUBMITTING TO GOOGLE SHEETS ===
   🔄 Attempting submission...
   ✅ Request sent successfully (no-cors mode)
   ```

### 4.4 Verify in Google Sheet
1. **Open your Google Sheet**
2. Go to **Orders** tab
3. **Refresh** the sheet (F5)
4. You should see your order in a new row!
5. Check the "Items " column - should have JSON like:
   ```
   [{"id":"1","name":"Strawberry","quantity":2,"sellingPrice":100}]
   ```

---

## 🔧 TROUBLESHOOTING

### ❌ Issue: "Apps Script URL is undefined"
**Solution:**
- Check `/lib/constants.ts` line 3
- Make sure URL is copied correctly
- URL should start with `https://script.google.com/macros/s/`
- URL should end with `/exec`

### ❌ Issue: "Sheet not found: Orders"
**Solution:**
- Check your Google Sheet has a tab named exactly "Orders" (case-sensitive)
- No extra spaces in the tab name

### ❌ Issue: "No data appearing in Google Sheet"
**Solution:**
1. Open Apps Script editor
2. Click **Executions** (clock icon on left)
3. Look for recent executions
4. If you see errors, click to see details
5. Common errors:
   - "Permission denied" → Re-authorize the script (Step 2.4)
   - "Sheet not found" → Check sheet tab names
   - "Headers mismatch" → Check Orders sheet headers (Step 1.3)

### ❌ Issue: "Authorization required" keeps appearing
**Solution:**
1. Go to Apps Script editor
2. Click **Project Settings** (gear icon)
3. Scroll down to "Google Cloud Platform (GCP) Project"
4. Click **Change project**
5. Select "New Standard GCP project"
6. Save
7. Try deploying again

### ❌ Issue: Console shows "no-cors" but data not in sheet
**Solution:**
This is a CORS limitation. The request IS being sent, but we can't verify the response.
To verify if it's working:

1. Open Apps Script editor
2. Click **Executions** (clock icon)
3. Look for recent executions in last few minutes
4. Click on any execution to see logs
5. If you see "✅ Row added successfully" → It's working!
6. If you see errors → Fix them based on the error message

---

## 📱 SMS NOTIFICATIONS

SMS notifications are sent via Infobip API. Configuration:
- API Key: Already set in `/lib/constants.ts`
- Admin Mobile: `8885734723`
- Base URL: `https://38xdzn.api.infobip.com`

Notifications sent:
1. **To Admin:** When new order placed
2. **To Customer:** Order confirmation
3. **To Customer:** When order status changes
4. **To Customer:** When out for delivery
5. **To Customer:** When delivered

---

## ✅ VERIFICATION CHECKLIST

Before going live, verify:

- [ ] Google Sheet has all 5 tabs (Customers, Products, Orders, DeliveryPartners, Admins)
- [ ] Orders sheet has correct 15 column headers
- [ ] Apps Script is deployed as Web App with "Anyone" access
- [ ] Apps Script test function works (testAddOrder)
- [ ] Apps Script URL is updated in `/lib/constants.ts`
- [ ] Sheet ID is correct in `/lib/constants.ts`
- [ ] Admin mobile is `8885734723`
- [ ] Can place test order successfully
- [ ] Test order appears in Google Sheet
- [ ] Items column shows JSON data correctly
- [ ] Can see orders in Admin Dashboard
- [ ] Can see orders in Customer portal

---

## 🎯 FINAL TEST

1. **Customer Flow:**
   - ✅ Create new customer account
   - ✅ Browse products
   - ✅ Add to cart
   - ✅ Checkout
   - ✅ Place COD order
   - ✅ See success message
   - ✅ View order in "Track Orders"

2. **Admin Flow:**
   - ✅ Login to admin (username: admin, password: admin123)
   - ✅ See the new order in dashboard
   - ✅ Auto-refresh shows updates
   - ✅ Can assign delivery partner
   - ✅ Can update order status

3. **Delivery Flow:**
   - ✅ Login as delivery partner
   - ✅ See assigned orders
   - ✅ View delivery location on Google Maps
   - ✅ Can mark order as delivered

---

## 🆘 STILL STUCK?

### Check Apps Script Execution Logs
1. Open Apps Script editor
2. Click **Executions** icon (🕐)
3. Look at the most recent executions
4. Click on any to see detailed logs
5. Errors will show here!

### Enable Apps Script Logging
Add this to the top of `doPost()` in Apps Script:
```javascript
Logger.log('=== NEW REQUEST ===');
Logger.log('Request: ' + JSON.stringify(e));
```

Then check **View** → **Execution log** after making a request.

### Test Apps Script Directly
1. In Apps Script editor
2. Change `testAddOrder()` function to create a real order
3. Click **Run**
4. Check execution log
5. Check Google Sheet

---

## 📞 IMPORTANT NOTES

1. **no-cors mode:** The app uses `mode: 'no-cors'` which means:
   - Request is sent successfully
   - Response cannot be read (CORS restriction)
   - Check Google Sheet to verify data was saved
   - Check Apps Script Executions to see if it ran

2. **Data appears delayed:** 
   - Google Sheets may take 1-2 seconds to update
   - Refresh the sheet to see new data
   - Admin dashboard auto-refreshes every 10 seconds

3. **Duplicate orders:**
   - Each status update creates a new row
   - This is intentional for order history
   - Latest row = current status

---

## ✨ SUCCESS INDICATORS

If everything is working:
- ✅ Orders appear in Google Sheet within 1-2 seconds
- ✅ Admin sees new orders (auto-refresh)
- ✅ Customer sees order in "Track Orders"
- ✅ SMS notifications sent (check phone)
- ✅ No errors in browser console (F12)
- ✅ Apps Script executions show success

**Your system is now 100% operational!** 🎉
