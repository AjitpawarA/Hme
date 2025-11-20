# 🔧 Troubleshooting: "Failed to fetch" Error

## 🚨 Problem
Getting "Cannot reach Apps Script: Failed to fetch" error in Admin Dashboard

## 📍 Your Current Configuration
- **Sheet ID:** `1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0`
- **Apps Script URL:** `https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec`

---

## ✅ Solution Checklist

Follow these steps in order:

### Step 1: Verify Google Apps Script Deployment

1. **Open your Google Sheet:**
   - URL: https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/edit

2. **Open Apps Script Editor:**
   - Click **Extensions → Apps Script**

3. **Verify Code is Present:**
   - Check if you see the `doPost()` and `handleDelete()` functions
   - If missing, copy ALL code from `/📋_GOOGLE_APPS_SCRIPT_COMPLETE.gs`

4. **Save the Script:**
   - Click the **💾 Save** icon
   - Wait for "Saved" confirmation

---

### Step 2: Deploy/Redeploy as Web App

This is the **most common fix** for "Failed to fetch" errors.

#### Option A: First-Time Deployment

1. Click **Deploy → New deployment**
2. Click **⚙️ (gear icon)** next to "Select type"
3. Select **Web app**
4. Fill in settings:
   ```
   Description: HME's Berrysland API
   Execute as: Me (your-email@gmail.com)
   Who has access: Anyone
   ```
5. Click **Deploy**
6. Click **Authorize access**
7. **Choose your Google account**
8. Click **Advanced** (if you see a warning)
9. Click **Go to [Project Name] (unsafe)**
10. Click **Allow**
11. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/...../exec`)
12. **Update `/lib/constants.ts`** with the new URL

#### Option B: Already Deployed? Update It!

If you already deployed but it's not working:

1. Click **Deploy → Manage deployments**
2. Click **✏️ Edit** on your active deployment
3. Under **Version**, click the dropdown
4. Select **New version**
5. Click **Deploy**
6. **The URL stays the same** (no need to update constants.ts)
7. Click **Done**

---

### Step 3: Test the Deployment Directly

After deploying, test if the Apps Script is working:

1. **Open a new browser tab**
2. **Paste this URL** (replace with your actual deployment URL):
   ```
   https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec
   ```
3. **Expected Result:**
   - You should see: `{"success":false,"error":"Invalid action"}` 
   - This is GOOD! It means the script is running.
4. **If you see an error page:**
   - The deployment didn't work
   - Go back to Step 2

---

### Step 4: Verify Sheet Structure

1. **Open your Google Sheet**
2. **Check for these tabs:**
   - Customers
   - Products
   - Orders
   - DeliveryPartners
   - Admins

3. **If tabs are missing, run setup:**
   - Go to Apps Script Editor
   - Find `setupSheets` function
   - Click **▶️ Run**
   - Grant permissions if asked
   - Check execution log for "✅ All sheets created/verified!"

---

### Step 5: Check Sheet Headers

Open each sheet and verify the headers match exactly:

#### Customers Sheet (Column Headers):
```
ID | Name | Mobile | Email | Password | DoorNo | BuildingName | AreaStreet | City | Pincode | Landmark | Latitude | Longitude | CreatedAt
```

#### Products Sheet (Column Headers):
```
ID | Name | Description | PurchasePrice | SellingPrice | ImageURL | Category | AvailableQuantity
```

#### Orders Sheet (Column Headers):
```
OrderID | CustomerID | CustomerName | CustomerMobile | DeliveryAddress | Items | Total | PaymentID | PaymentStatus | OrderStatus | DeliveryPartnerID | DeliveryPartnerName | DeliveryPartnerMobile | CreatedAt | UpdatedAt
```

#### DeliveryPartners Sheet (Column Headers):
```
ID | Name | Mobile | Password | IsAvailable
```

#### Admins Sheet (Column Headers):
```
ID | Name | Username | Password | Mobile | Email | CreatedAt
```

**If headers don't match:**
1. Run the `setupSheets()` function in Apps Script
2. Or manually add missing columns

---

### Step 6: Test Apps Script Functions

In Apps Script Editor, test if functions work:

1. **Test Sheet Structure:**
   ```
   Click: testSheetStructure
   Click: ▶️ Run
   Check logs for: ✅ All sheets exist
   ```

2. **Test Add Delivery Partner:**
   ```
   Click: testAddDeliveryPartner
   Click: ▶️ Run
   Check logs for: ✅ PASSWORD STORED CORRECTLY!
   ```

3. **Test Delete:**
   ```
   Click: testDeleteDeliveryPartner
   Click: ▶️ Run
   Check logs for: ✅ DELETION SUCCESSFUL!
   ```

**If any test fails:**
- Check the execution log for error details
- Common errors:
  - "Sheet not found" → Run `setupSheets()`
  - "Column not found" → Fix headers (Step 5)
  - "Permission denied" → Reauthorize the script

---

## 🔍 Common Issues & Fixes

### Issue 1: "Failed to fetch" error
**Cause:** Apps Script not deployed or deployment outdated
**Fix:** Follow Step 2 → Option B (Update deployment with new version)

### Issue 2: "Script function not found"
**Cause:** Old version of script is deployed
**Fix:** Deploy → Manage deployments → Edit → New version

### Issue 3: "Authorization required"
**Cause:** Script needs permission to access Google Sheets
**Fix:** 
1. In Apps Script, click any function
2. Click Run
3. Click "Review Permissions"
4. Grant access

### Issue 4: CORS errors in browser console
**Cause:** Normal behavior with `mode: 'no-cors'`
**Fix:** This is expected. The requests still work even with the warning.

### Issue 5: Wrong URL in constants.ts
**Cause:** Copied the wrong URL
**Fix:** 
1. Go to Deploy → Manage deployments
2. Copy the EXACT URL from "Web app" row
3. URL should end with `/exec` (NOT `/dev`)
4. Update `/lib/constants.ts`

---

## 🧪 Testing After Fix

After completing the steps above:

1. **Refresh your admin dashboard**
2. **Check the "Connection Test" section**
3. **You should see:**
   - ✅ Google Sheets: Connected
   - ✅ Apps Script: Connected
   - List of sheet names

4. **If still failing:**
   - Open browser console (F12)
   - Look for detailed error messages
   - Check the Network tab for the failed request
   - Take a screenshot and review the error

---

## 📝 Quick Reference Commands

### In Apps Script Editor:

```javascript
// Setup all sheets with proper headers
setupSheets()

