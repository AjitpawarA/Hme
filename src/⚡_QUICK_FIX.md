# ⚡ QUICK FIX - Update Spreadsheet ID

## 🔴 The Problem
Your Google Apps Script still has the **old** spreadsheet ID!

---

## ✅ THE FIX (2 minutes)

### Step 1: Open Google Apps Script
1. Go to your Google Sheet: https://docs.google.com/spreadsheets/d/149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E/edit
2. Click: **Extensions** → **Apps Script**

---

### Step 2: Find This Line (around line 23)
Look for:
```javascript
const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
```

OR it might still say:
```javascript
const SPREADSHEET_ID = 'some_old_id';
```

---

### Step 3: Replace With Your New Sheet ID
Change it to:
```javascript
const SPREADSHEET_ID = '149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E';
```

⚠️ **IMPORTANT:** 
- Keep the quotes `' '`
- No spaces
- Just the ID, not the full URL

---

### Step 4: Save
1. Click **Save** button (💾)
2. Wait for "Saved" confirmation

---

### Step 5: Redeploy (IMPORTANT!)
1. Click **Deploy** → **Manage deployments**
2. Click the **✏️ Edit** icon (pencil)
3. Change **Version** to: **New version**
4. Click **Deploy**
5. **Copy the new URL** (might be different!)

---

### Step 6: Test Again
Go back to the test HTML and click "Test Get Products" again!

---

## 🎯 If You Get Stuck

**Send me a screenshot** of your Google Apps Script showing:
- Line 23 area (the SPREADSHEET_ID line)

Or tell me:
- "I updated the ID but still getting error"
- "I can't find the SPREADSHEET_ID line"

---

## ⚡ Alternative: Copy-Paste New Script

If you want to start fresh:

1. **Open:** `/COMPLETE_GOOGLE_APPS_SCRIPT.js` (in this project)
2. **Find line 23:**
   ```javascript
   const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
   ```
3. **Replace with:**
   ```javascript
   const SPREADSHEET_ID = '149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E';
   ```
4. **Copy ALL the code**
5. **Go to Google Apps Script**
6. **Delete everything**
7. **Paste the new code**
8. **Save**
9. **Deploy → New deployment**

---

Let me know when you've updated it! 🚀
