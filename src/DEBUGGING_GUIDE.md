# 🔧 DEBUGGING GUIDE - Order System Not Working

## ✅ FIXES APPLIED

### 1. **CORS Proxy Integration** ✅
- Added `corsproxy.io` proxy to ALL API calls
- Updated `submitToSheet()` to use proxy
- Updated `fetchOrders()` to use proxy  
- Updated `deleteFromSheet()` to use proxy
- Updated `updateProductQuantity()` to use proxy
- Updated XMLHttpRequest fallback to use proxy
- Updated OrderTestPage to use proxy

### 2. **Mobile Number Updated** ✅
- Changed admin mobile from `6281392045` to `8885734723` in `/lib/constants.ts`
- Updated all occurrences in policy pages

### 3. **Google Apps Script URL** ✅
- Confirmed correct URL in `/lib/constants.ts`

---

## 🚨 MOST COMMON ISSUES & SOLUTIONS

### Issue 1: Apps Script Not Deployed Correctly
**Symptoms:** 404 errors, "Script not found"

**Solution:**
1. Open your Apps Script: https://script.google.com
2. Click **Deploy** → **Manage Deployments**
3. Create **New Deployment**
4. Type: **Web app**
5. Execute as: **Me (your email)**
6. Who has access: **Anyone** ✅ CRITICAL!
7. Click **Deploy**
8. Copy the **Web app URL** and update in `/lib/constants.ts`

---

### Issue 2: Apps Script Permissions Not Granted
**Symptoms:** 403 errors, "Authorization required"

**Solution:**
1. Run the `doPost` function manually in Apps Script editor
2. Click "Review Permissions"
3. Select your Google account
4. Click "Advanced" → "Go to [Project Name] (unsafe)"
5. Click "Allow"

---

