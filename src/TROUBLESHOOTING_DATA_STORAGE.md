# 🔧 Troubleshooting Data Storage - HME's Berrysland

## ❌ Issue: Data Not Storing in Google Sheets

Your configuration shows:
- **Sheet ID**: `1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0`
- **Apps Script URL**: `https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec`

## 🔍 Step-by-Step Diagnosis

### Step 1: Verify Your Google Sheet Structure

**Open your Google Sheet:**
```
https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/edit
```

**Check if you have ALL 6 sheets (tabs):**
- [ ] Customers
- [ ] Products
- [ ] Orders
- [ ] DeliveryPartners
- [ ] Admins ⭐ (NEW - Required!)

**IMPORTANT:** Sheet names must be EXACT (case-sensitive):
- ✅ "Admins" (correct)
- ❌ "Admin" (wrong)
- ❌ "admins" (wrong)
- ❌ "ADMINS" (wrong)

---

### Step 2: Verify Admins Sheet Headers

In the **Admins** sheet, Row 1 should have:

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| ID | Name | Username | Password | Mobile | Email | Created At |

**Copy-paste these headers:**
```
ID	Name	Username	Password	Mobile	Email	Created At
```

---

### Step 3: Add Test Admin Data

In the **Admins** sheet, Row 2 should have:

```
ADMIN-001	Super Admin	admin	admin123	6281392045	admin@berrysland.com	2024-01-01T00:00:00.000Z
```

**Or manually enter:**
- A2: `ADMIN-001`
- B2: `Super Admin`
- C2: `admin`
- D2: `admin123`
- E2: `6281392045`
- F2: `admin@berrysland.com`
- G2: `2024-01-01T00:00:00.000Z`

---

### Step 4: Verify All Sheet Headers

#### Customers Sheet (Row 1):
```
ID	Name	Mobile	Email	Password	Door No	Building Name	Area/Street	City	Pincode	Landmark	Latitude	Longitude	Created At
```

#### Products Sheet (Row 1):
```
ID	Name	Description	Purchase Price	Selling Price	Image URL	Category	In Stock
```

#### Orders Sheet (Row 1):
```
Order ID	Customer ID	Customer Name	Customer Mobile	Delivery Address	Items (JSON)	Total	Payment ID	Payment Status	Order Status	Delivery Partner ID	Delivery Partner Name	Created At	Updated At
```

#### DeliveryPartners Sheet (Row 1):
```
ID	Name	Mobile	Is Available
```

#### Admins Sheet (Row 1):
```
ID	Name	Username	Password	Mobile	Email	Created At
```

---

### Step 5: Make Sheet Public

1. Click **Share** button (top right)
2. Under "General access" click **Change**
3. Select **"Anyone with the link"**
4. Set permission to **"Viewer"**
5. Click **Done**

⚠️ **Important**: The sheet must be publicly viewable for the app to read data!

---

### Step 6: Update/Redeploy Apps Script

