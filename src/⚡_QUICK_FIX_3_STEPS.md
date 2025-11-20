# ⚡ QUICK FIX: "Failed to Fetch" in 3 STEPS

## 🎯 THE PROBLEM:
```
Error: Failed to fetch
Cannot connect to payment server
```

---

## ✅ THE FIX (3 Steps - 2 Minutes)

### STEP 1: Check "Who has access" Setting

```
1. Open Google Sheet
2. Extensions → Apps Script
3. Click "Deploy" button
4. Click "Manage deployments"
5. Look at "Who has access" column
```

**You will see ONE of these:**

| What You See | What To Do |
|--------------|------------|
| ✅ "Anyone" | Good! Go to STEP 2 |
| ❌ "Only myself" | **THIS IS THE PROBLEM!** Go to FIX below |

---

### FIX for "Only myself":

```
1. Click Edit icon (pencil ✏️) next to deployment
2. Find "Who has access" dropdown
3. Change from "Only myself" to "Anyone"
4. Click "Deploy"
5. You'll see new URL - COPY IT!
6. Go to STEP 2
```

---

### STEP 2: Update Frontend URL

```
1. Open /lib/constants.ts
2. Go to line 9
3. Replace URL with the NEW URL you copied
4. Make sure it looks like:
   export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/.../exec';
5. Save (Ctrl+S)
```

---

### STEP 3: Test It

**Option A: Test in Browser**
```
1. Copy your Apps Script URL
2. Add ?action=test at the end
3. Open in browser
4. Should see: {"success":true,"message":"🎉 Backend is working..."}
```

**Option B: Test in App**
```
1. Clear browser cache (Ctrl+Shift+Delete)
2. Close browser
3. Reopen browser
4. Go to your app
5. Try adding a product or checking out
6. Should work now! ✅
```

---

## 🎯 VISUAL GUIDE

### ❌ WRONG Setting (Causes "Failed to fetch"):
```
┌─────────────────────────────────────────┐
│ Manage deployments                      │
├─────────────────────────────────────────┤
│ Active deployments                      │
│                                         │
│ Version  Type     Execute as  Who has  │
│ @1       Web app  Me          Only     │
│                               myself   │ ← PROBLEM!
│                               ^^^^^^^^  │
└─────────────────────────────────────────┘
```

### ✅ CORRECT Setting (Works):
```
┌─────────────────────────────────────────┐
│ Manage deployments                      │
├─────────────────────────────────────────┤
│ Active deployments                      │
│                                         │
│ Version  Type     Execute as  Who has  │
│ @2       Web app  Me          Anyone   │ ← CORRECT!
│                               ^^^^^^^   │
└─────────────────────────────────────────┘
```

---

## 📋 3-STEP CHECKLIST

Complete this:

```
[ ] Step 1: Checked "Who has access" setting
    [ ] Found it was "Only myself"
    [ ] Changed to "Anyone"
    [ ] Clicked "Deploy"
    [ ] Copied new URL

[ ] Step 2: Updated /lib/constants.ts
    [ ] Opened file
    [ ] Pasted new URL on line 9
    [ ] Saved file

[ ] Step 3: Tested
    [ ] URL in browser shows JSON response
    [ ] App works now
    [ ] No more "Failed to fetch" error
```

---

## 💡 WHY THIS HAPPENS

### "Only myself" means:
```
❌ Only YOU can access the script
❌ Your app cannot access it
❌ Customers cannot use payment
❌ "Failed to fetch" error appears
```

### "Anyone" means:
```
✅ Your app CAN access the script
✅ Customers CAN use payment
✅ Everything works!
```

---

## 🚨 STILL NOT WORKING?

### If "Who has access" was already "Anyone":

Then the problem is different. Try these:

**Option 1: Get Fresh URL**
```
1. Apps Script → Deploy → Manage deployments
2. Archive current deployment
3. Deploy → New deployment
4. Type: Web app
5. Execute as: Me
6. Who has access: Anyone
7. Deploy
8. Copy NEW URL
9. Update /lib/constants.ts
```

**Option 2: Check URL Format**
```
✅ Should end with: /exec
❌ Should NOT end with: /dev

✅ Should start with: https://
❌ Should NOT start with: http://

✅ Should have: script.google.com
❌ Should NOT have: script.googleusercontent.com
```

**Option 3: Test URL Directly**
```
Copy your URL and add ?action=test
Example:
https://script.google.com/macros/s/AKfycby.../exec?action=test

Open in browser.
Should see JSON response.
If not → URL is wrong or deployment inactive.
```

---

## 📖 DETAILED GUIDES

For more help, see:

1. **`/🔧_TEST_YOUR_URL_NOW.md`** - Test your specific URL
2. **`/🚨_FIX_FAILED_TO_FETCH_ERROR.md`** - Complete troubleshooting
3. **`/🚀_DEPLOY_APPS_SCRIPT_NOW.md`** - Full deployment guide

---

## ✅ SUCCESS INDICATORS

You know it's fixed when:

1. ✅ URL test in browser shows JSON with "success": true
2. ✅ Admin can add products
3. ✅ Products appear in Google Sheet
4. ✅ Customer can checkout
5. ✅ Razorpay payment page loads
6. ✅ No "Failed to fetch" errors in console

---

## 🎯 MOST COMMON CAUSE (90% of cases):

```
"Who has access" is set to "Only myself"

Change it to "Anyone" and it will work!
```

---

**Fix this in 2 minutes and your app will work!** 🚀

**The issue is almost certainly the "Who has access" setting!**