// Verify sheets exist and headers are correct
testSheetStructure()

// Test adding a delivery partner
testAddDeliveryPartner()

// Test deletion
testDeleteDeliveryPartner()
```

### Check Deployment URL:
1. Deploy → Manage deployments
2. Look for "Active" deployment
3. Copy the Web app URL
4. Should look like: `https://script.google.com/macros/s/[LONG_ID]/exec`

---

## 🎯 Most Likely Solution

**90% of "Failed to fetch" errors are fixed by:**

1. Going to Apps Script
2. Click **Deploy → Manage deployments**
3. Click **✏️ Edit**
4. Select **New version**
5. Click **Deploy**
6. Done!

The script needs to be redeployed with a new version whenever you make code changes.

---

## 🆘 Still Not Working?

If you've tried everything above and it still doesn't work:

### Check Browser Console for Errors:
1. Press **F12** (or right-click → Inspect)
2. Go to **Console** tab
3. Look for red error messages
4. Common errors:
   - `net::ERR_FAILED` → Deployment issue
   - `405 Method Not Allowed` → Wrong HTTP method
   - `403 Forbidden` → Permission issue

### Verify the Exact URL:
Your deployed URL should be:
```
https://script.google.com/macros/s/[DEPLOYMENT_ID]/exec
```

**NOT:**
- `.../dev` (this is development URL, won't work)
- `.../macros/d/...` (this is script editor URL)

### Last Resort - Fresh Deployment:
1. Deploy → Manage deployments
2. Click **🗑️ Archive** on old deployment
3. Deploy → New deployment
4. Set up fresh (Step 2, Option A)
5. Copy NEW URL
6. Update `/lib/constants.ts`

---

## ✅ Success Indicators

You'll know it's working when:

1. **Admin Dashboard shows:**
   - ✅ Google Sheets: Connected
   - ✅ Apps Script: Connected
   - List of your sheets (Customers, Products, Orders, etc.)

2. **No errors in console**

3. **You can:**
   - Add delivery partners
   - Add products
   - Delete items
   - View orders
   - Assign delivery partners

---

**Good Luck! 🚀**

If you're still stuck after following ALL steps above, the issue might be:
- Browser cache (try incognito mode)
- Network restrictions (try different network)
- Google account permissions (try re-authorizing)