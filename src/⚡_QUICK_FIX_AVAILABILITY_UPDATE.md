# ⚡ QUICK FIX: Availability Not Updating in Google Sheet

## 🎯 THE ISSUE

**Problem:** Column E (isAvailable) not updating when you toggle availability

**Cause:** Google Apps Script always appends new rows instead of updating existing ones

---

## ✅ THE FIX (5 Minutes)

### Step 1: Open Apps Script
```
https://script.google.com/home/projects/1UPE6p1GNTvIwbzKn7_0O0kh8mjPGD2hZNHpd2EtLy9k1vKvAjZ3vJkqL/edit
```

### Step 2: Replace Code

1. **Backup current code** (Ctrl+A → Ctrl+C → Paste in text file)
2. **Open:** `/📋_UPDATED_GOOGLE_APPS_SCRIPT.gs`
3. **Select all** (Ctrl+A)
4. **Copy** (Ctrl+C)
5. **In Apps Script:** Delete all (Ctrl+A → Delete)
6. **Paste** (Ctrl+V)
7. **Save** (Ctrl+S)

### Step 3: Test It

1. Select: `testUpdateDeliveryPartner` (from dropdown)
2. Click: **Run** ▶️
3. Check logs - should see:
   ```
   ✅ UPDATE SUCCESSFUL!
      - Only 1 row exists (no duplicate)
      - isAvailable changed from true to false
   ```

### Step 4: Deploy New Version

1. **Deploy** → **Manage deployments**
2. **Edit** (⚙️ icon)
3. **Version** → **New version**
4. **Deploy**
5. **Done**

### Step 5: Test in Admin Panel

1. Login to admin
2. Go to "Delivery Partners"
3. Toggle availability
4. Wait 5 seconds
5. Refresh Google Sheet (F5)
6. ✅ Column E should update!

---

## 🔍 Quick Verification

**Test 1:** Toggle to Available
- [ ] Column E = "true"
- [ ] No duplicate row

**Test 2:** Toggle to Unavailable  
- [ ] Column E = "false"
- [ ] Still no duplicate

**Test 3:** Assignment Works
- [ ] Available partner shows in dropdown
- [ ] Can assign successfully

---

## 🆘 Still Not Working?

### Check Apps Script Logs:
1. Apps Script → View → Logs
2. Toggle availability in admin
3. Should see: `🔄 Found existing record at row X`
4. Should see: `✅ Row UPDATED at row X`

**If seeing "Row APPENDED":**
- Script not updated correctly
- Redeploy with NEW version

**If no logs at all:**
- Check browser console for errors
- Verify APPS_SCRIPT_URL in `/lib/constants.ts`

---

## 📋 What Changed?

**Before:**
```javascript
sheet.appendRow(row); // ❌ Always creates new row
```

**After:**
```javascript
if (existingRowIndex > 0) {
  range.setValues([row]); // ✅ Updates existing row
} else {
  sheet.appendRow(row);   // ✅ Only for new records
}
```

---

## ✨ Result

- ✅ Toggle availability → Column E updates
- ✅ No duplicate rows
- ✅ Assignment works perfectly
- ✅ Production-ready!

---

**Full Guide:** `/🔧_UPDATE_APPS_SCRIPT_FOR_AVAILABILITY.md`