### Issue 3: Apps Script Code Issues
**Verify your Apps Script has this EXACT code:**

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var action = data.action;
    var sheetName = data.sheetName;
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Sheet not found: ' + sheetName
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Handle different actions
    if (action === 'add') {
      var rowData = data.data;
      var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      var row = [];
      
      for (var i = 0; i < headers.length; i++) {
        var header = headers[i];
        var value = rowData[header] || rowData[convertToCamelCase(header)] || '';
        
        // Convert arrays/objects to JSON string
        if (typeof value === 'object') {
          value = JSON.stringify(value);
        }
        
        row.push(value);
      }
      
      sheet.appendRow(row);
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: 'Data added successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Handle 'getAll' action
    if (action === 'getAll') {
      var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      var data = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
      
      var result = data.map(function(row) {
        var obj = {};
        for (var i = 0; i < headers.length; i++) {
          obj[headers[i]] = row[i];
        }
        return obj;
      });
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        data: result
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: 'Unknown action: ' + action
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function convertToCamelCase(str) {
  return str.replace(/(?:^\w|[A-Z]|\b\w)/g, function(word, index) {
    return index === 0 ? word.toLowerCase() : word.toUpperCase();
  }).replace(/\s+/g, '');
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'Apps Script is running',
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}
```

---

### Issue 4: Google Sheet Structure Incorrect
**Your "Orders" sheet MUST have these EXACT column headers (Row 1):**

```
Order ID | Customer ID | Customer Name | Customer Mobile | Delivery Address | Items  | Total | Payment ID | Payment Status | Order Status | Delivery Partner ID | Delivery Partner Name | Delivery Partner Mobile | Created At | Updated At
```

**Note the SPACE after "Items" - this is important!**

---

### Issue 5: CORS Proxy Not Working
**If corsproxy.io is down, try these alternatives:**

1. **allorigins.win**
```typescript
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';
```

2. **cors-anywhere (Heroku)**
```typescript
const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/';
```

Update in `/lib/googleSheets.ts` line 6.

---

## 🧪 TESTING STEPS

### 1. Test the CORS Proxy Directly
Open browser console and run:
```javascript
fetch('https://corsproxy.io/?' + encodeURIComponent('https://script.google.com/macros/s/AKfycbwV-uitEf0HPIPO02tF9_wvRtNdB8T_npXgHlX-SAbdbYW9hYwhB03P-NeiJTNulTzb/exec'), {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    action: 'add',
    sheetName: 'Orders',
    data: {
      orderId: 'TEST-123',
      customerId: 'C1',
      customerName: 'Test',
      customerMobile: '9999999999',
      deliveryAddress: 'Test Address',
      items: JSON.stringify([{ id: '1', name: 'Apple', quantity: 1, sellingPrice: 100 }]),
      total: 100,
      paymentId: 'COD-123',
      paymentStatus: 'Cash on Delivery',
      orderStatus: 'Confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  })
})
.then(r => r.json())
.then(d => console.log('✅ Success:', d))
.catch(e => console.error('❌ Error:', e));
```

**Expected Output:** `{success: true, message: "Data added successfully"}`

---

### 2. Test Apps Script Directly (Bypass CORS)
Run this in Apps Script editor:
1. Go to Apps Script
2. Create new function:
```javascript
function testPost() {
  var testData = {
    action: 'add',
    sheetName: 'Orders',
    data: {
      orderId: 'TEST-' + Date.now(),
      customerId: 'TEST',
      customerName: 'Test Customer',
      customerMobile: '9999999999',
      deliveryAddress: 'Test Address',
      items: JSON.stringify([{id: '1', name: 'Apple', quantity: 1, sellingPrice: 100}]),
      total: 100,
      paymentId: 'COD-' + Date.now(),
      paymentStatus: 'Cash on Delivery',
      orderStatus: 'Confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  };
  
  var e = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  var result = doPost(e);
  Logger.log(result.getContent());
}
```
3. Run `testPost`
4. Check Execution Log - should show `{"success":true,"message":"Data added successfully"}`
5. Check Orders sheet - should have new row

---

### 3. Use the Built-in Test Tool
1. Click the 🔧 icon (top right of app)
2. Click "Test Order Submission"
3. Watch console (F12) for detailed logs
4. Check Google Sheet for TEST order

---

## 📊 CHECK YOUR GOOGLE SHEET

### 1. Verify Sheet is Published
1. Open Google Sheet
2. File → Share → Publish to web
3. Select "Entire Document" or "Orders" sheet
4. Format: Web page or CSV
5. Click "Publish"

### 2. Verify Sheet ID
Your Sheet ID from URL:
`https://docs.google.com/spreadsheets/d/`**1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg**`/edit`

Should match in `/lib/constants.ts`

---

## 🔍 WHAT TO CHECK IN CONSOLE

When you place an order, look for these logs:

✅ **Success indicators:**
```
=== Submitting to Google Sheets ===
Sheet Name: Orders
Data: {orderId: "ORD-...", ...}
Response status: 200
Response OK: true
✅ Data successfully saved to Google Sheets!
```

❌ **Failure indicators:**
```
❌ Response not OK: 404 Not Found  → Apps Script URL wrong
❌ Response not OK: 403 Forbidden  → Permissions not granted
❌ Fetch error: Failed to fetch    → CORS issue or network problem
❌ Invalid content type: text/html → Apps Script returning error page
```

---

## 🆘 STILL NOT WORKING?

### Check These:

1. **Apps Script Execution History**
   - Go to Apps Script → Executions tab
   - Look for errors in recent executions

2. **Browser Console Errors**
   - Press F12
   - Check Console tab for errors
   - Check Network tab for failed requests

3. **Sheet Permissions**
   - Make sure you own the Google Sheet
   - Make sure Apps Script has access to the sheet

4. **Test with Different Browser**
   - Try Chrome, Firefox, or Edge
   - Disable browser extensions

5. **Check CORS Proxy Status**
   - Visit https://corsproxy.io/
   - If down, switch to alternative proxy

---

## 📞 NEED HELP?

If you've tried everything above and it's still not working:

1. Take a screenshot of:
   - Browser console errors
   - Apps Script Executions tab
   - Network tab (showing failed request)

2. Share:
   - What error message you see
   - What step failed in the test tool
   - Apps Script execution logs

---

## ✨ QUICK FIX CHECKLIST

- [ ] Apps Script deployed as Web App with "Anyone" access
- [ ] Apps Script permissions granted (run manually first)
- [ ] Google Sheet has "Orders" sheet with correct headers
- [ ] Sheet ID matches in constants.ts
- [ ] CORS proxy URL is correct
- [ ] Browser console shows no CORS errors
- [ ] Test tool shows "✅ SUCCESS"
- [ ] Test order appears in Google Sheet

**If ALL checkboxes are ✅, orders should be saving!**
