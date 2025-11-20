# ✅ Test Mode - Complete Testing Guide

## 🧪 TEST MODE IS NOW ENABLED

Your application is running in **TEST MODE**. This means:
- ✅ All payments are **simulated** - no real money is charged
- ✅ No need for Google Apps Script deployment
- ✅ No need for real Razorpay account
- ✅ Perfect for testing the complete user flow

---

## 🎯 How to Test Your Application

### Step 1: Customer Registration & Shopping
1. **Go to the application**
2. **Click "Customer Login"** on the homepage
3. **Register as a new customer** with these test details:
   ```
   Name: Test Customer
   Mobile: 9876543210
   Email: test@example.com
   Door No: 123
   Building: Test Apartment
   Area/Street: MG Road
   City: Bangalore
   Pincode: 560001
   Landmark: Near Bus Stop
   Password: test123
   ```
4. **Login** with the mobile and password
5. **Add products to cart** (strawberry, blueberry, etc.)
6. **Proceed to checkout**

---

### Step 2: Test Online Payment (Razorpay - Simulated)

1. On checkout page, you'll see a **yellow banner**: 🧪 TEST MODE
2. **Select "Pay Online"** payment method
3. **Click "Pay Now"**
4. **Watch the console** (Press F12 → Console tab)
5. You'll see:
   ```
   🧪 TEST MODE ENABLED - Simulating payment
   💰 Simulated Payment Details: {...}
   ```
6. Wait **2 seconds** (simulating payment processing)
7. You'll see:
   ```
   ✅ TEST MODE: Payment simulated successfully
   Payment ID: pay_test_...
   ```
8. **Order placed successfully!** 🎉

The order will appear in:
- ✅ Admin Dashboard
- ✅ Delivery Partner Panel

---

### Step 3: Test Cash on Delivery

1. Go to checkout page
2. **Select "Cash on Delivery"** payment method
3. **Click "Place Order"**
4. Order placed instantly!
5. Payment ID will be `COD-...`

---

### Step 4: Test Admin Dashboard

1. **Logout** from customer account
2. **Click "Admin Login"** on homepage
3. **Login** with:
   ```
   Mobile: 8885734723
   Password: admin123
   ```
4. You'll see:
   - All orders (including your test order)
   - Real-time updates
   - Customer details
   - Order status

5. **Test order status changes:**
   - Click on any order
   - Change status: Pending → Confirmed → Shipped → Delivered
   - Watch how it updates in real-time

---

### Step 5: Test Delivery Partner Panel

1. **Logout** from admin
2. **Click "Delivery Partner Login"**
3. **Register as delivery partner** with:
   ```
   Name: Test Delivery
   Mobile: 9988776655
   Email: delivery@example.com
   Password: delivery123
   Vehicle Number: KA01AB1234
   License Number: DL123456
   ```
4. **Login** with mobile and password
5. You'll see:
   - Orders assigned to you
   - Google Maps integration
   - Real-time order updates

---

## 📊 What You Can Test

### ✅ Customer Features
- [x] Registration & Login
- [x] Browse products
- [x] Add to cart
- [x] Checkout process
- [x] Online payment (simulated)
- [x] Cash on Delivery
- [x] Order tracking
- [x] Order history

### ✅ Admin Features
- [x] View all orders
- [x] View customer details
- [x] Download CSV reports
- [x] Manage products
- [x] Change order status
- [x] Real-time dashboard updates

### ✅ Delivery Partner Features
- [x] View assigned orders
- [x] Update delivery status
- [x] Google Maps navigation
- [x] Real-time updates

---

## 🔍 Console Logs to Watch For

When testing payment, open console (F12) and look for:

### Successful Payment Flow:
```
🔵 RAZORPAY PAYMENT INITIATED
Order ID: ORD-1234567890
Customer: Test Customer
Amount: 350
🧪 TEST MODE ENABLED - Simulating payment
💰 Simulated Payment Details: {...}
✅ TEST MODE: Payment simulated successfully
Payment ID: pay_test_1234567890
✅ Payment successful: {...}
```

### Cash on Delivery Flow:
```
Order placed successfully! Pay cash on delivery.
```

---

## 🎨 Visual Indicators

