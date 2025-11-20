# 🔧 UPDATE GOOGLE APPS SCRIPT - Fix Availability Updates

## 🐛 THE PROBLEM

**Issue:** When you toggle delivery partner availability in the admin panel:
- ✅ UI updates instantly
- ✅ Data sent to Google Sheets
- ❌ **Column E (isAvailable) NOT updated**
- ❌ Creates duplicate rows instead

**Root Cause:** 
The current `handleAdd()` function **always appends a new row**, even if the ID already exists. It should **UPDATE the existing row** instead.

---

## ✅ THE SOLUTION

**Updated Script Features:**
1. ✅ Checks if ID already exists
2. ✅ **UPDATES** existing row (no duplicates)
3. ✅ **APPENDS** new row only if ID doesn't exist
4. ✅ Detailed logging for debugging
5. ✅ Test function to verify updates work

---

## 📋 STEP-BY-STEP UPDATE INSTRUCTIONS

### Step 1: Open Apps Script Editor

**Option A - Direct Link:**
```
https://script.google.com/home/projects/1UPE6p1GNTvIwbzKn7_0O0kh8mjPGD2hZNHpd2EtLy9k1vKvAjZ3vJkqL/edit
```

**Option B - From Google Sheet:**
1. Open: https://docs.google.com/spreadsheets/d/1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg/edit
2. Click: **Extensions** → **Apps Script**

---

### Step 2: Backup Current Code (IMPORTANT!)

Before making changes:
```
1. Select ALL code (Ctrl+A)
2. Copy (Ctrl+C)
3. Paste into a text file
4. Save as "backup-apps-script.gs"
```

This allows you to rollback if needed.

---

### Step 3: Replace with Updated Code

1. **Open the new script file:**
   - File: `/📋_UPDATED_GOOGLE_APPS_SCRIPT.gs` (in this project)

2. **Select ALL text:**
   - Press `Ctrl+A` to select all

3. **Copy:**
   - Press `Ctrl+C`

4. **Go back to Apps Script editor**

5. **Delete ALL existing code:**
   - Press `Ctrl+A` in Apps Script
   - Press `Delete`

6. **Paste new code:**
   - Press `Ctrl+V`

7. **Save:**
   - Press `Ctrl+S`
   - Or click the 💾 Save icon

---

### Step 4: Test the Update Function

**Before deploying, test that updates work:**

1. In Apps Script editor, find the function dropdown at the top
2. Select: `testUpdateDeliveryPartner`
3. Click: **Run** ▶️
4. Check execution log (View → Logs)

**Expected Output:**
```
=== TEST: Update Delivery Partner Availability ===

Step 1: Creating partner with isAvailable=true...
✅ Row APPENDED to DeliveryPartners
Created row: ["DEL-UPDATE-TEST-...", "Test Update Partner", "7777777777", "testpass123", "true"]
Column E (isAvailable): true
✅ Initial creation successful - isAvailable = true

Step 2: Updating partner to isAvailable=false...
🔄 Found existing record at row 5
✅ Row UPDATED at row 5 in DeliveryPartners
Updated row: ["DEL-UPDATE-TEST-...", "Test Update Partner", "7777777777", "testpass123", "false"]
Column E (isAvailable): false
Number of rows with this ID: 1
✅ UPDATE SUCCESSFUL!
   - Only 1 row exists (no duplicate)
   - isAvailable changed from true to false

Step 3: Cleaning up test data...
✅ Test complete!
```

**If test passes:** ✅ Continue to Step 5
**If test fails:** ❌ Check the error message and ensure code was copied correctly

---

### Step 5: Deploy New Version

1. Click: **Deploy** → **Manage deployments**

2. Click: ⚙️ **Edit** (on the existing deployment)

3. Under "Version":
   - Click dropdown
   - Select: **New version**
   - Description: "Added UPDATE support for delivery partner availability"

4. Click: **Deploy**

