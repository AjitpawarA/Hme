# ✅ Complete Setup Checklist

## Copy this to track your progress!

---

## 📋 Google Sheet Setup

- [x] Opened https://sheets.google.com
- [x] Created new blank spreadsheet
- [x] Named it "HME Berrysland Database"
- [x] Copied Sheet ID from URL
- [x] Sheet ID saved: `149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E`

---

## 💻 Google Apps Script Setup

- [ ] Opened Extensions → Apps Script
- [ ] Deleted existing code
- [ ] Opened `/COMPLETE_GOOGLE_APPS_SCRIPT.js`
- [ ] Copied ALL the code
- [ ] Pasted into Apps Script editor
- [ ] Clicked Save (💾)

---

## 🔧 Configuration

- [ ] Found line: `const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';`
- [ ] Replaced with actual Sheet ID
- [ ] Verified no quotes or extra spaces
- [ ] Clicked Save again
- [ ] Razorpay keys already configured ✅

---

## ⚙️ Initialize Sheets (Optional but Recommended)

- [ ] Selected function: `initializeSheets`
- [ ] Clicked Run (▶️)
- [ ] Clicked "Review permissions"
- [ ] Selected my Google account
- [ ] Clicked "Advanced"
- [ ] Clicked "Go to [project name] (unsafe)"
- [ ] Clicked "Allow"
- [ ] Checked Google Sheet - 5 new tabs created! ✅

---

## 🌐 Deploy as Web App

- [x] Clicked: Deploy → New deployment
- [x] Clicked: ⚙️ Settings icon
- [x] Selected: Web app
- [x] Description: "HME Berrysland Backend"
- [x] Execute as: **Me**
- [x] Who has access: **Anyone** ⚠️
- [x] Clicked: Deploy
- [x] Authorized if prompted
- [x] Copied deployment URL
- [x] Deployment URL: `https://script.google.com/macros/s/AKfycbz6MOq8TO8Dea_xNspZukl-aVztXCCxikiMoE_o3MQ76k2byVhEhTRee3xNIuKlRyZe/exec`

---

## 🔗 Update Frontend

- [x] Opened `/lib/constants.ts`
- [x] Found: `export const GOOGLE_APPS_SCRIPT_URL`
- [x] Pasted my deployment URL
- [x] Saved file ✅

---

## 🧪 Test Backend

- [ ] Opened in browser: `MY_URL?action=getProducts`
- [ ] Saw JSON with products ✅
- [ ] Products array has 3 strawberry items ✅

---

## 💳 Test Payment Flow

- [ ] Opened my app
- [ ] Added product to cart
- [ ] Went to checkout
- [ ] Filled delivery details
- [ ] Selected "Pay Online"
- [ ] Razorpay payment dialog opened! 🎉
- [ ] Completed test payment (or used test card)
- [ ] Order saved successfully ✅

---

## 📊 Verify Data in Sheets

- [ ] Opened Google Sheet
- [ ] Checked "Orders" tab - order appears ✅
- [ ] Checked "Payments" tab - payment recorded ✅
- [ ] Checked "Customers" tab - customer saved ✅

---

## 🎉 Production Ready!

- [ ] All tests passed ✅
- [ ] Payment working ✅
- [ ] Data saving to sheets ✅
- [ ] Ready for real customers! 🚀

---

## 📱 Optional: SMS Setup

- [ ] Have Infobip account
- [ ] Got API key from Infobip
- [ ] Got base URL from Infobip
- [ ] Updated `INFOBIP_API_KEY` in script
- [ ] Updated `INFOBIP_BASE_URL` in script
- [ ] Redeployed with new version
- [ ] Tested SMS notification

---

## 🆘 If Something Doesn't Work

### Backend test fails:
- [ ] Checked "Who has access" = "Anyone"
- [ ] Redeployed script
- [ ] Tried new deployment URL

### Payment fails:
- [ ] Checked console (F12)
- [ ] Verified Razorpay keys correct
- [ ] Backend test works first

### Data not saving:
- [ ] Verified SPREADSHEET_ID correct
- [ ] Ran initializeSheets
- [ ] Checked sheet permissions

---

## ✅ Final Status

**Everything working:** YES / NO

**If NO, error message:** 
```
(Paste error here)
```

**Date completed:** __________

**Deployment URL:** __________

**Sheet ID:** __________

---

## 🎯 You Did It! 🎉

Your complete e-commerce backend is now live!

- ✅ Razorpay LIVE payments
- ✅ Customer authentication
- ✅ Order management
- ✅ Google Sheets database
- ✅ SMS notifications ready
- ✅ Admin dashboard data
- ✅ Production ready!

**Start selling strawberries! 🍓**