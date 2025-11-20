/**
 * ============================================================
 * HME'S BERRYSLAND - GOOGLE APPS SCRIPT BACKEND
 * ============================================================
 * 
 * This script handles all backend operations for the e-commerce app
 * including: Add Product, Delete Product, Add Order, etc.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet
 * 2. Extensions → Apps Script
 * 3. Delete any existing code
 * 4. Paste this ENTIRE code
 * 5. Save (Ctrl+S)
 * 6. Deploy → New deployment
 * 7. Type: Web app
 * 8. Execute as: Me
 * 9. Who has access: Anyone
 * 10. Click Deploy
 * 11. Copy the web app URL
 * 12. Paste URL in /lib/constants.ts as GOOGLE_APPS_SCRIPT_URL
 * 
 * ============================================================
 */

/**
 * Handle all POST requests (Add, Delete, Update operations)
 */
function doPost(e) {
  try {
    // Parse incoming data
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    Logger.log('=== RECEIVED REQUEST ===');
    Logger.log('Action: ' + action);
    Logger.log('Data: ' + JSON.stringify(data));
    
    // Route to appropriate handler
    if (action === 'addProduct') {
      return handleAddProduct(data);
    } else if (action === 'delete') {
      return handleDelete(data);
    } else if (action === 'add') {
      return handleAdd(data);
    } else if (action === 'updateQuantity') {
      return handleUpdateQuantity(data);
    } else {
      return createResponse(false, 'Unknown action: ' + action);
    }
    
  } catch (error) {
    Logger.log('ERROR in doPost: ' + error.toString());
    return createResponse(false, 'Error: ' + error.toString());
  }
}

/**
 * Handle all GET requests (Fetch operations)
 */
function doGet(e) {
  try {
    const action = e.parameter.action;
    
    Logger.log('=== RECEIVED GET REQUEST ===');
    Logger.log('Action: ' + action);
    
    if (action === 'getProducts') {
      return handleGetProducts();
    } else {
      return createResponse(false, 'Unknown action: ' + action);
    }
    
  } catch (error) {
    Logger.log('ERROR in doGet: ' + error.toString());
    return createResponse(false, 'Error: ' + error.toString());
  }
}

/**
 * ============================================================
 * ADD PRODUCT HANDLER
 * ============================================================
 */
function handleAddProduct(data) {
  try {
    Logger.log('=== ADDING PRODUCT ===');
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Products');
    
    if (!sheet) {
      Logger.log('ERROR: Products sheet not found!');
      return createResponse(false, 'Products sheet not found');
    }
    
    // Prepare row data: Product ID, Name, Price, Unit, Category, Image, Stock, Active
    const rowData = [
      data.id || '',
      data.name || '',
      data.price || 0,
      data.unit || '',
      data.category || '',
      data.image || '',
      data.stock || 0,
      'TRUE'  // Active by default
    ];
    
    Logger.log('Row Data: ' + JSON.stringify(rowData));
    
    // Append to sheet
    sheet.appendRow(rowData);
    
    Logger.log('✅ Product added successfully: ' + data.id);
    
    return createResponse(true, 'Product added successfully', { productId: data.id });
    
  } catch (error) {
    Logger.log('ERROR in handleAddProduct: ' + error.toString());
    return createResponse(false, 'Error adding product: ' + error.toString());
  }
}

/**
 * ============================================================
 * DELETE HANDLER (For Products, Orders, etc.)
 * ============================================================
 */
function handleDelete(data) {
  try {
    Logger.log('=== DELETE OPERATION ===');
    Logger.log('Sheet Name: ' + data.sheetName);
    Logger.log('ID to Delete: ' + data.id);
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(data.sheetName);
    
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + data.sheetName);
      return createResponse(false, 'Sheet not found: ' + data.sheetName);
    }
    
    // Get all data
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    Logger.log('Total rows in sheet: ' + values.length);
    
    // Find and delete the row with matching ID (Column A)
    let deleted = false;
    
    for (let i = values.length - 1; i >= 1; i--) {  // Start from bottom, skip header
      const rowId = values[i][0].toString();  // Column A = ID
      
      if (rowId === data.id) {
        Logger.log('Found matching row at index: ' + i + ' (row number: ' + (i + 1) + ')');
        Logger.log('Row data: ' + JSON.stringify(values[i]));
        
        // Delete the row (i+1 because sheet rows are 1-indexed)
        sheet.deleteRow(i + 1);
        
        Logger.log('✅ Row deleted successfully!');
        deleted = true;
        break;
      }
    }
    
    if (deleted) {
      return createResponse(true, 'Deleted successfully', { id: data.id });
    } else {
      Logger.log('⚠️ ID not found: ' + data.id);
      return createResponse(false, 'ID not found: ' + data.id);
    }
    
  } catch (error) {
    Logger.log('ERROR in handleDelete: ' + error.toString());
    return createResponse(false, 'Error deleting: ' + error.toString());
  }
}

/**
 * ============================================================
 * GENERIC ADD HANDLER (For Customers, Orders, etc.)
 * ============================================================
 */