1. Open your Google Sheet
2. Go to **Extensions** → **Apps Script**
3. **Delete ALL existing code**
4. **Paste this COMPLETE script:**

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    const sheetName = data.sheetName;
    const rowData = data.data;
    
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Sheet not found: ' + sheetName
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    if (action === 'add') {
      let rowToAdd = [];
      
      if (sheetName === 'Customers') {
        rowToAdd = [
          rowData.id,
          rowData.name,
          rowData.mobile,
          rowData.email,
          rowData.password,
          rowData.doorNo,
          rowData.buildingName,
          rowData.areaStreet,
          rowData.city,
          rowData.pincode,
          rowData.landmark,
          rowData.latitude || '',
          rowData.longitude || '',
          rowData.createdAt
        ];
      } else if (sheetName === 'Products') {
        rowToAdd = [
          rowData.id,
          rowData.name,
          rowData.description,
          rowData.purchasePrice,
          rowData.sellingPrice,
          rowData.imageUrl,
          rowData.category,
          rowData.inStock
        ];
      } else if (sheetName === 'Orders') {
        rowToAdd = [
          rowData.orderId,
          rowData.customerId,
          rowData.customerName,
          rowData.customerMobile,
          rowData.deliveryAddress,
          JSON.stringify(rowData.items),
          rowData.total,
          rowData.paymentId,
          rowData.paymentStatus,
          rowData.orderStatus,
          rowData.deliveryPartnerId || '',
          rowData.deliveryPartnerName || '',
          rowData.createdAt,
          rowData.updatedAt
        ];
      } else if (sheetName === 'DeliveryPartners') {
        rowToAdd = [
          rowData.id,
          rowData.name,
          rowData.mobile,
          rowData.isAvailable
        ];
      } else if (sheetName === 'Admins') {
        rowToAdd = [
          rowData.id,
          rowData.name,
          rowData.username,
          rowData.password,
          rowData.mobile || '',
          rowData.email || '',
          rowData.createdAt
        ];
      }
      
      sheet.appendRow(rowToAdd);
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Data added successfully to ' + sheetName
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    message: 'HME Berrysland API is running'
  })).setMimeType(ContentService.MimeType.JSON);
}
```

5. Click **Save** (disk icon)
6. Click **Deploy** → **Manage deployments**
7. Click **Edit** (pencil icon) on your existing deployment
8. Under "Version" select **"New version"**
9. Click **Deploy**
10. **Copy the new Web App URL** (it might change!)

---

### Step 7: Test Apps Script

**Test the deployment:**
1. Copy your Apps Script URL from Step 6
2. Paste it in a new browser tab
3. You should see:
   ```json
   {"status":"success","message":"HME Berrysland API is running"}
   ```

If you see this, your script is working! ✅

---

### Step 8: Update Constants (If URL Changed)

If your Apps Script URL changed in Step 6, update `/lib/constants.ts`:

```typescript
export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_NEW_URL_HERE';
```

---

## 🧪 Test Data Storage

### Test 1: Test Admin Login (Reads Data)

1. Open your app
2. Go to Admin Portal
3. Try logging in with: `admin` / `admin123`

**Expected Result:**
- Should see "Loading admins from Google Sheets..."
- Should successfully login

**If it fails:**
- Check browser console (F12) for errors
- Verify Admins sheet has data
- Check sheet is public

---

### Test 2: Test Adding Admin (Writes Data)

1. Login as admin
2. Go to "Admins" tab in dashboard
3. Click "Add Admin"
4. Fill in:
   - Name: Test Admin
   - Username: testadmin
   - Password: test1234
   - Mobile: 9999999999
   - Email: test@test.com
5. Click "Add Admin"

**Check Google Sheets:**
- Open your Google Sheet
- Go to Admins tab
- You should see a new row with the data

**If data doesn't appear:**
- Check browser console for errors
- Verify Apps Script URL is correct
- Check Apps Script execution logs

---

### Test 3: Test Adding Delivery Partner

1. In Admin Dashboard
2. Go to "Delivery" tab
3. Click "Add Partner"
4. Fill in:
   - Name: Test Driver
   - Mobile: 8888888888
5. Submit

**Check Google Sheets:**
- Go to DeliveryPartners sheet
- New row should appear

---

## 🚨 Common Issues & Fixes

### Issue 1: "Loading admins from Google Sheets..." (Stuck)

**Causes:**
- Sheet is not public
- Wrong Sheet ID
- Network error

**Fix:**
1. Make sheet public (Step 5)
2. Verify Sheet ID in constants.ts
3. Test sheet URL directly:
   ```
   https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/gviz/tq?tqx=out:csv&sheet=Admins
   ```

---

### Issue 2: "No admins found in Google Sheets"

**Causes:**
- Admins sheet doesn't exist
- Sheet name is wrong (case matters!)
- No data in sheet

**Fix:**
1. Create "Admins" sheet (exact spelling)
2. Add headers in Row 1
3. Add at least one admin in Row 2
4. Refresh app

---

### Issue 3: Data not saving (no error shown)

**Causes:**
- Apps Script not deployed
- Wrong Apps Script URL
- Apps Script has errors

**Fix:**
1. Open Apps Script
2. Check for red error indicators
3. Click "Run" → "doGet" to test
4. Check "Execution log" for errors
5. Redeploy as Web App
6. Update URL in constants.ts

---

### Issue 4: "Sheet not found" error

**Causes:**
- Sheet name typo
- Sheet doesn't exist

**Fix:**
1. Check sheet names are EXACTLY:
   - Customers
   - Products
   - Orders
   - DeliveryPartners
   - Admins
2. No extra spaces
3. Case-sensitive

---

## 🔍 Debug Mode

Add this component to test your Google Sheets connection:

Create `/components/admin/TestConnection.tsx`:

```typescript
import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { fetchAdmins, submitToSheet } from '../../lib/googleSheets';

