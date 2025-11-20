# 📦 Inventory Management System - Complete Implementation

## ✅ What's Been Updated

I've implemented a complete inventory management system with automatic quantity tracking:

### 1. **Product Type Updated** (`/lib/types.ts`)
- Changed from `inStock: boolean` to `quantity: number`
- Added `availableQuantity` field to `CartItem` to track stock availability

### 2. **Google Sheets Integration** (`/lib/googleSheets.ts`)
- Updated `fetchProducts()` to read quantity instead of boolean inStock
- Added `updateProductQuantity()` function to update product stock

### 3. **Admin Product Management** (`/components/admin/ProductsManager.tsx`)
- Admin can now enter **quantity** when adding products
- Product cards show stock quantity (e.g., "Stock: 50 units")
- Shows "In Stock" (green) if quantity > 0
- Shows "Out of Stock" (red) if quantity = 0

### 4. **Customer Shopping Experience** (`/components/customer/ProductCard.tsx`)
- Shows available stock: "✓ 50 in stock" (green)
- Shows "✗ Out of stock" (red) when quantity = 0
- "Add to Cart" button disabled when out of stock

### 5. **Cart Validation** (`/MainApp.tsx`)
- Prevents adding to cart if product is out of stock
- Validates quantity when adding more items
- Shows error if trying to add more than available stock
- Updates cart item with `availableQuantity` field

### 6. **Automatic Stock Deduction** (`/MainApp.tsx`)
- When order is placed, automatically deducts quantities from inventory
- Updates Google Sheets with new quantities
- Refreshes product list to show updated stock

---

## 🔧 Google Sheet Structure Update

### **Products Sheet Headers (Row 1):**

**OLD (with boolean):**
```
ID | Name | Description | Purchase Price | Selling Price | Image URL | Category | In Stock
```

**NEW (with quantity):**
```
ID | Name | Description | Purchase Price | Selling Price | Image URL | Category | Quantity
```

### **Sample Product Data:**

**Row 2:**
```
PROD-001 | Fresh Strawberries | Sweet and juicy strawberries | 80 | 120 | https://images.unsplash.com/... | Berries | 50
```

---

## 🔄 Updated Google Apps Script

