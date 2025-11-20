/**
 * ========================================
 * HME's Berrysland - Google Apps Script
 * WITH RAZORPAY PAYMENT VERIFICATION
 * ========================================
 * 
 * SETUP INSTRUCTIONS:
 * 
 * 1. Open your Google Sheet
 * 2. Click Extensions → Apps Script
 * 3. Copy and paste THIS ENTIRE FILE (replace existing code)
 * 4. Update RAZORPAY_KEY_SECRET below with your actual secret
 * 5. Click "Save" (💾 icon)
 * 6. Click "Deploy" → "Manage deployments"
 * 7. Click Edit (pencil icon) on existing deployment
 * 8. Update version → Click "Deploy"
 * 
 * ========================================
 */

// ⚠️ CRITICAL: Replace with your actual Razorpay secret key
const RAZORPAY_KEY_SECRET = 'K4FkcvVPqbGju1yJbUO7HpBF';

/**
 * Handle POST requests
 */
function doPost(e) {
  try {
    // Parse the request
    var requestData = JSON.parse(e.postData.contents);
    var action = e.parameter.action || requestData.action;
    
    // Handle payment verification (new)
    if (action === 'verifyPayment') {
      return handlePaymentVerification(requestData);
    }
    
    // Existing actions
    var sheetName = requestData.sheetName;
    
    Logger.log('Action: ' + action);
    Logger.log('Sheet: ' + sheetName);
    Logger.log('Data: ' + JSON.stringify(requestData.data));
    
    // Get the sheet
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return createResponse(false, 'Sheet not found: ' + sheetName);
    }
    
    // Handle different actions
    if (action === 'add') {
      return handleAdd(sheet, requestData.data);
    } else if (action === 'getAll') {
      return handleGetAll(sheet);
    } else if (action === 'delete') {
      return handleDelete(sheet, requestData.id);
    } else if (action === 'updateQuantity') {
      return handleUpdateQuantity(sheet, requestData.data);
    } else {
      return createResponse(false, 'Unknown action: ' + action);
    }
    
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return createResponse(false, 'Error: ' + error.toString());
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return createResponse(true, 'Apps Script is running! Time: ' + new Date().toISOString());
}

/**
 * ========================================
 * RAZORPAY PAYMENT VERIFICATION
 * ========================================
 */

/**
 * Verify Razorpay payment signature
 * This MUST be called before accepting a payment
 * 
 * @param {string} orderId - The order ID
 * @param {string} paymentId - The Razorpay payment ID
 * @param {string} signature - The signature to verify
 * @return {boolean} True if signature is valid
 */
function verifyRazorpaySignature(orderId, paymentId, signature) {
  try {
    // Create the message: order_id|payment_id
    var message = orderId + '|' + paymentId;
    
    Logger.log('Verifying signature for: ' + message);
    
    // Compute HMAC SHA256
    var expectedSignature = Utilities.computeHmacSha256Signature(
      message,
      RAZORPAY_KEY_SECRET
    );
    
    // Convert to hex string
    var expectedSignatureHex = expectedSignature
      .reduce(function(str, byte) {
        var hex = (byte & 0xFF).toString(16);
        return str + (hex.length === 1 ? '0' + hex : hex);
      }, '');
    
    Logger.log('Expected signature: ' + expectedSignatureHex);
    Logger.log('Received signature: ' + signature);
    
    // Compare signatures (case-insensitive)
    var isValid = expectedSignatureHex.toLowerCase() === signature.toLowerCase();
    
    Logger.log('Signature valid: ' + isValid);
    
    return isValid;
  } catch (error) {
    Logger.log('Signature verification error: ' + error.toString());
    return false;
  }
}

/**
 * Handle payment verification request
 * 
 * @param {Object} data - The request data containing orderId, paymentId, signature
 * @return {Object} Response with success status
 */
function handlePaymentVerification(data) {
  try {
    var orderId = data.orderId;
    var paymentId = data.paymentId;
    var signature = data.signature;
    
    Logger.log('Payment verification request:');
    Logger.log('Order ID: ' + orderId);
    Logger.log('Payment ID: ' + paymentId);
    Logger.log('Signature: ' + signature);
    
    // Validate input
    if (!orderId || !paymentId || !signature) {
      return createResponse(false, 'Missing required fields: orderId, paymentId, or signature');
    }
    
    // Verify the signature
    var isValid = verifyRazorpaySignature(orderId, paymentId, signature);
    
    if (isValid) {
      Logger.log('✅ Payment verified successfully');
      return createResponse(true, 'Payment verified successfully', {
        orderId: orderId,
        paymentId: paymentId,
        verified: true
      });
    } else {
      Logger.log('❌ Payment verification failed - Invalid signature');
      return createResponse(false, 'Payment verification failed - Invalid signature', {
        orderId: orderId,
        paymentId: paymentId,
        verified: false
      });
    }
    
  } catch (error) {
    Logger.log('Error in handlePaymentVerification: ' + error.toString());
    return createResponse(false, 'Payment verification error: ' + error.toString());
  }
}

/**
 * TEST FUNCTION - Verify Razorpay signature
 * Run this manually to test the verification
 */