export function TestConnection() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testRead = async () => {
    setLoading(true);
    setResult('Testing read...');
    try {
      const admins = await fetchAdmins();
      setResult(JSON.stringify(admins, null, 2));
    } catch (error) {
      setResult('Error: ' + error.message);
    }
    setLoading(false);
  };

  const testWrite = async () => {
    setLoading(true);
    setResult('Testing write...');
    try {
      const testData = {
        id: 'TEST-' + Date.now(),
        name: 'Test Admin',
        username: 'testadmin',
        password: 'test123',
        mobile: '9999999999',
        email: 'test@test.com',
        createdAt: new Date().toISOString()
      };
      await submitToSheet('Admins', testData);
      setResult('Success! Check your Google Sheet.');
    } catch (error) {
      setResult('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <Card className="p-6 space-y-4">
      <h3>Connection Test</h3>
      <div className="flex gap-2">
        <Button onClick={testRead} disabled={loading}>
          Test Read (Fetch Admins)
        </Button>
        <Button onClick={testWrite} disabled={loading}>
          Test Write (Add Test Admin)
        </Button>
      </div>
      <pre className="bg-gray-100 p-4 rounded text-xs overflow-auto max-h-96">
        {result || 'Click a button to test'}
      </pre>
    </Card>
  );
}
```

Add to AdminDashboard to use it.

---

## ✅ Final Checklist

Before asking for help, verify:

- [ ] Google Sheet has 6 tabs (Customers, Products, Orders, DeliveryPartners, Admins)
- [ ] All sheets have correct headers in Row 1
- [ ] Admins sheet has at least one admin in Row 2
- [ ] Sheet is set to "Anyone with link can view"
- [ ] Apps Script is deployed as Web App
- [ ] Apps Script includes Admins handling code
- [ ] Apps Script URL is correct in constants.ts
- [ ] Sheet ID is correct in constants.ts
- [ ] Can access Apps Script URL in browser
- [ ] Browser console shows no CORS errors
- [ ] Tried clearing browser cache

---

## 📞 Still Not Working?

**Check Browser Console (F12):**
1. Press F12 to open developer tools
2. Go to "Console" tab
3. Look for red error messages
4. Share the error messages for debugging

**Check Apps Script Logs:**
1. Open Apps Script editor
2. Click "Executions" (left sidebar)
3. Look for recent executions
4. Check for errors

**Test Direct Sheet Access:**
```
https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/gviz/tq?tqx=out:csv&sheet=Admins
```

Should show CSV data. If not, sheet isn't public!

---

## 📊 Quick Test Commands

Open browser console (F12) and paste:

**Test Fetch:**
```javascript
fetch('https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/gviz/tq?tqx=out:csv&sheet=Admins')
  .then(r => r.text())
  .then(console.log)
```

**Test Apps Script:**
```javascript
fetch('https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec')
  .then(r => r.json())
  .then(console.log)
```

---

**Let me know which step fails and I'll help you fix it! 🍓**