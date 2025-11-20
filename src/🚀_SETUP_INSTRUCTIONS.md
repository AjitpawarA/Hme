# 🚀 Complete Setup Instructions

## ✅ Step-by-Step Guide (10 Minutes)

---

## 📋 Step 1: Create Google Sheet

1. **Go to:** https://sheets.google.com
2. **Click:** ➕ Blank spreadsheet
3. **Name it:** "HME Berrysland Database"
4. **✅ DONE! Your Sheet ID:** `149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E`
5. **✅ Sheet URL:** https://docs.google.com/spreadsheets/d/149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E/edit

---

## 💻 Step 2: Setup Google Apps Script

1. **In your Google Sheet**, click: **Extensions** → **Apps Script**
2. **Delete** all existing code
3. **Open file:** `/COMPLETE_GOOGLE_APPS_SCRIPT.js`
4. **Copy ALL the code**
5. **Paste** into Google Apps Script
6. **Click Save** (💾 icon)

---

## 🔧 Step 3: Configure Script

**Find these lines at the top of the script:**

```javascript
const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
```

**Replace with your actual Sheet ID** from Step 1!

**Example:**
```javascript
const SPREADSHEET_ID = '1abc123def456ghi789jkl';
```

---

## ⚙️ Step 4: Initialize Sheets (Optional)

1. **In Apps Script**, find the function dropdown (says "Select function")
2. **Select:** `initializeSheets`
3. **Click:** ▶️ Run
4. **Authorize** when prompted
5. This creates all necessary sheets with sample data

---

## 🌐 Step 5: Deploy as Web App

1. **Click:** **Deploy** → **New deployment**
2. **Click:** ⚙️ Settings icon → Select **Web app**
3. **Configure:**
   - Description: `HME Berrysland Backend`
   - Execute as: **Me**
   - Who has access: **Anyone** ⚠️ **CRITICAL!**
4. **Click:** **Deploy**
5. **Authorize** the script (click through all permissions)
6. **Copy the deployment URL** (looks like):
   ```
   https://script.google.com/macros/s/ABC...XYZ/exec
   ```

---

## 🔗 Step 6: Update Frontend

**Open:** `/lib/constants.ts`

**Find this line:**
```typescript
export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/...';
```

**Replace** with your new deployment URL from Step 5!

---

## 🧪 Step 7: Test Backend

**Open in browser:**
```
YOUR_DEPLOYMENT_URL?action=getProducts
```

**You should see:**
```json
{"success":true,"products":[...]}
```

✅ **If YES:** Backend is working!  
❌ **If NO:** Check deployment settings

---

## 🎯 Step 8: Test Payment

1. **Go to your app**
2. **Add products to cart**
3. **Click "Place Order"**
4. **Choose "Pay Online"**
5. **Razorpay should open!** 🎉

---

## 📱 Step 9: Setup SMS (Optional)

If you want SMS notifications:

1. **Get Infobip credentials** from your Infobip account
2. **In Google Apps Script**, update these lines:
   ```javascript
   const INFOBIP_API_KEY = 'your_actual_api_key';
   const INFOBIP_BASE_URL = 'your_actual_base_url';
   ```
3. **Click Save**
4. **Redeploy** (Deploy → Manage deployments → Edit → Version: New → Deploy)

---

## ✅ Checklist

- [ ] Created Google Sheet
- [ ] Copied Sheet ID
- [ ] Pasted script into Apps Script
- [ ] Updated SPREADSHEET_ID in script
- [ ] Saved script
- [ ] Deployed as Web App
- [ ] Set "Who has access" to "Anyone"
- [ ] Authorized script
- [ ] Copied deployment URL
- [ ] Updated frontend constants.ts
- [ ] Tested backend URL
- [ ] Tested payment in app

---

## 🆘 Troubleshooting

### "Failed to fetch" error
- ✅ Check "Who has access" is **"Anyone"**
- ✅ Redeploy with new version
- ✅ Make sure you authorized all permissions

### "Invalid SPREADSHEET_ID"
- ✅ Check you copied the correct ID
- ✅ No quotes or extra characters
- ✅ Just the ID, not the full URL

### Razorpay not opening
- ✅ Check console for errors (F12)
- ✅ Test backend URL directly
- ✅ Verify Razorpay credentials in script

---

## 🎉 You're Done!

Your backend is now:
✅ Handling customer authentication  
✅ Processing Razorpay payments  
✅ Storing orders in Google Sheets  
✅ Managing products  
✅ Ready for SMS notifications  

**Test your payment now!** 🚀