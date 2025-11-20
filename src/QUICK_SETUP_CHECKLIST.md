# ✅ Quick Setup Checklist - HME's Berrysland Database

## 🎯 Problem: Data Not Storing

Follow these steps in order:

---

## Step 1: Verify Google Sheet Exists ✓

**Open your sheet:**
```
https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/edit
```

**Required Sheets (6 tabs):**
- [ ] Customers
- [ ] Products
- [ ] Orders
- [ ] DeliveryPartners
- [ ] Admins ← **MUST EXIST!**

---

## Step 2: Create "Admins" Sheet ✓

1. Click **+** at bottom to add new sheet
2. Name it exactly: **Admins** (capital A, no spaces)
3. Add these headers in **Row 1**:

```
ID    Name    Username    Password    Mobile    Email    Created At
```

**Copy-paste into A1:**
```
ID	Name	Username	Password	Mobile	Email	Created At
```

---

## Step 3: Add First Admin ✓

In **Row 2**, add this data:

```
ADMIN-001	Super Admin	admin	admin123	6281392045	admin@berrysland.com	2024-01-01T00:00:00.000Z
```

**Or manually:**
- A2: `ADMIN-001`
- B2: `Super Admin`
- C2: `admin`
- D2: `admin123`
- E2: `6281392045`
- F2: `admin@berrysland.com`
- G2: `2024-01-01T00:00:00.000Z`

---

## Step 4: Make Sheet Public ✓

1. Click **Share** (top right)
2. Click **Change** under "General access"
3. Select **"Anyone with the link"**
4. Permission: **Viewer**
5. Click **Done**

---

## Step 5: Update Apps Script ✓

1. In your Google Sheet: **Extensions** → **Apps Script**
2. **Delete all existing code**
3. **Paste this complete script:**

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
          rowData.id, rowData.name, rowData.mobile, rowData.email,
          rowData.password, rowData.doorNo, rowData.buildingName,
          rowData.areaStreet, rowData.city, rowData.pincode,
          rowData.landmark, rowData.latitude || '', rowData.longitude || '',
          rowData.createdAt
        ];
      } else if (sheetName === 'Products') {
        rowToAdd = [
          rowData.id, rowData.name, rowData.description,
          rowData.purchasePrice, rowData.sellingPrice, rowData.imageUrl,
          rowData.category, rowData.inStock
        ];
      } else if (sheetName === 'Orders') {
        rowToAdd = [
          rowData.orderId, rowData.customerId, rowData.customerName,
          rowData.customerMobile, rowData.deliveryAddress,
          JSON.stringify(rowData.items), rowData.total,
          rowData.paymentId, rowData.paymentStatus, rowData.orderStatus,
          rowData.deliveryPartnerId || '', rowData.deliveryPartnerName || '',
          rowData.createdAt, rowData.updatedAt
        ];
      } else if (sheetName === 'DeliveryPartners') {
        rowToAdd = [
          rowData.id, rowData.name, rowData.mobile, rowData.isAvailable
        ];
      } else if (sheetName === 'Admins') {
        rowToAdd = [
          rowData.id, rowData.name, rowData.username, rowData.password,
          rowData.mobile || '', rowData.email || '', rowData.createdAt
        ];
      }
      
      sheet.appendRow(rowToAdd);
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Data added to ' + sheetName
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

4. Click **Save** (disk icon)
5. Click **Deploy** → **Manage deployments**
6. Click **Edit** (pencil icon)
7. Version: **New version**
8. Click **Deploy**
9. **Copy the Web App URL**

---

## Step 6: Update Constants (If URL Changed) ✓

If your Apps Script URL is different, update `/lib/constants.ts`:

```typescript
export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_NEW_URL_HERE';
```

---

## Step 7: Test Connection ✓

**In your app:**
1. Login as admin (or go to admin portal)
2. Click **"Connection Test"** tab (last tab with wrench icon)
3. Click **"Run All Tests"**

**Expected results:**
- ✅ Sheet ID configured
- ✅ Apps Script URL configured
- ✅ Apps Script endpoint connected
- ✅ Found 1 admin (or more)

---

## Step 8: Test Write ✓

In Connection Test tab:
1. Click **"Test Write (Add Test Admin)"**
2. Should show success message
3. Check your Google Sheet → Admins tab
4. Should see new test admin row

---

## 🚨 Common Issues

### ❌ "No admins found"
**Fix:**
- Sheet must be named **exactly** "Admins"
- Must have headers in Row 1
- Must have data in Row 2
- Sheet must be public

### ❌ "Loading..." stuck
**Fix:**
- Check Sheet ID is correct
- Sheet must be public
- Try accessing sheet URL directly

### ❌ "Cannot reach Apps Script"
**Fix:**
- Redeploy Apps Script
- Copy new URL
- Update constants.ts
- Clear browser cache

### ❌ Write test fails
**Fix:**
- Apps Script must include Admins handling (Step 5)
- Redeploy as Web App
- Check Apps Script execution logs

---

## 📊 Visual Check

Your Admins sheet should look like this:

```
┌──────────────┬─────────────┬──────────┬──────────┬────────────┬──────────────────────┬────────────────────────┐
│ ID           │ Name        │ Username │ Password │ Mobile     │ Email                │ Created At             │
├──────────────┼─────────────┼──────────┼──────────┼────────────┼──────────────────────┼────────────────────────┤
│ ADMIN-001    │ Super Admin │ admin    │ admin123 │ 6281392045 │ admin@berrysland.com │ 2024-01-01T00:00:00.000Z│
└──────────────┴─────────────┴──────────┴──────────┴────────────┴──────────────────────┴────────────────────────┘
```

---

## 🎯 Quick Test Commands

**Test Sheet Access (paste in browser):**
```
https://docs.google.com/spreadsheets/d/1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0/gviz/tq?tqx=out:csv&sheet=Admins
```

**Should show:**
```
"ID","Name","Username","Password","Mobile","Email","Created At"
"ADMIN-001","Super Admin","admin","admin123","6281392045","admin@berrysland.com","2024-01-01T00:00:00.000Z"
```

**Test Apps Script (paste in browser):**
```
https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec
```

**Should show:**
```json
{"status":"success","message":"HME Berrysland API is running"}
```

---

## ✅ Success Indicators

**You're good if:**
- ✅ All 6 sheets exist
- ✅ Admins sheet has headers + data
- ✅ Sheet is public
- ✅ Apps Script deployed
- ✅ Connection test passes
- ✅ Can login as admin
- ✅ Test write succeeds

---

## 📞 Need More Help?

See detailed guides:
- `TROUBLESHOOTING_DATA_STORAGE.md` - Complete troubleshooting
- `GOOGLE_SHEETS_SETUP.md` - Detailed setup instructions
- `ADMIN_GOOGLE_SHEETS_INTEGRATION.md` - Integration guide

Or use the **Connection Test** tab in admin dashboard to diagnose issues!

---

**🍓 HME's Berrysland - Fresh Data, Fresh Fruits!**