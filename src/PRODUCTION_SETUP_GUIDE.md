# 🎯 PRODUCTION SETUP GUIDE - Quick Start

## 🚀 5-Minute Setup for Going Live

### **Step 1: Google Sheets (2 minutes)**

1. **Create new Google Sheet**: "HME Berrysland Database"
2. **Create 5 sheets** with these exact names:
   - `Customers`
   - `Products` 
   - `Orders`
   - `DeliveryPartners`
   - `Admins`

3. **Copy headers** from `SAMPLE_DATA.md` to each sheet (Row 1)
4. **Add sample products** from `SAMPLE_DATA.md`
5. **Add admin account**:
   ```
   ADMIN-001 | HME Admin | admin | admin123 | 6281392045 | admin@berrysland.com | 2024-01-01T00:00:00Z
   ```

6. **Share sheet**:
   - Click "Share" → Anyone with link can **view**
   - Copy Sheet ID from URL: `docs.google.com/spreadsheets/d/[THIS_IS_THE_ID]/edit`

---

### **Step 2: Google Apps Script (2 minutes)**

1. In your sheet: **Extensions** → **Apps Script**
2. **Delete** existing code
3. **Copy entire script** from `INVENTORY_MANAGEMENT_UPDATE.md`
4. **Save** (Ctrl+S or disk icon)
5. **Deploy**:
   - Click "Deploy" → "New deployment"
   - Type: **Web app**
   - Description: "HME Berrysland API"
   - Execute as: **Me (your@email.com)**
   - Who has access: **Anyone**
   - Click **Deploy**
   - **Authorize** (allow permissions)
   - **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/...../exec`)

---

### **Step 3: Update Your App (1 minute)**

Open `/lib/constants.ts` and update:

```typescript
// ⚠️ REPLACE THESE WITH YOUR ACTUAL VALUES

// Google Sheets
export const GOOGLE_APPS_SCRIPT_URL = 'PASTE_YOUR_APPS_SCRIPT_URL_HERE';
export const SHEET_ID = 'PASTE_YOUR_SHEET_ID_HERE';

// Razorpay (Get from: https://dashboard.razorpay.com/app/keys)
export const RAZORPAY_KEY_ID = 'rzp_test_YOUR_KEY_HERE';

// Infobip SMS (Get from: https://portal.infobip.com/)
export const INFOBIP_API_KEY = 'YOUR_INFOBIP_API_KEY_HERE';
export const INFOBIP_BASE_URL = 'YOUR_INFOBIP_BASE_URL_HERE';

// ✅ Already configured
export const ADMIN_MOBILE = '6281392045';
export const APP_NAME = "HME's Berrysland";
export const DASHBOARD_REFRESH_INTERVAL = 10000; // 10 seconds
```

---

## 🔑 Getting API Keys

### **Razorpay (for UPI payments)**

1. Visit: https://razorpay.com/
2. **Sign Up** / Login
3. Go to **Settings** → **API Keys**
4. Click **Generate Test Key** (for testing)
5. Copy **Key ID** (starts with `rzp_test_`)
6. For production: Generate **Live Key** (starts with `rzp_live_`)

**Test Mode vs Live Mode:**
- Test: Use `rzp_test_` key for testing (no real money)
- Live: Use `rzp_live_` key for real transactions

### **Infobip (for SMS notifications)**

1. Visit: https://www.infobip.com/
2. **Sign Up** (free trial available)
3. Go to **Developers** → **API Keys**
4. Create new API key
5. Copy:
   - **API Key** (long alphanumeric string)
   - **Base URL** (e.g., `https://api.infobip.com` or regional URL)

**SMS Credits:**
- Trial: 50-100 free SMS
- Production: Purchase credits as needed

---

## ✅ Testing Your Setup

### **1. Test Google Sheets Connection**

1. Login as admin: `admin` / `admin123`
2. Go to **Test** tab
3. Click all test buttons:
   - ✅ Test Google Sheets (should show "Connected")
   - ✅ Test SMS (should send test SMS)
   - ✅ Test Add Product (should add to sheet)

### **2. Test Customer Flow**

1. **Go to homepage** (`/`)
2. Click **"Shop Now"**
3. Click **"Create Account"**
4. Fill in details:
   ```
   Name: Test Customer
   Mobile: 9876543210
   Email: test@example.com
   Password: test123
   Address: Complete address fields
   ```
5. **Sign up** → Should see products
6. **Add to cart** → Should see cart icon with count
7. **Checkout** → Should see Razorpay payment

### **3. Test Admin Flow**

1. Go to `/admin-portal/login`
2. Login: `admin` / `admin123`
3. **Orders tab**: Should see orders (empty initially)
4. **Products tab**: Add a product
5. **Check Google Sheet**: Product should appear
6. Place order as customer
7. **Check Orders tab**: Order should appear
8. **Check Product quantity**: Should decrease

---

## 🎨 Customization Options

### **Change Branding**

Edit `/lib/constants.ts`:
```typescript
export const APP_NAME = "Your Shop Name"; // Change this
```

Edit `/pages/HomePage.tsx`:
- Line 24-25: Update logo and name
- Line 50-51: Update heading
- Line 55-62: Update description

### **Change Colors**

Edit `/styles/globals.css`:
```css
:root {
  --primary: 330 81% 60%;  /* Pink */
  --accent: 280 65% 60%;   /* Purple */
  /* Change these values */
}
```