### Test Mode Banner
You'll see a **yellow banner** at checkout:
```
🧪 TEST MODE ENABLED
Payments are simulated. No real money will be charged.
```

This confirms you're in test mode!

---

## 🚀 How to Switch to Production

When you're ready to go live with real payments:

### Step 1: Turn Off Test Mode
Open `/lib/constants.ts` and change:
```typescript
export const ENABLE_TEST_MODE = false; // 🚀 PRODUCTION MODE
```

### Step 2: Deploy Google Apps Script
1. Copy code from `/📋_RAZORPAY_GOOGLE_APPS_SCRIPT.js`
2. Go to Google Apps Script: https://script.google.com
3. Create new project
4. Paste the code
5. Add your Razorpay `key_secret` in the script
6. Deploy as Web App

### Step 3: Update Google Apps Script URL
Update the URL in `/lib/constants.ts`:
```typescript
export const GOOGLE_APPS_SCRIPT_URL = 'your_deployed_url_here';
```

### Step 4: Test with Real Razorpay Test Mode
Before going fully live:
1. Use Razorpay test key: `rzp_test_...`
2. Test with test cards
3. Verify payments in Razorpay dashboard

### Step 5: Go Live
1. Switch to live key: `rzp_live_...` (already configured)
2. Test thoroughly
3. Launch! 🎉

---

## 🧪 Test Scenarios

Try these scenarios:

### Scenario 1: Multiple Items
- Add 3 strawberry, 2 blueberry
- Check cart total
- Complete payment
- Verify order in admin

### Scenario 2: Status Updates
- Place order as customer
- Login as admin
- Change order status
- Check real-time updates

### Scenario 3: Payment Methods
- Test online payment
- Test cash on delivery
- Compare order IDs format

### Scenario 4: Error Handling
- Try empty cart checkout
- Try invalid payment
- Check error messages

---

## 📱 Mobile Testing

Test on mobile:
1. Open app on mobile browser
2. Test responsive design
3. Test touch interactions
4. Test all user flows

---

## 🎯 Expected Results

After testing, you should see:

✅ **Customer can:**
- Register and login
- Shop and add to cart
- Choose payment method
- Complete order
- See order confirmation

✅ **Admin can:**
- See all orders in real-time
- View customer details
- Change order status
- Download reports

✅ **Delivery Partner can:**
- See assigned orders
- Update delivery status
- Use Google Maps

✅ **System shows:**
- Real-time updates
- Correct calculations
- Proper status flow
- SMS notifications (if configured)

---

## 🐛 If Something Doesn't Work

### Issue: Yellow banner doesn't show
**Fix:** Hard refresh (Ctrl + Shift + R)

### Issue: Payment doesn't complete
**Check:** 
- Console for errors (F12)
- Is ENABLE_TEST_MODE = true?
- Hard refresh page

### Issue: Orders don't appear in admin
**Check:**
- Is Google Sheets API working?
- Check SHEET_ID in constants.ts
- Check network tab for API calls

---

## 📝 Test Checklist

- [ ] Customer registration works
- [ ] Customer login works
- [ ] Product browsing works
- [ ] Add to cart works
- [ ] Checkout flow works
- [ ] Online payment (test mode) works
- [ ] Cash on Delivery works
- [ ] Order appears in admin dashboard
- [ ] Admin can change order status
- [ ] Delivery partner can see orders
- [ ] Real-time updates work
- [ ] Mobile responsive design works

---

## 🎉 Ready to Test!

**Your test mode is active. Start testing now!**

1. Open the application
2. Register as customer
3. Add products to cart
4. Test payment flow
5. Check admin dashboard
6. Test delivery partner panel

**Everything works without real payments or backend setup!** 🧪✨

---

## 💡 Pro Tips

1. **Use different mobile numbers** for different test accounts
2. **Open multiple browser tabs** to test different user roles simultaneously
3. **Watch the console** for detailed logs
4. **Test both payment methods** to see the difference
5. **Try edge cases** like empty cart, large quantities, etc.

---

## 📞 Need Help?

If you encounter any issues:
1. Check the console (F12) for errors
2. Read the error message carefully
3. Check if test mode is enabled
4. Hard refresh the page (Ctrl + Shift + R)

**Happy Testing! 🚀**
