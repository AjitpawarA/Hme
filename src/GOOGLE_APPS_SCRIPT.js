/**
 * ========================================
 * HME's Berrysland - Google Apps Script
 * ========================================
 * 
 * SETUP INSTRUCTIONS:
 * 
 * 1. Open your Google Sheet
 * 2. Click Extensions → Apps Script
 * 3. Delete any existing code
 * 4. Copy and paste THIS ENTIRE FILE
 * 5. Click "Save" (💾 icon)
 * 6. Click "Deploy" → "New deployment"
 * 7. Click gear icon → Select "Web app"
 * 8. Settings:
 *    - Description: "Berrysland API"
 *    - Execute as: ME (your email)
 *    - Who has access: ANYONE ⚠️ IMPORTANT!
 * 9. Click "Deploy"
 * 10. Click "Authorize access"
 * 11. Choose your Google account
 * 12. Click "Advanced" → "Go to [Project] (unsafe)"
 * 13. Click "Allow"
 * 14. Copy the "Web app URL"
 * 15. Paste it in /lib/constants.ts as GOOGLE_APPS_SCRIPT_URL
 * 
 * ========================================
 */

/**
 * Handle POST requests
 */
function doPost(e) {
  try {
    // Parse the request
    var requestData = JSON.parse(e.postData.contents);
    var action = requestData.action;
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
 * TEST FUNCTION - Run this manually to test
 * Instructions:
 * 1. Click on "testAddOrder" in the function dropdown
 * 2. Click "Run"
 * 3. Check the "Execution log" at the bottom
 * 4. Check your Orders sheet - should have a new test row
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
    paymentId: 'COD-' + Date.now(),
    paymentStatus: 'Cash on Delivery',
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