5. **IMPORTANT:** Copy the new Web App URL
   - It should be the same as before
   - Format: `https://script.google.com/macros/s/...../exec`

6. Click: **Done**

---

### Step 6: Verify Deployment

1. Click: **Deploy** → **Test deployments**
2. Click the URL
3. Should see:
```json
{
  "success": true,
  "message": "HME Berrysland API is running! ✅ UPDATE SUPPORT ENABLED",
  "timestamp": "2024-...",
  "version": "2.0 - With UPDATE support"
}
```

**See "UPDATE SUPPORT ENABLED"?** ✅ You're good!

---

### Step 7: Test in Admin Panel

1. **Open your admin panel** and login

2. **Go to "Delivery Partners" tab**

3. **Find a partner** (or create one first)

4. **Check current Google Sheet:**
   - Open DeliveryPartners tab
   - Note the `isAvailable` value (Column E)
   - Note the row number

5. **Toggle availability:**
   - Click "Mark Unavailable" or "Mark Available"
   - See success toast

6. **Wait 5 seconds** (for script to process)

7. **Check Google Sheet again:**
   - Press F5 to refresh
   - Column E should be updated! ✅
   - **VERIFY: Only ONE row for that partner** (no duplicates)

8. **Check browser console (F12):**
```
✅ Availability updated in Google Sheets
```

9. **Toggle again** to verify it works both ways

---

## 🔍 VERIFICATION CHECKLIST

After updating the script:

### ✅ Test 1: Initial Creation
- [ ] Create new delivery partner
- [ ] Check Google Sheet - row appended
- [ ] Column E shows "true"

### ✅ Test 2: Update to Unavailable
- [ ] Mark partner as unavailable
- [ ] Wait 5 seconds
- [ ] Refresh Google Sheet (F5)
- [ ] Column E changed to "false"
- [ ] Only ONE row for this partner (no duplicate)

### ✅ Test 3: Update to Available
- [ ] Mark partner as available
- [ ] Wait 5 seconds
- [ ] Refresh Google Sheet (F5)
- [ ] Column E changed back to "true"
- [ ] Still only ONE row

### ✅ Test 4: Assignment Works
- [ ] Go to Orders tab
- [ ] Try to assign delivery
- [ ] Available partners appear in dropdown
- [ ] Can successfully assign

---

## 📊 WHAT CHANGED IN THE CODE

### Before (Old Code):
```javascript
function handleAdd(sheetName, data) {
  // ... map data to row ...
  
  // ❌ Always appends - creates duplicates!
  sheet.appendRow(row);
  Logger.log('✅ Row appended successfully');
}
```

### After (New Code):
```javascript
function handleAdd(sheetName, data) {
  // ✅ NEW: Check if ID already exists
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();
  let existingRowIndex = -1;
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
      existingRowIndex = i + 1;
      Logger.log('🔄 Found existing record at row ' + existingRowIndex);
      break;
    }
  }
  
  // ... map data to row ...
  
  // ✅ NEW: Update or append based on whether ID exists
  if (existingRowIndex > 0) {
    // UPDATE existing record
    const range = sheet.getRange(existingRowIndex, 1, 1, row.length);
    range.setValues([row]);
    Logger.log('✅ Row UPDATED at row ' + existingRowIndex);
  } else {
    // INSERT new record
    sheet.appendRow(row);
    Logger.log('✅ Row APPENDED');
  }
}
```

**Key Changes:**
1. ✅ Searches for existing ID before adding
2. ✅ Uses `setValues()` to update existing row
3. ✅ Uses `appendRow()` only for new records
4. ✅ Clear logging to show UPDATE vs APPEND

---

## 🆘 TROUBLESHOOTING

### Issue: Test function fails

**Solution:**
1. Check execution log for errors
2. Verify all code was copied (line 1 to end)
3. Try pasting in plain text editor first
4. Copy from text editor to Apps Script

---

### Issue: "Authorization required"

