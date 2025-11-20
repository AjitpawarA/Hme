# 🔧 Google Apps Script Update - Order Management Fix

## Issue
Admin cannot assign delivery partners because the Google Apps Script doesn't handle order updates properly.

## Solution
Update your Google Apps Script to include order update functionality.

## Step-by-Step Instructions

### 1. Open Your Google Apps Script

1. Open your Google Spreadsheet
2. Go to **Extensions** > **Apps Script**
3. You'll see your existing code

### 2. Replace Entire Script

Delete ALL existing code and replace with this updated version:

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
    
    // Handle order updates - find and update existing row
    if (action === 'updateOrder' && sheetName === 'Orders') {
      const orderId = rowData.orderId;
      const dataRange = sheet.getDataRange();
      const values = dataRange.getValues();
      
      // Find the row with matching order ID (column A = index 0)
      for (let i = 1; i < values.length; i++) {
        if (values[i][0] === orderId) {
          // Update the row with new data
          // Columns: Order ID | Customer ID | Customer Name | Customer Mobile | Delivery Address | Items | Total | Payment ID | Payment Status | Order Status | Delivery Partner ID | Delivery Partner Name | Delivery Partner Mobile | Created At | Updated At
          const rowNumber = i + 1;
          
          sheet.getRange(rowNumber, 10).setValue(rowData.orderStatus); // Order Status
          sheet.getRange(rowNumber, 11).setValue(rowData.deliveryPartnerId || ''); // Delivery Partner ID
          sheet.getRange(rowNumber, 12).setValue(rowData.deliveryPartnerName || ''); // Delivery Partner Name
          sheet.getRange(rowNumber, 13).setValue(rowData.deliveryPartnerMobile || ''); // Delivery Partner Mobile
          sheet.getRange(rowNumber, 15).setValue(rowData.updatedAt); // Updated At
          
          return ContentService.createTextOutput(JSON.stringify({
            status: 'success',
            message: 'Order updated successfully'
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Order not found: ' + orderId
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Handle status-only updates (for other status changes)
    if (action === 'updateStatus' && sheetName === 'Orders') {
      const orderId = rowData.orderId;
      const newStatus = rowData.status;
      const dataRange = sheet.getDataRange();
      const values = dataRange.getValues();
      
      for (let i = 1; i < values.length; i++) {
        if (values[i][0] === orderId) {
          const rowNumber = i + 1;
          sheet.getRange(rowNumber, 10).setValue(newStatus); // Order Status
          sheet.getRange(rowNumber, 15).setValue(rowData.updatedAt); // Updated At
          
          return ContentService.createTextOutput(JSON.stringify({
            status: 'success',
            message: 'Status updated successfully'
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Order not found: ' + orderId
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
          rowData.quantity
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
          rowData.deliveryPartnerMobile || '',
          rowData.createdAt,
          rowData.updatedAt || ''
        ];
      } else if (sheetName === 'DeliveryPartners') {
        rowToAdd = [
          rowData.id,
          rowData.name,
          rowData.mobile,
          rowData.password,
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
        message: 'Data added successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Handle product quantity updates
    if (action === 'updateQuantity' && sheetName === 'Products') {
      const productId = rowData.productId;
      const newQuantity = rowData.newQuantity;
      const dataRange = sheet.getDataRange();
      const values = dataRange.getValues();
      
      for (let i = 1; i < values.length; i++) {
        if (values[i][0] === productId) {
          const rowNumber = i + 1;
          sheet.getRange(rowNumber, 8).setValue(newQuantity); // Quantity column
          
          return ContentService.createTextOutput(JSON.stringify({
            status: 'success',
            message: 'Quantity updated successfully'
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Product not found'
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

### 3. Important: Update Orders Sheet Headers

**CRITICAL:** Your Orders sheet must have these headers in this exact order:

| Column | Header |
|--------|--------|
| A | Order ID |
| B | Customer ID |
| C | Customer Name |
| D | Customer Mobile |
| E | Delivery Address |
| F | Items (JSON) |
| G | Total |
| H | Payment ID |
| I | Payment Status |
| J | Order Status |
| K | Delivery Partner ID |
| L | Delivery Partner Name |
| M | Delivery Partner Mobile |
| N | Created At |
| O | Updated At |

**Note:** Column M (Delivery Partner Mobile) is NEW - add it if missing!

### 4. Update DeliveryPartners Sheet Headers

Your DeliveryPartners sheet must have these headers:

| Column | Header |
|--------|--------|
| A | ID |
| B | Name |
| C | Mobile |
| D | Password |
| E | Is Available |

**Note:** Column D (Password) must be present!

### 5. Save and Redeploy

1. Click **Save** (disk icon)
2. Click **Deploy** > **Manage deployments**
3. Click the edit icon (pencil) on your existing deployment
4. Click **Version** > **New version**
5. Add description: "Added order update functionality"
6. Click **Deploy**
7. Click **Done**

**Important:** You don't need a new URL - the existing one will work!

### 6. Test the Fix

1. Go to your admin dashboard
2. Find an order with status "Preparing"
3. Click "Order Ready - Assign Delivery"
4. Select a delivery partner
5. Click "Confirm Assignment"
6. Check your Google Sheet - the order status should update to "Out for Delivery" and partner details should be filled in

## What Changed?

### Added Functionality:
1. ✅ **updateOrder** action - Updates order with delivery partner assignment
2. ✅ **updateStatus** action - Updates just the order status
3. ✅ Finds existing order row by Order ID
4. ✅ Updates specific columns without creating duplicate rows
5. ✅ Added Delivery Partner Mobile column support

### Why This Fix Works:
- **Before:** Script only appended new rows (creating duplicates)
- **After:** Script finds and updates existing rows
- Updates are instant and reflected in the sheet
- No duplicate orders created
- Delivery partner details properly saved

## Troubleshooting

### Issue: "Order not found" error
**Solution:**
- Verify Order ID matches exactly in sheet
- Check if order exists in Orders sheet
- Ensure headers are in correct positions

### Issue: Update doesn't appear
**Solution:**
- Wait 2-3 seconds and refresh admin dashboard
- Check Google Sheets directly - update should be there
- Clear browser cache
- Check Apps Script execution logs

### Issue: "Sheet not found: Orders"
**Solution:**
- Verify sheet name is exactly "Orders" (case-sensitive)
- No extra spaces in sheet name
- Sheet tab exists in spreadsheet

### Issue: Delivery Partner Mobile not showing
**Solution:**
- Add column M "Delivery Partner Mobile" to Orders sheet
- Redeploy script
- Test with new order assignment

## Verification Checklist

After updating, verify:

- [ ] Google Apps Script updated with new code
- [ ] Script saved successfully
- [ ] New version deployed
- [ ] Orders sheet has 15 columns (A through O)
- [ ] Column M is "Delivery Partner Mobile"
- [ ] Column O is "Updated At"
- [ ] DeliveryPartners sheet has 5 columns
- [ ] Column D is "Password"
- [ ] Test assignment works
- [ ] Check Google Sheet shows updates
- [ ] Delivery partner receives SMS
- [ ] Customer receives SMS

## Success Indicators

You'll know it's working when:
1. ✅ Click "Order Ready - Assign Delivery" opens dialog
2. ✅ Select delivery partner from dropdown
3. ✅ Click "Confirm Assignment"
4. ✅ See success toast: "Delivery partner [Name] assigned successfully!"
5. ✅ Order status changes to "Out for Delivery" in dashboard
6. ✅ Google Sheet shows updated order with partner details
7. ✅ Delivery partner sees order in their panel
8. ✅ Both customer and delivery partner receive SMS

---

**Last Updated:** November 15, 2025  
**Version:** 2.0  
**Status:** ✅ Ready to Deploy
