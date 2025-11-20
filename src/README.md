# 🍓 HME's Berrysland - Fresh Fruits Delivery Platform

A complete fruit selling e-commerce application with email/password authentication, real-time order management, SMS notifications, and integrated payment gateway.

## ✨ Features

### 🛒 Customer Features
- **Email/Password Authentication** with Sign Up, Sign In, and Forgot Password
- **Detailed Address Collection** including name, mobile, email, door number, building, street, city, pincode, landmark
- **GPS Location Capture** for accurate delivery
- **Product Browsing** with category filters (Berries, Tropical, Exotic)
- **Shopping Cart** management with quantity controls
- **UPI Payment** via Razorpay (No COD)
- **Real-time SMS Updates** at every order stage

### 👨‍💼 Admin Features
- **Auto-refreshing Dashboard** (10-second intervals)
- **Instant Order Notifications** (Web + SMS to 6281392045)
- **Customer Management** with downloadable CSV including passwords
- **Product Management** with CRUD operations
- **Order Status Updates** (Mark as Ready)
- **Delivery Partner Assignment**

### 🚚 Delivery Partner Features
- **Order Assignment Notifications** via SMS
- **Delivery Address** with Google Maps integration
- **Order Pickup** tracking
- **Delivery Confirmation** with customer notifications

## 🍓 Pre-loaded Fruits

The application comes with 6 delicious fruits:

1. **Fresh Strawberries (Premium)** - ₹120
2. **Organic Blueberries** - ₹220
3. **Fresh Blackberries** - ₹180
4. **Exotic Starfruit** - ₹140
5. **Pineberry (White Strawberry)** - ₹300
6. **Artocarpus Hirsutus (Wild Jack)** - ₹160

## 🎨 Design

- **Brand**: HME's Berrysland 🍓
- **Theme**: Pink & Violet gradient
- **Colors**: 
  - Primary: #d946a6 (Pink)
  - Secondary: #f0abfc (Light Violet)
  - Accent: #e879f9 (Violet)
- **Responsive**: Mobile-first design

## 🔐 Login Credentials

### Customer Login
- Sign up with email and password
- Sign in with mobile number and password
- Forgot password via email recovery

### Admin Login
- **Username**: `admin`
- **Password**: `admin123`
- Access to dashboard, customer management, orders, and products

### Delivery Partner Login
- **Mobile**: Any registered delivery partner mobile
- **Password**: `delivery123` (for all partners in demo)
- Add delivery partners in Google Sheets DeliveryPartners sheet

## 🚀 Quick Start

### 1. Google Sheets Setup
1. Open your Google Sheet (ID: `1Fbb7jHGBDYULnJ_8N7OPO9zZG4fC77ISfec9SPjWbB0`)
2. Create sheets: Customers, Products, Orders, DeliveryPartners, OrderUpdates
3. Deploy Apps Script as Web App
4. Update `GOOGLE_APPS_SCRIPT_URL` in `/lib/constants.ts`

**Detailed instructions**: See [SETUP_GUIDE.md](./SETUP_GUIDE.md)

### 2. Authentication System

**Sign Up Flow:**
- Customer enters: Name, Mobile, Email, Password
- Address details: Door No, Building Name, Area/Street, City, Pincode, Landmark
- GPS location is captured automatically
- All data saved to Google Sheets

**Sign In Flow:**
- Login with Mobile Number and Password
- Credentials verified against Google Sheets data

**Forgot Password:**
- Enter registered email address
- Password is sent to email (simulated in demo mode)
- In production, integrate with email service (SendGrid, Mailgun, etc.)

