# ✅ How to Test Google Apps Script

## 🚨 Understanding the Error

**Error you got:**
```
TypeError: Cannot read properties of undefined (reading 'postData')
```

**Why it happened:**
- You tried to **RUN** the `doPost()` function directly in Apps Script editor
- `doPost()` expects an event object with POST data from HTTP requests
- When you click "Run" in editor, no event object is provided, so `e` is undefined

---

## ✅ Correct Way to Test

### Method 1: Run Setup Function (RECOMMENDED)

1. **Open Apps Script editor**
2. **Select function dropdown** (top of editor)
3. **Choose:** `setupSheets`
4. **Click:** ▶️ Run
5. **Grant permissions** if asked
6. **Check logs:** Click "Execution log" to see results

**Expected output:**
```
✅ Created Customers sheet
✅ Created Products sheet
✅ Created Orders sheet
✅ Created DeliveryPartners sheet
✅ Created Admins sheet
✅ All sheets created/verified!
```

---

### Method 2: Test Sheet Structure

1. **Select function:** `testSheetStructure`
2. **Click:** ▶️ Run
3. **Check logs**

**Expected output:**
```
✅ Customers sheet exists
Headers: ID, Name, Email, Mobile, Password, Address, City, State, Pincode, CreatedAt
✅ Products sheet exists
Headers: ID, Name, Description, PurchasePrice, SellingPrice, ImageURL, Category, AvailableQuantity
✅ Orders sheet exists
✅ DeliveryPartners sheet exists
✅ Password column found at index 3 (column D)
✅ Admins sheet exists
```

---

### Method 3: Test Adding Delivery Partner

1. **Select function:** `testAddDeliveryPartner`
2. **Click:** ▶️ Run
3. **Check logs**

**Expected output:**
```
Testing delivery partner creation...
Test data: {"id":"DEL-TEST-1234567890","name":"Test Partner","mobile":"9999999999","password":"123456","isAvailable":true}
✅ Row appended successfully to DeliveryPartners
Added row: ["DEL-TEST-1234567890","Test Partner","9999999999","123456","true"]
Password in sheet: 123456
✅ PASSWORD STORED CORRECTLY!
```

---

### Method 4: Test Deletion

1. **Select function:** `testDeleteDeliveryPartner`
2. **Click:** ▶️ Run
3. **Check logs**

**Expected output:**
```
1. Adding test partner...
2. Verifying partner was added...
Row count before delete: 5
3. Deleting partner...
✅ Row deleted successfully from DeliveryPartners
4. Verifying partner was deleted...
Row count after delete: 4
✅ DELETION SUCCESSFUL!
```

---

### Method 5: Test Deployment (Visit URL)

After deploying as Web App:

1. **Copy your deployment URL:**
   ```
   https://script.google.com/macros/s/AKfycbxdQ84ANlwdiVeO8MMKdNsak1VT6c2bEzqcDqBPkwV2ZMshtqmH9-g4vJpW94suJ3HuzA/exec
   ```

2. **Open it in your browser**

3. **You should see:**
   ```json
   {
     "success": true,
     "message": "HME Berrysland API is running!",
     "timestamp": "2025-11-16T12:34:56.789Z",
     "tip": "This endpoint accepts POST requests for data operations"
   }
   ```

4. **If you see this ✅** = Deployment is working!

---

## ❌ DO NOT RUN These Functions Directly

These functions will ERROR if you run them in Apps Script editor:

- ❌ `doPost()` - Needs HTTP POST request
- ❌ `doGet()` - Can run, but better to test via browser
- ❌ `handleAdd()` - Called by doPost only
- ❌ `handleDelete()` - Called by doPost only

**Why?** They expect parameters that are only provided when called via HTTP requests.

---

## 🔧 Step-by-Step Testing Process

### Step 1: Setup Sheets
```
Function: setupSheets
Action: Run
Purpose: Create all required sheets with headers
```