You need to update your Apps Script to handle the `updateQuantity` action. Replace your existing script with this:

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
    
    // Handle add action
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
          rowData.category, rowData.quantity  // ← Changed from inStock to quantity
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
    
    // Handle updateQuantity action (NEW!)
    if (action === 'updateQuantity' && sheetName === 'Products') {
      const productId = rowData.productId;
      const newQuantity = rowData.newQuantity;
      
      const dataRange = sheet.getDataRange();
      const values = dataRange.getValues();
      
      // Find the product row (ID is in column A, index 0)
      for (let i = 1; i < values.length; i++) {
        if (values[i][0] === productId) {
          // Update quantity (column H, index 7)
          sheet.getRange(i + 1, 8).setValue(newQuantity);
          
          return ContentService.createTextOutput(JSON.stringify({
            status: 'success',
            message: 'Quantity updated for product ' + productId
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Product not found: ' + productId
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Unknown action: ' + action
    })).setMimeType(ContentService.MimeType.JSON);
    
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

---

## 📝 Steps to Update Your System

### Step 1: Update Google Sheet

1. Open your Google Sheet
2. Go to **Products** sheet
3. **Change header H1** from "In Stock" to "Quantity"
4. **Update existing products**:
   - If cell shows `true` → change to a number like `50`
   - If cell shows `false` → change to `0`

### Step 2: Update Apps Script

1. In Google Sheet: **Extensions** → **Apps Script**
2. Replace entire code with the script above
3. Click **Save** (disk icon)
4. Click **Deploy** → **Manage deployments**
5. Click **Edit** (pencil icon)
6. Set version to **"New version"**
7. Click **Deploy**
8. If URL changes, update `/lib/constants.ts`

### Step 3: Test the System

1. **Login as Admin**
2. Go to **Products** tab
3. **Add a new product** with quantity (e.g., 100)
4. Check Google Sheet - should see quantity in column H

5. **Login as Customer**
6. Add product to cart
7. Try adding more than available - should see error
8. Complete checkout
9. Check Google Sheet - quantity should decrease

### Step 4: Update Existing Products

If you already have products, update them:

**Example: Strawberry**
- Old: `..., Berries, true`
- New: `..., Berries, 50`

---

## ✨ How It Works

### **Adding to Cart:**
1. Customer clicks "Add to Cart"
2. System checks if `product.quantity > 0`
3. If yes, adds to cart with `availableQuantity: product.quantity`
4. If already in cart, checks `cartItem.quantity < product.quantity`
5. Prevents adding more than available stock

### **Updating Cart Quantity:**
1. Customer changes quantity in cart
2. System validates: `newQuantity <= availableQuantity`
3. Shows error if exceeds available stock
4. Updates cart item quantity

### **Placing Order:**
1. Customer completes checkout
2. For each item in order:
   - Gets current product quantity
   - Calculates: `newQuantity = currentQuantity - orderedQuantity`
   - Calls `updateProductQuantity(productId, newQuantity)`
3. Google Sheets updated via Apps Script
4. Product list refreshed
5. Customers see updated stock immediately

### **Customer View:**
- **In Stock** → Shows "✓ X in stock" (green)
- **Low Stock** → Still shows quantity (e.g., "✓ 3 in stock")
- **Out of Stock** → Shows "✗ Out of stock" (red), button disabled

---

## 🧪 Test Scenarios

### Test 1: Add Product with Quantity
```
Admin adds:
- Name: Test Strawberries
- Quantity: 10

Expected: Shows "Stock: 10 units" in admin panel
```

### Test 2: Customer Sees Stock
```
Customer views product
Expected: Shows "✓ 10 in stock"
```

### Test 3: Add Multiple to Cart
```
Customer adds 3 to cart, then adds 3 more, then adds 5 more
Expected: Error on 3rd attempt "Only 10 units available in stock"
```

### Test 4: Stock Deduction
```
Customer with 6 in cart completes order
Expected: 
- Order placed successfully
- Google Sheet shows quantity: 4
- Other customers see "✓ 4 in stock"
```

### Test 5: Out of Stock
```
Last 4 units purchased
Expected:
- Google Sheet shows quantity: 0
- Customers see "✗ Out of stock"
- "Add to Cart" button disabled
```

---

## 🎯 Benefits

✅ **Real-time Inventory** - Always accurate stock levels  
✅ **Prevents Overselling** - Can't order more than available  
✅ **Automatic Updates** - Stock decreases with each order  
✅ **Clear Visibility** - Customers see exact stock count  
✅ **Out of Stock Handling** - Products automatically marked unavailable  
✅ **Admin Control** - Easy to add stock quantities  

---

## 📊 Sample Products Data

Update your Products sheet with these examples:

```
ID            | Name                    | Description                        | Purchase | Selling | Image URL           | Category | Quantity
PROD-001      | Fresh Strawberries      | Sweet and juicy strawberries      | 80       | 120     | https://...         | Berries  | 50
PROD-002      | Blueberries             | Antioxidant-rich blueberries      | 150      | 200     | https://...         | Berries  | 30
PROD-003      | Blackberries            | Fresh organic blackberries        | 120      | 180     | https://...         | Berries  | 25
PROD-004      | Star Fruit              | Exotic tropical star fruit        | 100      | 150     | https://...         | Tropical | 40
PROD-005      | Pineberry              | Unique white strawberry variety    | 200      | 280     | https://...         | Berries  | 15
PROD-006      | Artocarpus hirsutus    | Wild jack fruit variety           | 80       | 120     | https://...         | Tropical | 20
```

---

## 🚀 Ready to Use!

Your inventory management system is now complete! The system will:
- ✅ Track exact quantities
- ✅ Prevent overselling
- ✅ Auto-update stock
- ✅ Show clear availability status

**🍓 HME's Berrysland - Smart Inventory Management!**
