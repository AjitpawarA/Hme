# 📦 Order Assignment & Delivery Management Guide

## Order Flow with Delivery Assignment

### Complete Order Status Flow
```
Pending → Confirmed → Preparing → Out for Delivery → Delivered
                                       ↓
                                  Cancelled (optional)
```

## Admin Dashboard Order Management

### 1. **New Order (Confirmed Status)**
When a customer places an order with successful payment:
- **Action Available:** "Mark Preparing"
- **What it does:** 
  - Updates order status to "Preparing"
  - Sends SMS to customer: "📦 Great news! Your order is now being prepared..."

### 2. **Order Being Prepared (Preparing Status)**
When order is ready for delivery:
- **Action Available:** "Order Ready - Assign Delivery" 🚚
- **What it does:**
  - Opens assignment dialog
  - Shows order details (Order ID, Address, Customer info, Total amount)
  - Lists all available delivery partners
  - Allows admin to select a delivery partner
  
### 3. **Assigning Delivery Partner**
When admin clicks "Order Ready - Assign Delivery":

**Dialog Shows:**
- Order ID
- Customer Name & Mobile
- Delivery Address with 📍 icon
- Total Amount
- Dropdown with available delivery partners

**Admin Actions:**
1. Select a delivery partner from the dropdown
2. Click "Confirm Assignment"

**What Happens:**
1. ✅ Order status changes to "Out for Delivery"
2. 📱 SMS sent to delivery partner: 
   - "🚚 New delivery assigned! Order: [ID]. Pickup from HME's Berrysland. Deliver to: [Address]. Customer: [Mobile]"
3. 📱 SMS sent to customer:
   - "🚚 Your order [ID] is out for delivery! Our delivery partner [Name] ([Mobile]) will deliver it soon..."
4. 🔄 Order appears in Delivery Partner's panel immediately

### 4. **Order Out for Delivery**
- **Admin Action Available:** "Mark Delivered"
- **Delivery Partner Actions:**
  - View order details in their panel
  - Click "Get Directions" to open Google Maps
  - Click "Mark as Delivered" when delivered

### 5. **Order Delivered**
When delivery partner or admin marks as delivered:
- ✅ Order status changes to "Delivered"
- 📱 SMS sent to customer: "✅ Your order has been delivered! Thank you for shopping at HME's Berrysland..."

## Delivery Partner Panel

### Features Available to Delivery Partners

**Statistics Dashboard:**
- Active Deliveries count
- Completed Today count

**Order Cards Show:**
- Order ID and timestamp
- Customer name and mobile (clickable to call)
- Delivery address with 📍 icon
- Order items list with quantities
- Total amount
- Status badge

**Actions:**
1. **Get Directions** - Opens Google Maps with delivery address
2. **Mark as Delivered** - Completes the delivery

**Auto-Refresh:**
- Panel automatically refreshes every 30 seconds
- Manual refresh button available

### What Delivery Partners See

**Active Orders:** Orders with status "Out for Delivery" assigned to them
**Completed Orders:** Historical deliveries they've completed

**They DON'T See:**
- Other delivery partner's orders
- Orders not assigned to them
- Delivery partner passwords (admin-only)

## Admin Features

### Delivery Partner Management

**Add New Partner:**
1. Name
2. Mobile number (10 digits)
3. Password (can be generated automatically)

**Security:**
- Passwords visible only to admin
- Eye 👁️ icon to show/hide password
- Copy 📋 icon to copy password to clipboard
- Partners login using mobile + password

**Availability Toggle:**
- Mark partner as "Available" or "Unavailable"
- Only available partners shown in assignment dropdown

### SMS Notifications

**Automatic SMS sent for:**
- ✅ Order confirmed → Customer
- 📦 Order preparing → Customer
- 🚚 Delivery assigned → Customer + Delivery Partner
- ✅ Order delivered → Customer
- ❌ Order cancelled → Customer

**All SMS sent to:** Admin mobile (6281392045) as well

## Google Sheets Integration

### Order Updates Sheet
When delivery is assigned, the following data is stored:
- Order ID
- Status: "Out for Delivery"
- Delivery Partner ID
- Delivery Partner Name
- Delivery Partner Mobile
- Updated At timestamp

### Data Fetching
- Orders refresh automatically every 30 seconds
- CSV parsing handles complex JSON data (product items)
- Robust error handling for malformed data

## Error Handling

### No Available Partners
If no delivery partners are available:
- Assignment dialog shows warning message
- Admin must mark at least one partner as available first

### Assignment Failures
If assignment fails:
- Error toast shown to admin
- Order remains in "Preparing" status
- Admin can retry assignment

### SMS Delivery Issues
- SMS errors logged to console
- Toast notification shown if SMS fails
- Order status still updates (SMS failures don't block order flow)

## Best Practices

### For Admins:
1. ✅ Keep at least 2-3 delivery partners marked as available
2. ✅ Assign deliveries promptly when orders are ready
3. ✅ Monitor delivery partner availability status
4. ✅ Share generated passwords securely with delivery partners

### For Delivery Partners:
1. ✅ Mark yourself as unavailable when off-duty (contact admin)
2. ✅ Use "Get Directions" for accurate navigation
3. ✅ Mark orders as delivered promptly after delivery
4. ✅ Keep your mobile charged and notifications enabled

### For Development:
1. ✅ Test with Infobip SMS API configured
2. ✅ Ensure Google Sheets has proper columns
3. ✅ Test order flow with multiple delivery partners
4. ✅ Verify auto-refresh works correctly

## Troubleshooting

### Delivery not showing in partner panel?
- Check if partner is marked as available
- Verify order status is "Out for Delivery"
- Check if correct partner ID was assigned
- Try manual refresh

### Assignment dialog not working?
- Verify at least one partner is available
- Check browser console for errors
- Refresh admin dashboard

### SMS not received?
- Verify Infobip API credentials in constants.ts
- Check SMS balance in Infobip account
- Verify mobile numbers are correct format (10 digits)

## Technical Details

### Dialog State Management
- Controlled dialog using `open` and `onOpenChange`
- Separate state for selected order and partner
- Loading state during assignment
- Clean state reset on close/success

### Order Filtering
```typescript
// Active deliveries for this partner
const myOrders = allOrders.filter(
  o => o.deliveryPartnerId === partnerId && 
  o.orderStatus === 'Out for Delivery'
);
```

### SMS Integration
Uses Infobip API with proper error handling:
```typescript
await sendSMS(mobile, message);
```

---

**Last Updated:** November 15, 2025  
**Version:** 1.0  
**Status:** ✅ Production Ready