**Solution:**
1. Click "Review Permissions"
2. Choose your Google account
3. Click "Advanced" → "Go to HME Berrysland (unsafe)"
4. Click "Allow"

---

### Issue: Still creating duplicates

**Check:**
1. Did you deploy a NEW VERSION? (Step 5)
2. Did you refresh the admin panel? (Ctrl+F5)
3. Check Apps Script execution log:
   - Should see "🔄 Found existing record"
   - Should see "✅ Row UPDATED"

---

### Issue: Column E still not updating

**Check:**
1. Open execution log in Apps Script (View → Logs)
2. Toggle availability in admin
3. Look for errors in log
4. Should see: "Row UPDATED at row X in DeliveryPartners"
5. If seeing "Row APPENDED" → Script not updated correctly

**Force refresh:**
```
1. Apps Script: Deploy → Manage deployments
2. Edit → New version → Deploy
3. Admin panel: Hard refresh (Ctrl+Shift+R)
4. Try again
```

---

## ✨ BENEFITS OF UPDATE

**Before Update:**
- ❌ Toggle availability → Creates duplicate row
- ❌ Google Sheet fills with duplicates
- ❌ Fetching partners returns duplicates
- ❌ Assignment dropdown shows duplicates
- ❌ Manual cleanup required

**After Update:**
- ✅ Toggle availability → Updates existing row
- ✅ Google Sheet stays clean (no duplicates)
- ✅ Fetching partners returns unique records
- ✅ Assignment dropdown shows each partner once
- ✅ Fully automated

---

## 📋 FILES IN THIS FIX

1. ✅ `/📋_UPDATED_GOOGLE_APPS_SCRIPT.gs` - Complete updated script
2. ✅ `/🔧_UPDATE_APPS_SCRIPT_FOR_AVAILABILITY.md` - This guide
3. ✅ `/FIX_DELIVERY_PARTNER_AVAILABILITY.md` - Frontend changes (already done)

---

## 🎉 COMPLETION CHECKLIST

Once you've completed all steps:

- [ ] Backed up old script
- [ ] Copied new script to Apps Script editor
- [ ] Saved successfully (no errors)
- [ ] Ran `testUpdateDeliveryPartner()` test - PASSED
- [ ] Deployed new version
- [ ] Verified deployment URL shows "UPDATE SUPPORT ENABLED"
- [ ] Tested in admin panel - toggle works
- [ ] Verified in Google Sheet - Column E updates
- [ ] Verified no duplicates created
- [ ] Assignment dialog shows available partners

---

## 🎯 EXPECTED BEHAVIOR AFTER UPDATE

### When you toggle availability:

**Frontend:**
```
1. Click "Mark Available"
2. ✅ UI updates instantly (green badge)
3. ✅ Toast: "Partner marked as Available"
4. ✅ Console: "✅ Availability updated in Google Sheets"
```

**Google Apps Script:**
```
1. Receives POST request with delivery partner data
2. 🔍 Searches for existing ID in DeliveryPartners sheet
3. ✅ Finds existing row
4. ✅ Updates Column E (isAvailable) to "true"
5. ✅ Logs: "Row UPDATED at row 3 in DeliveryPartners"
```

**Google Sheet:**
```
1. Column E changes from "false" to "true"
2. No duplicate row created
3. Only one row for this partner
```

**Auto-Refresh (10 seconds later):**
```
1. Dashboard fetches delivery partners
2. ✅ Console: "Available Partners: 1"
3. ✅ Partner appears in assignment dropdown
```

---

## 🎉 YOU'RE ALL SET!

After completing this update:
- ✅ Availability toggles work perfectly
- ✅ Google Sheet stays clean (no duplicates)
- ✅ Assignment works flawlessly
- ✅ System is production-ready

**The issue is now 100% FIXED!** 🚚✨

---

**Questions?** Check the execution log in Apps Script for detailed operation logs.
