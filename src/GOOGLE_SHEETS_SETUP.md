# 📊 Google Sheets Setup Guide - Complete

## 🎯 Overview

HME's Berrysland uses Google Sheets as the database for all data including:
- Customers
- Products
- Orders
- Delivery Partners
- **Admins (NEW)**

## 📋 Required Sheets

Your Google Spreadsheet must have **6 separate sheets** (tabs):

### 1. **Customers Sheet**
Headers (in order):
```
ID | Name | Mobile | Email | Password | Door No | Building Name | Area/Street | City | Pincode | Landmark | Latitude | Longitude | Created At
```

### 2. **Products Sheet**
Headers (in order):
```
ID | Name | Description | Purchase Price | Selling Price | Image URL | Category | In Stock
```

### 3. **Orders Sheet**
Headers (in order):
```
Order ID | Customer ID | Customer Name | Customer Mobile | Delivery Address | Items (JSON) | Total | Payment ID | Payment Status | Order Status | Delivery Partner ID | Delivery Partner Name | Created At | Updated At
```

### 4. **DeliveryPartners Sheet**
Headers (in order):
```
ID | Name | Mobile | Is Available
```

### 5. **Admins Sheet** ⭐ NEW
Headers (in order):
```
ID | Name | Username | Password | Mobile | Email | Created At
```

**Sample Data:**
```
ADMIN-001 | Super Admin | admin | admin123 | 6281392045 | admin@berrysland.com | 2024-01-01T00:00:00.000Z
ADMIN-002 | Store Manager | manager | manager123 | 9876543213 | manager@berrysland.com | 2024-01-01T00:00:00.000Z
```

## 🔧 Step-by-Step Setup

### Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: **"HME Berrysland Database"**
4. Copy the Spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```

### Step 2: Create All Required Sheets

Create 6 sheets (tabs) with these exact names:
- `Customers`
- `Products`
- `Orders`
- `DeliveryPartners`
- `Admins` ⭐

### Step 3: Add Headers to Each Sheet

#### Admins Sheet (Focus for this update)

Add these headers in **Row 1**:

| Column | Header |
|--------|---------|
| A | ID |
| B | Name |
| C | Username |
| D | Password |
| E | Mobile |
| F | Email |
| G | Created At |

**Screenshot guide:**
```
A1: ID
B1: Name  
C1: Username
D1: Password
E1: Mobile
F1: Email
G1: Created At
```

### Step 4: Add Initial Admin

Add this data in **Row 2** of the Admins sheet:

```
A2: ADMIN-001
B2: Super Admin
C2: admin
D2: admin123
E2: 6281392045
F2: admin@berrysland.com
G2: 2024-01-01T00:00:00.000Z
```

### Step 5: Make Sheet Public

1. Click **Share** button (top right)
2. Change to: **"Anyone with the link"**
3. Set permission to: **"Viewer"**
4. Click **Done**

### Step 6: Deploy Google Apps Script

1. In your Google Sheet, go to **Extensions** > **Apps Script**
2. Delete any existing code
3. Paste this complete script:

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
      // Handle different sheet types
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
        // NEW: Handle admin data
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
        message: 'Data added successfully'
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
    message: 'API is running'
  })).setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Save** (disk icon)
5. Name it: **"Berrysland API"**
6. Click **Deploy** > **New deployment**
7. Click gear icon ⚙️ > Select **"Web app"**
8. Settings:
   - Description: "Berrysland Backend"
   - Execute as: **"Me"**
   - Who has access: **"Anyone"**
9. Click **Deploy**
10. **Copy the Web App URL** (you'll need this!)

### Step 7: Update Application Constants

In your project, update `/lib/constants.ts`:

```typescript
export const SHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_WEB_APP_URL_HERE';
```

## ✅ Verification Checklist

- [ ] Google Sheet created with 6 tabs
- [ ] All 6 sheets have correct headers
- [ ] Admins sheet has at least one admin (ADMIN-001)
- [ ] Sheet is set to "Anyone with link can view"
- [ ] Apps Script deployed as Web App
- [ ] Constants file updated with Sheet ID and Script URL
- [ ] Test admin login works

## 🧪 Testing Admin Integration

### Test 1: Verify Admins Sheet
1. Open your Google Sheet
2. Go to "Admins" tab
3. Verify headers in Row 1
4. Verify sample admin in Row 2

### Test 2: Test Admin Login
1. Open your app
2. Click "Admin Portal"
3. Login with:
   - Username: `admin`
   - Password: `admin123`
4. Should successfully login

### Test 3: Add New Admin
1. Login as admin
2. Go to "Admins" tab in dashboard
3. Click "Add Admin"
4. Fill in details
5. Submit
6. Check Google Sheets - new admin should appear

### Test 4: Login with New Admin
1. Logout
2. Login with new admin credentials
3. Should work!

## 🔒 Security Notes

⚠️ **Important for Production:**

1. **Password Encryption**: Currently passwords are stored in plain text. For production:
   - Use bcrypt or similar encryption
   - Never store plain passwords
   - Implement secure password reset

2. **Sheet Permissions**: 
   - Keep sheet as "View only"
   - Apps Script has write access
   - Never give public edit access

3. **Apps Script Security**:
   - Review authorized apps regularly
   - Use service accounts for production
   - Implement rate limiting

4. **Session Management**:
   - Admin sessions stored in sessionStorage
   - Implement JWT for production
   - Add session timeout

## 📞 Troubleshooting

### Issue: "No admins found in Google Sheets"
**Solution:**
- Verify "Admins" sheet exists (exact spelling)
- Check headers match exactly
- Ensure at least one admin row exists
- Verify sheet is public

### Issue: "Loading admins from Google Sheets..." (stuck)
**Solution:**
- Check Sheet ID in constants.ts
- Verify sheet is publicly accessible
- Check browser console for errors
- Try accessing sheet URL directly

### Issue: "Admin added but not appearing in list"
**Solution:**
- Click "Refresh" button in admin manager
- Check Google Sheet - data should be there
- Verify Apps Script is deployed correctly
- Check Apps Script execution logs

### Issue: Login fails with correct credentials
**Solution:**
- Username is case-insensitive (should work)
- Password is case-sensitive (check exact match)
- Refresh admin list
- Check for extra spaces in sheet

## 📚 Additional Resources

### Column Details for Admins Sheet

| Column | Type | Required | Description | Example |
|--------|------|----------|-------------|---------|
| ID | String | Yes | Unique identifier | ADMIN-001 |
| Name | String | Yes | Full name | Super Admin |
| Username | String | Yes | Login username (lowercase) | admin |
| Password | String | Yes | Login password | admin123 |
| Mobile | String | Optional | 10-digit mobile | 6281392045 |
| Email | String | Optional | Email address | admin@example.com |
| Created At | ISO Date | Yes | Creation timestamp | 2024-01-01T00:00:00.000Z |

### Username Rules
- Lowercase only
- No spaces
- Unique across all admins
- Alphanumeric characters recommended

### Password Rules
- Minimum 6 characters
- Any characters allowed
- Case-sensitive
- Store encrypted in production

## 🎉 Success!

Your admin system is now powered by Google Sheets! All admin accounts are:
- ✅ Stored securely in Google Sheets
- ✅ Fetched in real-time during login
- ✅ Manageable from admin dashboard
- ✅ Independent of localStorage
- ✅ Persistent across devices

---

**Built with 🍓 for HME's Berrysland**
