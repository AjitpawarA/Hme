# Sample Product Data

Use this data to add products through the Admin Dashboard:

## Product 1: Fresh Strawberries (Premium)
- **Product Name**: Fresh Strawberries (Premium)
- **Description**: Sweet and juicy premium strawberries, handpicked daily from local farms
- **Purchase Price**: ₹80
- **Selling Price**: ₹120
- **Image URL**: https://images.unsplash.com/photo-1710528184650-fc75ae862c13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080
- **Category**: Berries
- **In Stock**: ✓ Yes

## Product 2: Organic Blueberries
- **Product Name**: Organic Blueberries
- **Description**: Rich in antioxidants, perfect for smoothies and desserts
- **Purchase Price**: ₹150
- **Selling Price**: ₹220
- **Image URL**: https://images.unsplash.com/photo-1584459853781-6e4ed51deebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080
- **Category**: Berries
- **In Stock**: ✓ Yes

## Product 3: Sweet Oranges (1kg)
- **Product Name**: Sweet Oranges (1kg)
- **Description**: Juicy Valencia oranges, rich in Vitamin C
- **Purchase Price**: ₹40
- **Selling Price**: ₹65
- **Image URL**: https://images.unsplash.com/photo-1637363137053-e48e5ed85cbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080
- **Category**: Citrus
- **In Stock**: ✓ Yes

## Product 4: Alphonso Mangoes
- **Product Name**: Alphonso Mangoes
- **Description**: The king of mangoes, sweet and aromatic
- **Purchase Price**: ₹200
- **Selling Price**: ₹300
- **Image URL**: https://images.unsplash.com/photo-1734163075572-8948e799e42c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080
- **Category**: Tropical
- **In Stock**: ✓ Yes

## Product 5: Seedless Grapes (500g)
- **Product Name**: Seedless Grapes (500g)
- **Description**: Crisp and sweet seedless grapes, perfect snack
- **Purchase Price**: ₹60
- **Selling Price**: ₹90
- **Image URL**: https://images.unsplash.com/photo-1596363505729-4190a9506133?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080
- **Category**: Berries
- **In Stock**: ✓ Yes

---

## How to Add Products

1. Switch to **Admin** tab
2. Go to **Products** section
3. Click **"Add Product"** button
4. Fill in the product details from above
5. Click **"Add Product"** to save

---

## Sample Delivery Partner

Add this to the **DeliveryPartners** sheet in Google Sheets:

| ID | Name | Mobile | Is Available |
|----|------|--------|--------------|
| DEL-001 | Rajesh Kumar | 9876543210 | true |
| DEL-002 | Amit Sharma | 9876543211 | true |
| DEL-003 | Priya Reddy | 9876543212 | true |

---

## Sample Admin Accounts

Add this to the **Admins** sheet in Google Sheets:

| ID | Name | Username | Password | Mobile | Email | Created At |
|----|------|----------|----------|--------|-------|------------|
| ADMIN-001 | Super Admin | admin | admin123 | 6281392045 | admin@berrysland.com | 2024-01-01T00:00:00.000Z |
| ADMIN-002 | Manager | manager | manager123 | 9876543213 | manager@berrysland.com | 2024-01-01T00:00:00.000Z |

**Important:** Make sure to create an "Admins" sheet in your Google Sheets with these exact column headers:
- ID
- Name
- Username
- Password
- Mobile
- Email
- Created At

---

## Test Mobile Numbers (for development)

Use these numbers for testing OTP flow:
- Your own mobile number (to receive real SMS)
- Admin mobile: 6281392045

---

## Razorpay Test Cards

For testing payments in Test Mode:

### Successful Payment
- Card Number: 4111 1111 1111 1111
- CVV: Any 3 digits
- Expiry: Any future date
- Name: Any name

### Failed Payment
- Card Number: 4000 0000 0000 0002
- CVV: Any 3 digits
- Expiry: Any future date
- Name: Any name

---

## Test Order Flow

1. **Customer**: Login with mobile → Complete signup
2. **Customer**: Add products to cart
3. **Customer**: Checkout and pay via Razorpay
4. **Admin**: Receives SMS notification
5. **Admin**: Views order in dashboard
6. **Admin**: Marks order as "Ready"
7. **Customer**: Receives SMS "Order Ready"
8. **Admin**: Assigns delivery partner
9. **Delivery Partner**: Receives SMS with delivery details
10. **Customer**: Receives SMS "Order Dispatched"
11. **Delivery Partner**: Marks as "Picked Up"
12. **Customer**: Receives SMS "Order Picked Up"
13. **Delivery Partner**: Marks as "Delivered"
14. **Customer**: Receives SMS "Order Delivered"

---

Happy testing! 🍓