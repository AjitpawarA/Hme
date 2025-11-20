# HME's Berrysland - Complete Setup Guide

Welcome to HME's Berrysland! This guide will help you set up the complete fruit selling application with Google Sheets, Infobip SMS, and Razorpay payment integration.

## 📋 Prerequisites

1. Google Account (for Google Sheets)
2. Infobip Account (for SMS notifications)
3. Razorpay Account (for payment processing)

## 🗂️ Google Sheets Setup

### Step 1: Prepare Your Google Sheet

Your Google Sheet ID: `1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0`

1. Open your Google Sheet
2. Create the following sheets with exact names and headers:

#### Sheet 1: Customers
Headers in Row 1:
- A1: ID
- B1: Name
- C1: Mobile
- D1: Email
- E1: Password
- F1: Door No
- G1: Building Name
- H1: Area/Street
- I1: City
- J1: Pincode
- K1: Landmark
- L1: Latitude
- M1: Longitude
- N1: Created At

#### Sheet 2: Products
Headers in Row 1:
- A1: ID
- B1: Name
- C1: Description
- D1: Purchase Price
- E1: Selling Price
- F1: Image URL
- G1: Category
- H1: In Stock

#### Sheet 3: Orders
Headers in Row 1:
- A1: Order ID
- B1: Customer ID
- C1: Customer Name
- D1: Customer Mobile
- E1: Delivery Address
- F1: Items (JSON)
- G1: Total
- H1: Payment ID
- I1: Payment Status
- J1: Order Status
- K1: Delivery Partner ID
- L1: Delivery Partner Name
- M1: Created At
- N1: Updated At

#### Sheet 4: DeliveryPartners
Headers in Row 1:
- A1: ID
- B1: Name
- C1: Mobile
- D1: Is Available

Add sample delivery partners:
- DEL-001 | Partner Name | 9876543210 | true

#### Sheet 5: OrderUpdates
Headers in Row 1:
- A1: Order ID
- B1: Status
- C1: Delivery Partner ID
- D1: Delivery Partner Name
- E1: Updated At

### Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** > **Apps Script**
2. Delete any existing code
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var action = data.action;
    var sheetName = data.sheetName;
    var rowData = data.data;
    
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        'status': 'error',
        'message': 'Sheet not found: ' + sheetName
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    if (action === 'add') {
      // Append row based on sheet type
      if (sheetName === 'Customers') {
        sheet.appendRow([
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
        ]);
      } else if (sheetName === 'Products') {
        sheet.appendRow([
          rowData.id,
          rowData.name,
          rowData.description,
          rowData.purchasePrice,
          rowData.sellingPrice,
          rowData.imageUrl,
          rowData.category,
          rowData.inStock
        ]);
      } else if (sheetName === 'Orders') {
        sheet.appendRow([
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
        ]);
      } else if (sheetName === 'OrderUpdates') {
        sheet.appendRow([
          rowData.orderId,
          rowData.status,
          rowData.deliveryPartnerId || '',
          rowData.deliveryPartnerName || '',
          rowData.updatedAt
        ]);
        
        // Also update the main Orders sheet
        updateOrderStatus(rowData.orderId, rowData.status, rowData.deliveryPartnerId, rowData.deliveryPartnerName, rowData.updatedAt);
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Data added successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function updateOrderStatus(orderId, status, deliveryPartnerId, deliveryPartnerName, updatedAt) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Orders');
  var data = sheet.getDataRange().getValues();
  
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === orderId) {
      sheet.getRange(i + 1, 10).setValue(status); // Order Status
      sheet.getRange(i + 1, 14).setValue(updatedAt); // Updated At
      
      if (deliveryPartnerId) {
        sheet.getRange(i + 1, 11).setValue(deliveryPartnerId); // Delivery Partner ID
      }
      if (deliveryPartnerName) {
        sheet.getRange(i + 1, 12).setValue(deliveryPartnerName); // Delivery Partner Name
      }
      
      break;
    }
  }
}

function doGet(e) {
  return ContentService.createTextOutput('The web app is running!');
}
```

4. Click **Save** (disk icon)
5. Name your project (e.g., "HME Berrysland Backend")

### Step 3: Deploy the Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Fill in the deployment settings:
   - Description: "HME Berrysland API"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. **IMPORTANT**: Copy the Web App URL (looks like: `https://script.google.com/macros/s/.../exec`)
6. Click **Done**

### Step 4: Update Your Application

1. Open `/lib/constants.ts`
2. Find this line:
   ```typescript
   export const GOOGLE_APPS_SCRIPT_URL = 'YOUR_DEPLOYED_WEB_APP_URL_HERE';
   ```