### **Change Admin Mobile**

Edit `/lib/constants.ts`:
```typescript
export const ADMIN_MOBILE = 'YOUR_MOBILE_NUMBER'; // Format: 6281392045 (no +91)
```

### **Add More Products**

Use Admin Portal:
1. Login as admin
2. Go to **Products** tab
3. Click **Add Product**
4. Fill in:
   - Product Name
   - Description
   - Purchase Price (your cost)
   - Selling Price (customer pays)
   - Image URL (use Unsplash or your own)
   - Category (Berries, Tropical, etc.)
   - Quantity (stock count)

---

## 📱 URLs Structure

Your app has these routes:

```
/                           → Landing page (public)
/customer-portal/login      → Customer login/signup
/admin-portal/login         → Admin login
/delivery-portal/login      → Delivery partner login
```

**All other routes redirect to homepage**

---

## 🔒 Security Notes

### **For Production:**

1. **Change Default Admin Password:**
   - Login as admin
   - Go to **Admins** tab
   - Change password from `admin123` to strong password

2. **Use Live API Keys:**
   - Razorpay: Switch to `rzp_live_` key
   - Infobip: Use production credits

3. **Secure Google Sheet:**
   - Sheet must be **"Anyone with link can VIEW"**
   - Apps Script handles all writes
   - Never expose write access

4. **Environment Variables (Optional):**
   Create `.env.local`:
   ```
   VITE_GOOGLE_APPS_SCRIPT_URL=your_url
   VITE_SHEET_ID=your_id
   VITE_RAZORPAY_KEY_ID=your_key
   VITE_INFOBIP_API_KEY=your_key
   VITE_INFOBIP_BASE_URL=your_url
   ```

---

## 🐛 Common Issues & Fixes

### **Issue 1: "Products not loading"**
**Fix:**
- Check Google Sheet is public (Anyone with link can view)
- Check Sheet ID in constants.ts
- Test connection in Admin → Test tab

### **Issue 2: "Can't add products"**
**Fix:**
- Check Apps Script is deployed
- Check URL is correct in constants.ts
- Check Apps Script has "Anyone" access

### **Issue 3: "SMS not sending"**
**Fix:**
- Check Infobip API key is correct
- Check you have SMS credits
- Check mobile number format (no +91, just digits)

### **Issue 4: "Payment not working"**
**Fix:**
- Check Razorpay key is correct
- Use test key (rzp_test_) for testing
- Check key matches test/live mode

### **Issue 5: "Stock not decreasing"**
**Fix:**
- Check Apps Script has updateQuantity function
- Redeploy Apps Script
- Check Products sheet has "Quantity" column (not "In Stock")

---

## 📊 Monitoring & Analytics

### **Track Orders:**
- Google Sheet "Orders" tab
- Admin Dashboard "Orders" tab
- SMS notifications to admin mobile

### **Track Inventory:**
- Google Sheet "Products" tab
- Admin Dashboard "Products" tab
- Automatic updates on each order

### **Track Customers:**
- Google Sheet "Customers" tab
- Admin Dashboard "Customers" tab
- Export to CSV

### **Sales Reports:**
- Admin Dashboard "Reports" tab
- Revenue by period
- Top products
- Order statistics

---

## 🚀 Deployment Platforms

### **Recommended: Vercel (Free)**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Custom domain (optional)
vercel domains add yourdomain.com
```

### **Alternative: Netlify (Free)**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist

# Custom domain
netlify domains:add yourdomain.com
```

### **Alternative: Figma Make (Built-in)**

Your app is already hosted! Just:
1. Update constants.ts with API keys
2. Test functionality
3. Share the URL

---

## 📝 Pre-Launch Checklist

- [ ] Google Sheet created with all 5 sheets
- [ ] Sample products added (at least 3-5)
- [ ] Admin account created
- [ ] Apps Script deployed
- [ ] Apps Script URL updated in constants.ts
- [ ] Sheet ID updated in constants.ts
- [ ] Razorpay key added (test or live)
- [ ] Infobip API configured
- [ ] Admin mobile number set to 6281392045
- [ ] Tested admin login
- [ ] Tested adding product
- [ ] Tested customer signup
- [ ] Tested browsing products
- [ ] Tested add to cart
- [ ] Tested checkout flow
- [ ] Tested SMS notifications
- [ ] Tested stock deduction
- [ ] Added delivery partner (optional)
- [ ] Tested connection in Test tab
- [ ] Changed default admin password
- [ ] App deployed to hosting platform

---

## 🎉 You're Live!

**Share these URLs with your users:**

**Customers:** `https://your-domain.com/`  
**Admin:** `https://your-domain.com/admin-portal/login`  
**Delivery:** `https://your-domain.com/delivery-portal/login`

**Default Admin Login:**
- Username: `admin`
- Password: `admin123`
- **⚠️ Change this immediately!**

---

## 📞 Support

**Issues?** Check these files:
1. `DEPLOYMENT_FINAL_CHECKLIST.md` - Complete checklist
2. `TROUBLESHOOTING_DATA_STORAGE.md` - Connection problems
3. `INVENTORY_MANAGEMENT_UPDATE.md` - Stock system
4. `SAMPLE_DATA.md` - Sample data format

**WhatsApp Support:** Click the green button on homepage

---

**🍓 Happy Selling with HME's Berrysland! 🚀**
