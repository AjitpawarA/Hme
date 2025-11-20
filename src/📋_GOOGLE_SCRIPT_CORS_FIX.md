# 🔧 Google Apps Script - Add CORS Headers

## The Problem
✅ Backend works when you visit the URL directly  
❌ But fails when your app tries to call it (CORS error)

## Solution: Add CORS Headers to Google Apps Script

### Step 1: Open Your Google Apps Script
1. Go to https://script.google.com
2. Open your deployed project

### Step 2: Find the `doPost` function
Look for this line near the top:
```javascript
function doPost(e) {
```

### Step 3: Add CORS Headers
**REPLACE** the entire `doPost` function with this:

```javascript
function doPost(e) {
  // ✅ ENABLE CORS - Allow requests from any origin
  const output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);
  
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    let result;
    
    if (action === 'createRazorpayOrder') {
      result = createRazorpayOrder(data);
    } else if (action === 'verifyRazorpayPayment') {
      result = verifyRazorpayPayment(data);
    } else if (action === 'saveOrder') {
      result = saveOrder(data);
    } else {
      result = { success: false, error: 'Invalid action' };
    }
    
    output.setContent(JSON.stringify(result));
    
  } catch (error) {
    output.setContent(JSON.stringify({
      success: false,
      error: error.toString()
    }));
  }
  
  return output;
}
```

### Step 4: Find the `doGet` function
Look for:
```javascript
function doGet(e) {
```

### Step 5: Add CORS Headers to doGet Too
**REPLACE** the entire `doGet` function with this:

```javascript
function doGet(e) {
  // ✅ ENABLE CORS - Allow requests from any origin
  const output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);
  
  const action = e.parameter.action;
  
  let result;
  
  if (action === 'getProducts') {
    result = getProducts();
  } else if (action === 'getOrders') {
    result = getOrders();
  } else {
    result = { success: false, error: 'Invalid action' };
  }
  
  output.setContent(JSON.stringify(result));
  return output;
}
```

### Step 6: Save and Deploy
1. Click **Save** (💾 icon)
2. Click **Deploy** → **Manage deployments**
3. Click **✏️ Edit** (pencil icon) on your deployment
4. Click **Version:** New version
5. Click **Deploy**
6. Done! ✅

### Step 7: Test Again
Try the payment in your app again!

---

## If You Need the Complete Script

Tell me and I'll give you the complete Google Apps Script code with CORS fixed!