### Step 2: Verify Structure
```
Function: testSheetStructure
Action: Run
Purpose: Confirm all sheets exist with correct headers
```

### Step 3: Test Add Function
```
Function: testAddDeliveryPartner
Action: Run
Purpose: Verify data can be written to sheets
```

### Step 4: Test Delete Function
```
Function: testDeleteDeliveryPartner
Action: Run
Purpose: Verify data can be deleted from sheets
```

### Step 5: Deploy
```
Deploy → New deployment → Web app
Execute as: Me
Who has access: Anyone
Click: Deploy
```

### Step 6: Test Deployment
```
1. Copy the Web App URL
2. Open in browser
3. Should see success message
4. Update /lib/constants.ts with URL
```

### Step 7: Test from Admin Dashboard
```
1. Go to Admin Dashboard
2. Click "Connection Test" tab
3. Click "Run All Tests"
4. Should see all ✅ green checkmarks
```

---

## 📋 Function Reference

### Safe to Run Directly:
| Function | Purpose | Safe to Run? |
|----------|---------|--------------|
| `setupSheets()` | Create all sheets | ✅ YES |
| `testSheetStructure()` | Verify sheet structure | ✅ YES |
| `testAddDeliveryPartner()` | Test adding data | ✅ YES |
| `testDeleteDeliveryPartner()` | Test deleting data | ✅ YES |

### Do NOT Run Directly:
| Function | Purpose | Safe to Run? |
|----------|---------|--------------|
| `doPost()` | Handle POST requests | ❌ NO - Needs HTTP POST |
| `doGet()` | Handle GET requests | ⚠️ MAYBE - Better in browser |
| `handleAdd()` | Add data to sheet | ❌ NO - Called by doPost |
| `handleDelete()` | Delete from sheet | ❌ NO - Called by doPost |

---

## 🐛 Troubleshooting

### Error: "Cannot read properties of undefined"
**Solution:** Don't run `doPost()` directly. Use test functions instead.

### Error: "Sheet not found"
**Solution:** Run `setupSheets()` first to create all sheets.

### Error: "Authorization required"
**Solution:** 
1. Click "Review Permissions"
2. Choose your Google account
3. Click "Advanced" → "Go to [Project]"
4. Click "Allow"

### Error: "ID column not found"
**Solution:** Make sure first column header is exactly "ID" (case-sensitive)

---

## ✅ Success Checklist

After testing, you should have:

- [x] All 5 sheets created (Customers, Products, Orders, DeliveryPartners, Admins)
- [x] All sheets have correct headers
- [x] Test partner added successfully
- [x] Test partner deleted successfully
- [x] Script deployed as Web App
- [x] Deployment URL returns success message in browser
- [x] URL updated in `/lib/constants.ts`
- [x] Connection Test in admin dashboard shows all ✅

---

## 🎯 Quick Start Commands

**Copy and paste this into Apps Script editor:**

### First Time Setup:
1. Click function dropdown → Select: `setupSheets`
2. Click ▶️ Run
3. Grant permissions
4. Check logs for ✅

### Verify Everything Works:
1. Select: `testSheetStructure`
2. Click ▶️ Run
3. Select: `testAddDeliveryPartner`
4. Click ▶️ Run
5. Select: `testDeleteDeliveryPartner`
6. Click ▶️ Run

### Deploy:
1. Deploy → New deployment
2. Web app
3. Execute as: Me
4. Access: Anyone
5. Deploy
6. Copy URL

### Final Test:
1. Open URL in browser → Should see success message ✅
2. Update `/lib/constants.ts` with URL
3. Go to Admin Dashboard → Connection Test
4. Click "Run All Tests" → Should see all ✅

---

**That's it!** Now your Apps Script is properly set up and tested. 🚀

**Remember:** You can run `setupSheets()`, `testSheetStructure()`, `testAddDeliveryPartner()`, and `testDeleteDeliveryPartner()` safely. Never run `doPost()` directly!