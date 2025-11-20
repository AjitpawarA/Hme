# 🔐 Login Credentials - HME's Berrysland

## 👥 Customer Portal

### Sign Up (New Users)
1. Click on **Customer** tab
2. Click **Sign Up**
3. Fill in all details:
   - Name
   - Mobile (10 digits)
   - Email
   - Password (minimum 6 characters)
   - Complete delivery address
   - Allow location access
4. Click **Create Account**

### Sign In (Existing Users)
1. Click on **Customer** tab
2. Enter **Mobile Number** and **Password**
3. Click **Sign In**

### Forgot Password
1. Click **Forgot Password** link
2. Enter your registered **Email Address**
3. Password will be sent to your email
4. In demo mode, password is displayed on screen

---

## 👨‍💼 Admin Portal

### Admin Login
1. Click on **Admin** tab
2. Enter credentials **from Google Sheets "Admins" tab**:
   - Default Username: `admin`
   - Default Password: `admin123`
3. Click **Login as Admin**

**Important:** Admin credentials are now stored in Google Sheets, not localStorage!

### Setting Up Admins in Google Sheets

Create an "Admins" sheet with these columns:
```
ID | Name | Username | Password | Mobile | Email | Created At
```

**Sample Admin Entry:**
```
ADMIN-001 | Super Admin | admin | admin123 | 6281392045 | admin@berrysland.com | 2024-01-01T00:00:00.000Z
```

See `GOOGLE_SHEETS_SETUP.md` for complete setup instructions.

### Admin Access
- View all orders with auto-refresh (10 seconds)
- Manage customers (view all details, download CSV)
- Add and manage products
- Mark orders as "Ready"
- Assign delivery partners
- Receive SMS notifications for new orders

---

## 🚚 Delivery Partner Portal

### Delivery Login
1. Click on **Delivery** tab
2. Enter credentials:
   - **Mobile Number**: Any registered partner mobile
   - **Password**: `delivery123`
3. Click **Login as Delivery Partner**

### Setting Up Delivery Partners
Add delivery partners in Google Sheets **DeliveryPartners** sheet:

| ID | Name | Mobile | Is Available |
|----|------|--------|--------------|
| DEL-001 | Rajesh Kumar | 9876543210 | true |
| DEL-002 | Amit Sharma | 9876543211 | true |
| DEL-003 | Priya Reddy | 9876543212 | true |

**Demo Password for All Partners**: `delivery123`

### Delivery Partner Access
- View assigned orders
- Get delivery address with Google Maps directions
- Mark orders as "Picked Up"
- Mark orders as "Delivered"
- Customer receives SMS updates automatically

---

## 🔧 Changing Credentials

### Admin Credentials
**Admins are now stored in Google Sheets!**

To add/modify admins:
1. Go to your Google Sheet
2. Open the "Admins" tab
3. Add/edit rows with admin data
4. Or use the Admin Dashboard → Admins tab → "Add Admin" button

**Sheet Columns:**
- ID (e.g., ADMIN-001)
- Name (Full name)
- Username (lowercase, unique)
- Password (min 6 characters)
- Mobile (optional)
- Email (optional)
- Created At (ISO date format)

### Delivery Partner Passwords
For production, store passwords in Google Sheets **DeliveryPartners** sheet and modify the login logic in `/components/delivery/DeliveryLoginForm.tsx` to verify against sheet data.

---

## 📝 Demo Account for Testing

### Customer
- Create your own account using any mobile/email
- Use test details for quick signup

### Admin
- Username: `admin`
- Password: `admin123`

### Delivery
- Mobile: `9876543210` (or any added in Google Sheets)
- Password: `delivery123`

---

## 🔐 Security Recommendations

⚠️ **Before going live:**

1. **Change Admin Password** immediately
2. **Encrypt Customer Passwords** using bcrypt or similar
3. **Use Environment Variables** for sensitive data
4. **Add Two-Factor Authentication** for admin
5. **Implement Strong Password Policy**
6. **Store Delivery Passwords** securely in database
7. **Add Password Reset** via email verification
8. **Enable HTTPS** on production server
9. **Add Rate Limiting** to prevent brute force
10. **Regular Security Audits**

---

## 📱 Quick Access

### Customer: 
`http://your-app-url/` → Click **Customer** tab

### Admin: 
`http://your-app-url/` → Click **Admin** tab → Login

### Delivery: 
`http://your-app-url/` → Click **Delivery** tab → Login

---

## 🆘 Troubleshooting

**Can't login as Admin?**
- Check username is exactly `admin` (lowercase)
- Check password is exactly `admin123`
- Clear browser cache and try again

**Can't login as Delivery Partner?**
- Ensure mobile number is added in Google Sheets
- Verify DeliveryPartners sheet has correct format
- Default password is `delivery123`

**Forgot Customer Password?**
- Use "Forgot Password" link
- Enter registered email
- Password will be sent to email
- Admin can also view passwords in Customer table

---

Built with 🍓 for HME's Berrysland