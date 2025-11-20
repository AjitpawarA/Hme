# 🐛 Debug Payment Issue

## Step 1: Open Browser Console

1. Press **F12** (or right-click → Inspect)
2. Click **Console** tab
3. Try payment again
4. Copy ALL the console messages

---

## Step 2: Test Backend Directly

Open this URL in your browser:
```
https://script.google.com/macros/s/AKfycbxIMc2fGzRhtERPfiv7EOpRCd4SjnhjFZVeH7QG3zlFFMJvkJw1S7ZJEHVVNGQ5CQ4xFg/exec?action=getProducts
```

**What do you see?**

### ✅ Good Response:
```json
{"success":true,"products":[...]}
```

### ❌ Bad Response:
- Blank page
- Error message
- "Script not found"
- Authorization required

---

## Step 3: Check Google Apps Script Logs

1. Go to: https://script.google.com
2. Open your project
3. Click **"Executions"** (left sidebar)
4. Check for recent errors

---

## Common Errors & Fixes

### Error: "Failed to create payment order"
**Fix:** Backend issue
- Check backend test URL above
- Verify script is deployed
- Check script permissions

### Error: "CORS error" or "Network error"
**Fix:** Deployment issue
- Redeploy script as Web App
- Set "Who has access" to "Anyone"
- Copy new URL

### Error: "Razorpay order creation failed"
**Fix:** Credentials issue
- Open Google Apps Script
- Check `RAZORPAY_KEY_SECRET` value
- Should be: `K4FkcvVPqbGju1yJbUO7HpBF`

---

## What to Tell Me

Copy and send:

1. **Console output** (everything in console)
2. **Backend test result** (what you see at the URL)
3. **Any error message** (exact text)

Then I can fix it immediately! 🔧