3. Replace `'YOUR_DEPLOYED_WEB_APP_URL_HERE'` with your Web App URL from Step 3
4. Save the file

### Step 5: Make Sheet Public for Reading

1. Click the **Share** button in your Google Sheet
2. Change "General access" to "Anyone with the link"
3. Set permission to "Viewer"
4. Click **Done**

## 📱 Infobip SMS Setup

Your Infobip credentials are already configured:
- API Key: `d6f210069422d905889905662d6cd2d6-de2af72d-3f99-45e0-b464-5420b4d02b36`
- Base URL: `https://38xdzn.api.infobip.com`

The application is ready to send SMS notifications. Make sure your Infobip account is active and has credits.

## 💳 Razorpay Payment Setup

1. Sign up at [Razorpay](https://razorpay.com/)
2. Go to Settings > API Keys
3. Generate API Keys (Test Mode for development)
4. Copy the **Key ID**
5. Open `/lib/constants.ts`
6. Replace `'YOUR_RAZORPAY_KEY_ID'` with your actual Razorpay Key ID
7. Save the file

**Important**: For production, switch to Live Mode in Razorpay dashboard.

## 🚀 Application Features

### Customer Flow
1. **Sign Up**: Create account with name, mobile, email, password, and complete address
2. **Sign In**: Login with mobile number and password
3. **Forgot Password**: Recover password via email
4. **Shopping**: Browse products, add to cart
5. **Checkout**: Pay via UPI using Razorpay
6. **Order Tracking**: Receive SMS updates at every step

### Admin Dashboard
- **Secure Login**: Username and password required (default: admin/admin123)
- Auto-refreshes every 10 seconds
- Receives instant notifications for new orders
- SMS alert to mobile: 6281392045
- View all customers (downloadable CSV)
- Add and manage products
- Mark orders as "Ready"
- Assign delivery partners

### Delivery Partner Panel
- **Secure Login**: Mobile number and password required (default password: delivery123)
- View assigned deliveries
- Get Google Maps directions
- Mark orders as picked up
- Mark orders as delivered

## 📲 SMS Notification Flow

### Customer Receives SMS:
1. Order confirmation after payment
2. Order ready notification
3. Order dispatched notification
4. Order delivered confirmation

### Admin Receives SMS:
1. New order alert with order details

### Delivery Partner Receives SMS:
1. Delivery assignment with pickup and delivery details

## 🎨 UI Theme

The application uses a pink-violet theme with:
- Primary color: `#d946a6` (Pink)
- Secondary color: `#f0abfc` (Light Violet)
- Accent color: `#e879f9` (Violet)
- Background: `#fef5f9` (Light Pink)

## 🧪 Testing the Application

1. **Test Customer Flow**:
   - Go to Customer tab
   - Enter a test mobile number
   - OTP will be sent via Infobip SMS
   - Complete signup with address
   - Browse and add products to cart
   - Use Razorpay test cards for payment

2. **Test Admin Dashboard**:
   - Go to Admin tab
   - View incoming orders
   - Add sample products
   - Mark orders as ready
   - Assign to delivery partners

3. **Test Delivery Panel**:
   - Go to Delivery tab
   - View assigned orders
   - Test pickup and delivery flows

## 🔐 Security Notes

- Google Apps Script is deployed with "Anyone" access for POST requests
- For production, consider adding authentication tokens
- Infobip API key is client-side (consider server-side for production)
- Razorpay Key ID is public (Key Secret stays on server)
- Customer location data is captured with permission

## 📊 Sample Product Data

Add these products through the Admin panel:

1. **Fresh Strawberries**
   - Purchase Price: ₹80
   - Selling Price: ₹120
   - Category: Berries
   - Image: Use strawberry image URL

2. **Organic Blueberries**
   - Purchase Price: ₹150
   - Selling Price: ₹200
   - Category: Berries

3. **Sweet Oranges (1kg)**
   - Purchase Price: ₹40
   - Selling Price: ₹60
   - Category: Citrus

## 🆘 Troubleshooting

### Orders not appearing in Google Sheet
- Check if Apps Script Web App URL is correctly set
- Verify sheet names match exactly (case-sensitive)
- Check Apps Script execution logs

### SMS not being sent
- Verify Infobip account has credits
- Check API key is correct
- Test with your own mobile number first

### Payment not working
- Ensure Razorpay Key ID is correct
- For testing, use Razorpay test cards
- Check browser console for errors

### Location not captured
- Allow location permission in browser
- Works only on HTTPS or localhost
- Some browsers may block on HTTP

## 📞 Support

For any issues, check:
1. Browser console for JavaScript errors
2. Google Apps Script execution logs
3. Infobip dashboard for SMS delivery status
4. Razorpay dashboard for payment logs

Happy selling! 🍓