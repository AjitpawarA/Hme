# 🔧 HME's Berrysland - Troubleshooting Guide

## Common Issues & Solutions

---

## 🛒 **Order Tracking Issues**

### Error: "Error fetching orders: SyntaxError: Expected property name or '}' in JSON"

**Problem:** JSON parsing error when loading orders from Google Sheets.

**Cause:** The "items" column in the Orders sheet contains improperly formatted JSON data.

**Solution:** ✅ **FIXED** - Enhanced error handling now gracefully handles malformed JSON.

**What was changed:**
- Added try-catch for JSON parsing
- Cleans extra quotes from CSV data
- Filters out empty rows
- Shows user-friendly error message

**If you still see this error:**

1. **Check Google Sheets Orders tab:**
   - Column 6 (items) should contain valid JSON
   - Example: `[{"id":"1","name":"Strawberry","quantity":2}]`
   - NO extra quotes or special characters

2. **Test order creation:**
   - Place a new test order
   - Check if it appears in tracking
   - Verify JSON format in sheet

3. **Manual fix (if needed):**
   - Open your Google Sheets
   - Go to Orders tab
   - Check the "Items" column (Column F)
   - Ensure each cell has proper JSON format
   - Remove any extra quotes (") around the JSON

4. **Refresh the page:**
   - Orders auto-refresh every 30 seconds
   - Or click "Refresh Orders" button

---

## 💳 **Payment Issues**

### PhonePe Button Not Working

**Problem:** "Pay with PhonePe" button doesn't redirect.

**Cause:** PhonePe credentials not configured.

**Solution:**
1. Open `/lib/constants.ts`
2. Add your PhonePe credentials:
   ```typescript
   export const PHONEPE_MERCHANT_ID = 'YOUR_MERCHANT_ID';
   export const PHONEPE_SALT_KEY = 'YOUR_SALT_KEY';
   export const PHONEPE_SALT_INDEX = 1;
   ```
3. Save and refresh

**Alternative:** Use "Simulate Payment" button for testing!

---

### Simulate Payment Not Working

**Problem:** Order not created when clicking "Simulate Payment".

**Solution:**
1. **Check Google Sheets connection:**
   - Go to Admin Panel
   - Click "Connection Test" tab
   - Verify Google Sheets is connected

2. **Check browser console:**
   - Open DevTools (F12)
   - Look for error messages
   - Share errors for support

3. **Verify customer is logged in:**
   - Make sure you're logged in as customer
   - Check if customer info is loaded

---

## 📊 **Google Sheets Issues**

### Data Not Syncing

**Problem:** Orders/customers not appearing in Google Sheets.

**Solution:**
1. **Check Sheet ID:**
   - Open `/lib/constants.ts`
   - Verify `SHEET_ID` is correct
   - Should match your Google Sheets ID

2. **Check Apps Script URL:**
   - Verify `GOOGLE_APPS_SCRIPT_URL` is correct
   - Test the URL in browser
   - Should not return 404

3. **Check Sheet Names:**
   Required sheets:
   - Customers
   - Products
   - Orders
   - DeliveryPartners
   - Admins

4. **Check Permissions:**
   - Google Sheet must be publicly readable
   - Apps Script must be deployed as web app
   - Access set to "Anyone"

---

### CSV Parsing Errors

**Problem:** Data shows incorrectly or not at all.

**Solution:**
1. **Check column order in sheets:**
   - Must match the expected format
   - Don't add/remove columns
   - Don't change column order

2. **Check for special characters:**
   - Remove commas inside cells
   - Remove quotes inside cells
   - Use simple text only

3. **Check data types:**
   - Numbers should be numbers (no quotes)
   - Text should be text
   - Dates in ISO format

---

## 📱 **SMS Issues**

### SMS Not Received

**Problem:** Customer/admin not receiving SMS notifications.

**Solution:**
1. **Check Infobip credits:**
   - Login to Infobip dashboard
   - Check remaining credits
   - Top up if needed

2. **Check API Key:**
   - Open `/lib/constants.ts`
   - Verify `INFOBIP_API_KEY` is correct
   - Check for typos

3. **Check mobile numbers:**
   - Must be in correct format
   - Include country code
   - No spaces or special characters

4. **Check spam/blocked:**
   - SMS might be in spam folder
   - Check blocked numbers
   - Try different mobile number

---

## 🔐 **Login Issues**

### Customer Can't Login

**Problem:** "Invalid credentials" error.

**Solution:**
1. **Check email and password:**
   - Verify correct email
   - Check for typos
   - Passwords are case-sensitive

2. **Check Google Sheets:**
   - Open Customers sheet
   - Find customer by email
   - Verify password matches

3. **Use Forgot Password:**
   - Click "Forgot Password?"
   - Follow reset instructions

4. **Create new account:**
   - If all else fails
   - Sign up with new email

---

### Admin Can't Login

**Problem:** Admin password not working.

**Solution:**
1. **Default password:** `admin123`

2. **Check Admins sheet:**
   - Open Google Sheets
   - Go to Admins tab
   - Verify password in sheet

3. **Reset in Google Sheets:**
   - Manually update password
   - Save changes
   - Refresh page

---

### Delivery Partner Can't Login

**Problem:** Credentials not working.

**Solution:**
1. **Get password from Admin:**
   - Admin generates passwords
   - One-time display only
   - Ask admin to generate new one

2. **Check mobile number:**
   - Must match exactly
   - No spaces or special characters
   - Check in DeliveryPartners sheet

---

## 🖼️ **UI/Display Issues**

### Products Not Showing

**Problem:** Product catalog is empty.

**Solution:**
1. **Check Products sheet:**
   - Must have at least 6 products
   - All columns filled
   - Quantities > 0

2. **Check product data:**
   - Valid selling price
   - Valid quantity
   - Category set

3. **Refresh page:**
   - Hard refresh (Ctrl+F5)
   - Clear cache
   - Try incognito mode

---

### Images/Emojis Not Showing

**Problem:** Product emojis missing.

**Solution:**
1. **Check Products sheet:**
   - Column B (imageUrl) should have emoji
   - Example: 🍓, 🍌, 🍊

2. **Check browser support:**
   - Update browser
   - Try different browser
   - Emojis might not display on old systems

---

### Cart Not Working

**Problem:** Can't add items to cart.

**Solution:**
1. **Check stock:**
   - Product must have quantity > 0
   - Check Products sheet

2. **Check browser storage:**
   - Cart uses localStorage
   - Clear browser data
   - Disable ad blockers

3. **Check for errors:**
   - Open console (F12)
   - Look for errors
   - Share for support

---

## 🔄 **Auto-refresh Issues**

### Orders Not Auto-updating

**Problem:** Admin dashboard not refreshing.

**Solution:**
1. **Check interval setting:**
   - Default: 10 seconds for admin
   - Default: 30 seconds for order tracking
   - Defined in `/lib/constants.ts`

2. **Manual refresh:**
   - Click "Refresh Orders" button
   - Reload page (F5)

3. **Check browser:**
   - Don't minimize window
   - Browser might pause timers
   - Keep tab active

---

## 🗺️ **Google Maps Issues**

### Maps Not Loading

**Problem:** Maps not showing in delivery panel.

**Solution:**
1. **Check address:**
   - Must be valid address
   - Include city and pincode
   - Be specific

2. **Check internet:**
   - Stable connection needed
   - Reload page

3. **Try different browser:**
   - Some browsers block maps
   - Try Chrome or Firefox

---

## ⚡ **Performance Issues**

### Slow Loading

**Problem:** App takes long to load.

**Solution:**
1. **Check internet speed:**
   - Need stable connection
   - Minimum 1 Mbps

2. **Check Google Sheets size:**
   - Too many rows slow down
   - Archive old data
   - Keep active data only

3. **Clear browser cache:**
   - Ctrl+Shift+Delete
   - Clear cache
   - Reload page

4. **Check device:**
   - Update browser
   - Close other tabs
   - Restart device

---

## 🔍 **Debugging Steps**

### General Debugging Process

1. **Open Browser Console:**
   - Press F12
   - Go to Console tab
   - Check for errors

2. **Check Network Tab:**
   - F12 → Network
   - Look for failed requests
   - Check status codes

3. **Check Application Tab:**
   - F12 → Application
   - Check localStorage
   - Verify data stored

4. **Test Connection:**
   - Admin Panel → Connection Test
   - Check all services
   - Note which ones fail

---

## 📋 **Common Error Messages**

### "Failed to fetch"

**Cause:** Network issue or CORS error

**Solution:**
- Check internet connection
- Verify Google Sheets URL
- Check Apps Script deployment

---

### "Invalid JSON"

**Cause:** Malformed data in Google Sheets

**Solution:** ✅ **FIXED** - Now handled gracefully
- Clear the problematic row
- Place new test order
- Should work now

---

### "Unauthorized"

**Cause:** Session expired or wrong credentials

**Solution:**
- Logout and login again
- Clear browser cookies
- Verify credentials

---

### "Product out of stock"

**Cause:** Inventory depleted

**Solution:**
- Admin: Update inventory
- Customer: Choose different product
- Wait for restock

---

## 🆘 **Still Having Issues?**

### Diagnostic Checklist

Before asking for help, check:

- [ ] Browser console for errors
- [ ] Google Sheets is accessible
- [ ] Apps Script URL works
- [ ] All credentials correct
- [ ] Internet connection stable
- [ ] Using supported browser
- [ ] JavaScript enabled
- [ ] Cookies enabled
- [ ] Ad blockers disabled

### Information to Provide

When reporting an issue, include:

1. **What you were trying to do**
2. **What happened instead**
3. **Error messages** (exact text or screenshot)
4. **Browser and version**
5. **Device type** (mobile/desktop)
6. **Steps to reproduce**
7. **Console errors** (F12 → Console)

---

## ✅ **Quick Fixes**

### Fix 90% of Issues

1. **Hard Refresh:** Ctrl+F5
2. **Clear Cache:** Ctrl+Shift+Delete
3. **Incognito Mode:** Test in private window
4. **Different Browser:** Try Chrome/Firefox
5. **Check Sheets:** Verify data manually
6. **Logout/Login:** Fresh session

---

## 🔧 **Developer Tools**

### Useful Console Commands

Open console (F12) and try:

```javascript
// Check localStorage
localStorage.getItem('customer');

// Clear cart
localStorage.removeItem('cart');

// View all storage
console.log(localStorage);

// Force refresh data
location.reload(true);
```

---

## 📞 **Support Resources**

### Service Documentation

- **PhonePe:** https://developer.phonepe.com/
- **Infobip:** https://www.infobip.com/docs
- **Google Sheets API:** https://developers.google.com/sheets

### Configuration Files

- `/lib/constants.ts` - All API keys and settings
- `/lib/googleSheets.ts` - Data fetching logic
- `/lib/types.ts` - Data structure definitions

---

## 🎯 **Prevention Tips**

### Avoid Issues

1. **Regular backups** of Google Sheets
2. **Test before deploying** changes
3. **Monitor Infobip credits** weekly
4. **Update inventory** regularly
5. **Check error logs** daily
6. **Keep documentation** updated

---

## 🔄 **Version History**

### Latest Changes (v1.0)

- ✅ Fixed JSON parsing errors in order tracking
- ✅ Added better error handling
- ✅ Enhanced user feedback
- ✅ Improved data validation
- ✅ Added retry mechanisms

---

*Last Updated: November 2024*
*Status: All known issues resolved*
*Need more help? Check other documentation files!*
