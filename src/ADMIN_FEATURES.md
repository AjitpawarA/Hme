# 🛡️ Admin Portal - Complete Feature Guide

## 🔐 Admin Login
- **URL**: `/admin-portal/login` or click "Admin Portal" on homepage
- **Default Credentials**:
  - Username: `admin`
  - Password: `admin123`

## 📊 Dashboard Tabs

### 1. **Orders Tab** 📦
- View all customer orders in real-time
- Auto-refreshes every 10 seconds
- Mark orders as "Ready"
- Assign delivery partners
- View order details (items, total, payment status)
- Customer contact information

### 2. **Customers Tab** 👥
- View all registered customers
- Download customer data as CSV
- CSV includes: Name, Mobile, Email, Password, Complete Address, GPS Location
- View customer location on Google Maps
- Registration date tracking

### 3. **Products Tab** 🍓
- **Add New Products**:
  - Product name
  - Description
  - Purchase price
  - Selling price
  - Image URL
  - Category
  - Stock status
- **Edit Existing Products**
- **Delete Products**
- **Pre-loaded Products**:
  - Fresh Strawberries (Premium) - ₹120
  - Organic Blueberries - ₹220
  - Fresh Blackberries - ₹180
  - Exotic Starfruit - ₹140
  - Pineberry (White Strawberry) - ₹300
  - Artocarpus Hirsutus (Wild Jack) - ₹160

### 4. **Sales Reports Tab** 📈

#### Date-Wise Reports
- **Filters**:
  - Start Date
  - End Date
  - Product Filter
- **Metrics**:
  - Total Revenue
  - Total Orders
  - Average Order Value
  - Items Sold
- **Report Data**:
  - Date
  - Number of Orders
  - Items Sold
  - Revenue
- **Download**: Export as CSV

#### Product-Wise Reports
- **Filters**:
  - Date Range
  - Specific Product
- **Report Data**:
  - Product Name
  - Quantity Sold
  - Number of Orders
  - Total Revenue
- **Sorting**: By revenue (highest first)
- **Download**: Export as CSV

### 5. **Delivery Partners Tab** 🚚
- **Add New Delivery Partners**:
  - Full Name
  - Mobile Number (10 digits)
  - Default Password: `delivery123`
- **View All Partners**:
  - Partner ID
  - Name
  - Mobile
  - Availability Status
- **Manage Availability**:
  - Mark Available/Unavailable
  - Only available partners can be assigned orders
- **Partner Login Info**: Displayed for reference

### 6. **Admins Tab** 🛡️
- **Add New Admins**:
  - Full Name
  - Username (lowercase, no spaces)
  - Password (minimum 6 characters)
- **View All Admins**:
  - Admin ID
  - Name
  - Username
  - Password (visible)
  - Creation Date
- **Delete Admins**:
  - All admins can be deleted except Super Admin
- **Super Admin**: Cannot be deleted (admin/admin123)
- **Security Notes**: All credentials stored in localStorage

## 🔔 Real-Time Notifications

### SMS Notifications
Admin receives SMS at **6281392045** for:
- New order placed
- Order details (customer name, mobile, total, items)
- Alert to check dashboard

### Auto-Refresh
- Dashboard auto-refreshes every **10 seconds**
- Last refresh time displayed
- Ensures latest order and customer data

## 📥 Download Features

### Customer Data CSV
Includes all fields:
```
ID, Name, Mobile, Email, Password, Door No, Building Name,
Area/Street, City, Pincode, Landmark, Latitude, Longitude, Created At
```

### Date-Wise Sales Report CSV
```
Date, Orders, Revenue (₹), Items Sold
```

### Product-Wise Sales Report CSV
```
Product, Quantity Sold, Revenue (₹), Number of Orders
```

## 🎯 Key Features

### Multi-Admin Support
- Add unlimited admin accounts
- Each admin has full dashboard access
- Credentials visible for easy management
- Delete any admin except Super Admin

### Delivery Partner Management
- Add partners directly from admin panel
- No need to edit Google Sheets manually
- Automatic SMS notifications to partners
- Track availability status

### Advanced Sales Analytics
- **Date Range Filtering**: Analyze specific periods
- **Product Performance**: See best-selling items
- **Revenue Tracking**: Total sales and averages
- **Order Insights**: Items sold, order count

### Product Management
- **CRUD Operations**: Create, Read, Update, Delete
- **Category Management**: Organize products
- **Stock Control**: Mark in/out of stock
- **Price Management**: Track purchase and selling prices

## 📱 Mobile Responsive
- All admin features work on mobile
- Tabs optimized for small screens
- Tables scroll horizontally on mobile
- Touch-friendly buttons

## 🔒 Security Features

### Current Implementation
- Username/password authentication
- Multiple admin accounts
- Password visible for recovery
- localStorage storage

### Production Recommendations
⚠️ Before going live:
1. **Encrypt passwords** using bcrypt
2. **Add session management**
3. **Implement JWT tokens**
4. **Add two-factor authentication**
5. **Use secure backend** (not localStorage)
6. **Add audit logs**
7. **Implement role-based access**
8. **Add password change functionality**

## 🚀 Quick Start Guide

### First Time Setup
1. Login as admin (admin/admin123)
2. Add delivery partners in "Delivery" tab
3. Add/edit products in "Products" tab
4. Wait for customer orders in "Orders" tab
5. Analyze sales in "Reports" tab

### Daily Operations
1. **Morning**: Check overnight orders
2. **During Day**: 
   - Mark orders as ready
   - Assign to delivery partners
   - Monitor real-time dashboard
3. **Evening**: 
   - Review sales reports
   - Download daily CSV reports
   - Check customer feedback

## 📊 Reports & Analytics

### Summary Cards
- **Total Revenue**: Sum of all order totals
- **Total Orders**: Count of all orders
- **Avg Order Value**: Revenue ÷ Orders
- **Items Sold**: Total quantity across all orders

### Filtering Options
- **By Date**: Start and end date
- **By Product**: Specific product or all products
- **By Status**: Order status filter
- **Real-time**: Auto-updates every 10 seconds

## 🎨 UI Features
- **Pink/Violet Theme**: Matches brand colors
- **Icon Navigation**: Visual tab indicators
- **Responsive Tables**: Scroll on small screens
- **Loading States**: Shows when fetching data
- **Empty States**: Helpful messages when no data
- **Toast Notifications**: Success/error feedback

## 📞 Support

### Common Tasks

**Add a new admin:**
1. Go to "Admins" tab
2. Click "Add Admin"
3. Fill in details
4. Click "Add Admin"
5. Share credentials securely

**Add delivery partner:**
1. Go to "Delivery" tab
2. Click "Add Partner"
3. Enter name and mobile
4. Click "Add Partner"
5. Partner can login with mobile + "delivery123"

**View sales for specific date:**
1. Go to "Reports" tab
2. Click "Date-Wise Sales"
3. Set start and end date
4. View filtered results
5. Download CSV if needed

**Check product performance:**
1. Go to "Reports" tab
2. Click "Product-Wise Sales"
3. Optionally filter by product
4. See quantity sold and revenue
5. Download CSV for offline analysis

---

**Built for HME's Berrysland 🍓**
*Fresh fruits, powerful admin tools, happy customers!*