### 3. Razorpay Payment
1. Get your Razorpay Key ID from [Razorpay Dashboard](https://razorpay.com/)
2. Update `RAZORPAY_KEY_ID` in `/lib/constants.ts`
3. Use test cards for development

### 4. Initial Products
The app comes with 6 pre-loaded fruits. You can add more via Admin Panel.

## 📱 User Flows

### Customer Journey
```
Sign Up/Sign In → Browse Fruits → Add to Cart → 
Checkout → Pay via Razorpay → Order Confirmed → 
SMS Updates → Order Delivered
```

### Admin Journey
```
View Dashboard → Receive Order Notification (SMS) → 
View Customer Details → Mark Order Ready → 
Assign Delivery Partner → Track Delivery
```

### Delivery Partner Journey
```
Receive SMS Assignment → View Order Details → 
Get Directions (Google Maps) → Mark Picked Up → 
Deliver Order → Mark Delivered
```

## 📲 SMS Notification Flow

| Event | Customer SMS | Admin SMS | Delivery Partner SMS |
|-------|-------------|-----------|---------------------|
| Order Placed | ✓ Confirmation | ✓ New Order Alert | - |
| Order Ready | ✓ Ready Notification | - | - |
| Partner Assigned | ✓ Dispatched | - | ✓ Delivery Assignment |
| Order Picked Up | ✓ Pickup Update | - | - |
| Order Delivered | ✓ Delivery Confirmation | - | - |

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS (Pink/Violet theme)
- **UI Components**: Shadcn/ui
- **Database**: Google Sheets
- **SMS**: Infobip API
- **Payment**: Razorpay
- **Maps**: Google Maps
- **Authentication**: Email/Password (stored in Google Sheets)

## 📂 Project Structure

```
/
├── components/
│   ├── auth/
│   │   ├── SignInForm.tsx           # Login form
│   │   ├── SignupForm.tsx           # Registration form
│   │   └── ForgotPasswordForm.tsx   # Password recovery
│   ├── customer/
│   │   ├── ProductCard.tsx          # Product display
│   │   ├── CartDrawer.tsx           # Shopping cart
│   │   └── CheckoutPage.tsx         # Payment page
│   ├── admin/
│   │   ├── AdminDashboard.tsx       # Main admin panel
│   │   ├── OrdersTable.tsx          # Order management
│   │   ├── CustomersTable.tsx       # Customer list with CSV download
│   │   └── ProductsManager.tsx      # Product CRUD
│   └── delivery/
│       └── DeliveryPanel.tsx        # Delivery partner UI
├── lib/
│   ├── types.ts                     # TypeScript interfaces
│   ├── constants.ts                 # Config values
│   ├── infobip.ts                   # SMS functions
│   ├── googleSheets.ts              # Sheet operations
│   ├── storage.ts                   # Local storage
│   ├── email.ts                     # Email service
│   └── initialProducts.ts           # Pre-loaded fruits
├── App.tsx                          # Main app component
└── styles/globals.css               # Pink/Violet theme
```

## 🔧 Configuration

### Customer Data Fields
All fields captured during signup:
- Name
- Mobile Number (10 digits)
- Email Address
- Password (min 6 characters)
- Door Number
- Building Name
- Area/Street
- City
- Pincode (6 digits)
- Landmark (optional)
- GPS Location (Latitude/Longitude)

### Admin Features
- Download all customer data as CSV
- View customer passwords (for password recovery)
- Real-time dashboard auto-refresh
- SMS notifications for new orders

## 🧪 Testing

### Test Accounts
Create a test account by signing up with any email/mobile.

### Test Payment (Razorpay Test Cards)
- **Success**: 4111 1111 1111 1111
- **Failed**: 4000 0000 0000 0002
- CVV: Any 3 digits
- Expiry: Any future date

### Test SMS
Configure Infobip account and ensure it has credits.

## 📊 Data Storage (Google Sheets)

| Sheet Name | Purpose | Fields |
|------------|---------|--------|
| Customers | User profiles | ID, Name, Mobile, Email, Password, Address, Location |
| Products | Product catalog | ID, Name, Description, Prices, Image URL, Category |
| Orders | Order history | Order details, Payment info, Status |
| DeliveryPartners | Delivery partners | ID, Name, Mobile, Availability |
| OrderUpdates | Status tracking | Order ID, Status, Partner, Timestamp |

## 🔐 Security Notes

⚠️ **For Production**:
- **Encrypt passwords** before storing (use bcrypt or similar)
- **Add authentication** for Admin/Delivery panels
- **Use environment variables** for API keys
- **Enable HTTPS**
- **Implement rate limiting**
- **Add input validation**
- **Use secure email service** for password recovery
- **Add CORS protection**

## 📱 Responsive Design

- ✓ Mobile-first approach
- ✓ Tablet optimized
- ✓ Desktop friendly
- ✓ Touch-friendly buttons
- ✓ Readable fonts

## 🎨 Fruits Included

1. 🍓 **Strawberries** - Premium quality
2. 🫐 **Blueberries** - Organic
3. ⚫ **Blackberries** - Fresh
4. ⭐ **Starfruit** - Exotic
5. 🤍 **Pineberry** - Rare white strawberry
6. 🌳 **Artocarpus Hirsutus** - Wild jackfruit

## 📝 Key Differences from OTP Version

✅ **Email/Password Authentication** instead of OTP
✅ **Forgot Password** feature with email recovery
✅ **All customer details** captured in signup (no separate step)
✅ **Password stored** in Google Sheets for admin access
✅ **Downloadable CSV** includes passwords for customer support

## 📞 Support

For setup help, see:
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete setup instructions
- [SAMPLE_DATA.md](./SAMPLE_DATA.md) - Sample products and test data

---

Built with ❤️ for HME's Berrysland 🍓

**Fresh Fruits. Happy Customers. Delivered with Love!**