function handleAdd(data) {
  try {
    Logger.log('=== ADDING DATA ===');
    Logger.log('Sheet Name: ' + data.sheetName);
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(data.sheetName);
    
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + data.sheetName);
      return createResponse(false, 'Sheet not found: ' + data.sheetName);
    }
    
    // Get header row to determine column order
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    Logger.log('Headers: ' + JSON.stringify(headers));
    
    // Build row data based on headers
    const rowData = [];
    for (let i = 0; i < headers.length; i++) {
      const header = headers[i];
      const value = data.data[header] || '';
      rowData.push(value);
    }
    
    Logger.log('Row Data: ' + JSON.stringify(rowData));
    
    // Append to sheet
    sheet.appendRow(rowData);
    
    Logger.log('✅ Data added successfully');
    
    return createResponse(true, 'Data added successfully');
    
  } catch (error) {
    Logger.log('ERROR in handleAdd: ' + error.toString());
    return createResponse(false, 'Error adding data: ' + error.toString());
  }
}

/**
 * ============================================================
 * GET PRODUCTS HANDLER
 * ============================================================
 */
function handleGetProducts() {
  try {
    Logger.log('=== GETTING PRODUCTS ===');
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Products');
    
    if (!sheet) {
      Logger.log('ERROR: Products sheet not found!');
      return createResponse(false, 'Products sheet not found');
    }
    
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    Logger.log('Total rows: ' + values.length);
    
    if (values.length <= 1) {
      Logger.log('No products found (only header row)');
      return createResponse(true, 'No products found', { products: [] });
    }
    
    // Parse products (skip header row)
    const products = [];
    
    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      
      // Column structure: Product ID, Name, Price, Unit, Category, Image, Stock, Active
      const product = {
        id: row[0] || '',
        name: row[1] || '',
        price: row[2] || 0,
        unit: row[3] || '',
        category: row[4] || '',
        image: row[5] || '',
        stock: row[6] || 0,
        active: row[7] ? row[7].toString().toUpperCase() : 'TRUE'
      };
      
      // Only include active products
      if (product.active === 'TRUE') {
        products.push(product);
      }
    }
    
    Logger.log('Found ' + products.length + ' active products');
    
    return createResponse(true, 'Products retrieved successfully', { products: products });
    
  } catch (error) {
    Logger.log('ERROR in handleGetProducts: ' + error.toString());
    return createResponse(false, 'Error getting products: ' + error.toString());
  }
}

/**
 * ============================================================
 * UPDATE QUANTITY HANDLER
 * ============================================================
 */
function handleUpdateQuantity(data) {
  try {
    Logger.log('=== UPDATING PRODUCT QUANTITY ===');
    Logger.log('Product ID: ' + data.data.productId);
    Logger.log('New Quantity: ' + data.data.newQuantity);
    
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Products');
    
    if (!sheet) {
      return createResponse(false, 'Products sheet not found');
    }
    
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    // Find product and update quantity
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.data.productId) {
        // Column G (index 6) = Stock
        sheet.getRange(i + 1, 7).setValue(data.data.newQuantity);
        Logger.log('✅ Quantity updated successfully');
        return createResponse(true, 'Quantity updated successfully');
      }
    }
    
    Logger.log('⚠️ Product not found: ' + data.data.productId);
    return createResponse(false, 'Product not found');
    
  } catch (error) {
    Logger.log('ERROR in handleUpdateQuantity: ' + error.toString());
    return createResponse(false, 'Error updating quantity: ' + error.toString());
  }
}

/**
 * ============================================================
 * HELPER: CREATE JSON RESPONSE
 * ============================================================
 */
function createResponse(success, message, data) {
  const response = {
    success: success,
    message: message,
    timestamp: new Date().toISOString()
  };
  
  if (data) {
    Object.assign(response, data);
  }
  
  Logger.log('Response: ' + JSON.stringify(response));
  
  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * ============================================================
 * TEST FUNCTIONS (Run these manually to test)
 * ============================================================
 */

function testAddProduct() {
  const data = {
    action: 'addProduct',
    id: 'PROD-TEST-' + Date.now(),
    name: 'Test Product',
    price: 99,
    unit: '100g',
    category: 'Test',
    image: 'https://example.com/test.jpg',
    stock: 50
  };
  
  const result = handleAddProduct(data);
  Logger.log('Test Result: ' + result.getContent());
}

function testDeleteProduct() {
  // Replace with actual product ID from your sheet
  const data = {
    action: 'delete',
    sheetName: 'Products',
    id: 'PROD-TEST-1234567890'  // Change this to a real ID
  };
  
  const result = handleDelete(data);
  Logger.log('Test Result: ' + result.getContent());
}

function testGetProducts() {
  const result = handleGetProducts();
  Logger.log('Test Result: ' + result.getContent());
}

/**
 * ============================================================
 * END OF APPS SCRIPT CODE
 * ============================================================
 * 
 * IMPORTANT: After pasting this code:
 * 1. Save the script (Ctrl+S or Cmd+S)
 * 2. Deploy as Web App (Deploy → New deployment)
 * 3. Execute as: Me (your email)
 * 4. Who has access: Anyone
 * 5. Click Deploy
 * 6. Copy the Web App URL
 * 7. Paste URL in your app's /lib/constants.ts
 * 
 * To verify it's working:
 * 1. Click on "Executions" icon (clock) in left sidebar
 * 2. After operations, you'll see execution logs
 * 3. Click on any execution to see detailed logs
 * 
 * ============================================================
 */