function testRazorpayVerification() {
  // Test with sample data
  // Replace these with actual values from a test payment
  var testOrderId = 'ORD-1234567890';
  var testPaymentId = 'pay_test123456789';
  var testSignature = 'generate_this_using_razorpay';
  
  Logger.log('Testing Razorpay verification...');
  
  var result = verifyRazorpaySignature(testOrderId, testPaymentId, testSignature);
  
  if (result) {
    Logger.log('✅ Signature verification: PASSED');
  } else {
    Logger.log('❌ Signature verification: FAILED');
  }
  
  Logger.log('To test with real payment:');
  Logger.log('1. Make a test payment from your app');
  Logger.log('2. Copy the orderId, paymentId, and signature from console');
  Logger.log('3. Replace the values above and run again');
}

/**
 * ========================================
 * EXISTING FUNCTIONS (UNCHANGED)
 * ========================================
 */

/**
 * Add data to sheet
 */
function handleAdd(sheet, data) {
  try {
    // Get headers from first row
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    
    Logger.log('Headers: ' + headers.join(', '));
    
    // Build row array matching headers
    var row = [];
    for (var i = 0; i < headers.length; i++) {
      var header = headers[i];
      
      // Try exact match first
      var value = data[header];
      
      // If not found, try camelCase version
      if (value === undefined || value === null) {
        var camelHeader = toCamelCase(header);
        value = data[camelHeader];
      }
      
      // If still not found, use empty string
      if (value === undefined || value === null) {
        value = '';
      }
      
      // Convert objects/arrays to JSON string
      if (typeof value === 'object' && value !== null) {
        value = JSON.stringify(value);
      }
      
      // Convert to string
      value = String(value);
      
      row.push(value);
    }
    
    Logger.log('Row to add: ' + row.join(' | '));
    
    // Append the row
    sheet.appendRow(row);
    
    Logger.log('✅ Row added successfully');
    
    return createResponse(true, 'Data added successfully');
    
  } catch (error) {
    Logger.log('Error in handleAdd: ' + error.toString());
    return createResponse(false, 'Error adding data: ' + error.toString());
  }
}

/**
 * Get all data from sheet
 */
function handleGetAll(sheet) {
  try {
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var lastRow = sheet.getLastRow();
    
    if (lastRow <= 1) {
      return createResponse(true, 'No data', []);
    }
    
    var data = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
    
    var result = [];
    for (var i = 0; i < data.length; i++) {
      var row = {};
      for (var j = 0; j < headers.length; j++) {
        row[headers[j]] = data[i][j];
      }
      result.push(row);
    }
    
    return createResponse(true, 'Data retrieved', result);
    
  } catch (error) {
    Logger.log('Error in handleGetAll: ' + error.toString());
    return createResponse(false, 'Error getting data: ' + error.toString());
  }
}

/**
 * Delete row by ID
 */
function handleDelete(sheet, id) {
  try {
    var data = sheet.getDataRange().getValues();
    
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        sheet.deleteRow(i + 1);
        return createResponse(true, 'Row deleted');
      }
    }
    
    return createResponse(false, 'ID not found: ' + id);
    
  } catch (error) {
    Logger.log('Error in handleDelete: ' + error.toString());
    return createResponse(false, 'Error deleting: ' + error.toString());
  }
}

/**
 * Update product quantity
 */
function handleUpdateQuantity(sheet, data) {
  try {
    var productId = data.productId;
    var newQuantity = data.newQuantity;
    
    var dataRange = sheet.getDataRange().getValues();
    
    for (var i = 1; i < dataRange.length; i++) {
      if (dataRange[i][0] == productId) {
        // Assuming quantity is in column 8 (index 7)
        sheet.getRange(i + 1, 8).setValue(newQuantity);
        return createResponse(true, 'Quantity updated');
      }
    }
    
    return createResponse(false, 'Product not found: ' + productId);
    
  } catch (error) {
    Logger.log('Error in handleUpdateQuantity: ' + error.toString());
    return createResponse(false, 'Error updating quantity: ' + error.toString());
  }
}

/**
 * Convert header to camelCase
 */
function toCamelCase(str) {
  return str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, function(match, chr) {
      return chr.toUpperCase();
    });
}

/**
 * Create JSON response with CORS headers
 */
function createResponse(success, message, data) {
  var response = {
    success: success,
    message: message
  };
  
  if (data !== undefined) {
    response.data = data;
  }
  
  var output = ContentService.createTextOutput(JSON.stringify(response));
  output.setMimeType(ContentService.MimeType.JSON);
  
  return output;
}

/**
 * TEST FUNCTION - Run this manually to test order creation
 */
function testAddOrder() {
  var testData = {
    orderId: 'TEST-' + Date.now(),
    customerId: 'CUST-001',
    customerName: 'Test Customer',
    customerMobile: '9999999999',
    deliveryAddress: 'Test Address, Test City - 123456',
    items: JSON.stringify([
      { id: '1', name: 'Test Strawberry', quantity: 2, sellingPrice: 100 }
    ]),
    total: 300,
    paymentId: 'pay_test123',
    paymentStatus: 'Razorpay',
    orderStatus: 'Confirmed',
    deliveryPartnerId: '',
    deliveryPartnerName: '',
    deliveryPartnerMobile: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Orders');
  var result = handleAdd(sheet, testData);
  
  Logger.log(result.getContent());
  Logger.log('✅ Check your Orders sheet for the test order!');
}
