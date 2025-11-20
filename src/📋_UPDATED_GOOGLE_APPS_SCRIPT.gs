/**
 * ===============================================
 * HME's Berrysland - UPDATED Google Apps Script
 * ===============================================
 * 
 * NEW: Supports UPDATE operations for existing records
 * Fixed: Delivery partner availability updates properly
 * 
 * SETUP:
 * 1. Select ALL text in this file (Ctrl+A)
 * 2. Copy (Ctrl+C)
 * 3. Go to: https://script.google.com/home/projects/1UPE6p1GNTvIwbzKn7_0O0kh8mjPGD2hZNHpd2EtLy9k1vKvAjZ3vJkqL/edit
 * 4. Delete ALL existing code
 * 5. Paste (Ctrl+V)
 * 6. Save (Ctrl+S)
 * 7. Deploy → Manage Deployments → Edit → Version: New Version → Deploy
 */

// Handle GET requests (for testing the deployment)
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ 
      success: true, 
      message: 'HME Berrysland API is running! ✅ UPDATE SUPPORT ENABLED',
      timestamp: new Date().toISOString(),
      version: '2.0 - With UPDATE support',
      tip: 'This endpoint accepts POST requests for data operations'
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    // Check if event object exists
    if (!e || !e.postData) {
      return ContentService.createTextOutput(
        JSON.stringify({ 
          success: false, 
          error: 'No POST data received. This endpoint requires POST requests with JSON data.' 
        })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    const sheetName = data.sheetName;
    
    Logger.log('=== Received Request ===');
    Logger.log('Action: ' + action);
    Logger.log('Sheet: ' + sheetName);
    Logger.log('Data: ' + JSON.stringify(data.data));
    
    // Route to appropriate handler
    if (action === 'get') {
      return handleGet(sheetName);
    } else if (action === 'add') {
      return handleAdd(sheetName, data.data);
    } else if (action === 'delete') {
      return handleDelete(sheetName, data.id);
    }
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: 'Invalid action' })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * ✨ NEW: Enhanced handleAdd with UPDATE support
 * - Checks if ID already exists
 * - Updates existing row instead of appending duplicate
 * - Appends new row if ID doesn't exist
 */
function handleAdd(sheetName, data) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found: ' + sheetName })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    // ✨ NEW: Check if record already exists (by ID in column A)
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    let existingRowIndex = -1;
    
    // Search for existing ID (skip header row)
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.id) {
        existingRowIndex = i + 1; // +1 because sheet rows are 1-indexed
        Logger.log('🔄 Found existing record at row ' + existingRowIndex);
        break;
      }
    }
    
    let row = [];
    
    // Map data to row based on sheet type
    switch(sheetName) {
      case 'Customers':
        row = [
          data.id || '',
          data.name || '',
          data.email || '',
          data.mobile || '',
          data.password || '',
          data.address || '',
          data.city || '',
          data.state || '',
          data.pincode || '',
          data.createdAt || new Date().toISOString()
        ];
        Logger.log('Customer Row: ' + JSON.stringify(row));
        break;
        
      case 'Products':
        row = [
          data.id || '',
          data.name || '',
          data.description || '',
          data.purchasePrice || 0,
          data.sellingPrice || 0,
          data.imageUrl || '',
          data.category || '',
          data.availableQuantity || 0
        ];
        Logger.log('Product Row: ' + JSON.stringify(row));
        break;
        
      case 'Orders':
        // Serialize items array to JSON string
        const itemsJson = JSON.stringify(data.items || []);
        row = [
          data.orderId || '',
          data.customerId || '',
          data.customerName || '',
          data.customerMobile || '',
          data.deliveryAddress || '',
          itemsJson,
          data.total || 0,
          data.paymentId || '',
          data.paymentStatus || '',
          data.orderStatus || 'Pending',
          data.deliveryPartnerId || '',
          data.deliveryPartnerName || '',
          data.deliveryPartnerMobile || '',
          data.createdAt || new Date().toISOString(),
          data.updatedAt || new Date().toISOString()
        ];
        Logger.log('Order Row: ' + JSON.stringify(row));
        break;
        
      case 'DeliveryPartners':
        row = [
          data.id || '',
          data.name || '',
          data.mobile || '',
          data.password || '',
          data.isAvailable ? 'true' : 'false'
        ];
        Logger.log('DeliveryPartner Row: ' + JSON.stringify(row));
        Logger.log('Password value: ' + data.password);
        Logger.log('isAvailable value: ' + (data.isAvailable ? 'true' : 'false'));
        break;
        
      case 'Admins':
        row = [
          data.id || '',
          data.name || '',
          data.username || '',
          data.password || ''
        ];
        Logger.log('Admin Row: ' + JSON.stringify(row));
        break;
        
      default:
        Logger.log('ERROR: Unknown sheet type: ' + sheetName);
        return ContentService.createTextOutput(
          JSON.stringify({ success: false, error: 'Unknown sheet type: ' + sheetName })
        ).setMimeType(ContentService.MimeType.JSON);
    }
    
    // ✨ NEW: Update existing row or append new row
    if (existingRowIndex > 0) {
      // UPDATE existing record
      const range = sheet.getRange(existingRowIndex, 1, 1, row.length);
      range.setValues([row]);
      Logger.log('✅ Row UPDATED at row ' + existingRowIndex + ' in ' + sheetName);
      Logger.log('Updated values: ' + JSON.stringify(row));
    } else {
      // INSERT new record
      sheet.appendRow(row);
      Logger.log('✅ Row APPENDED to ' + sheetName);
      Logger.log('Appended values: ' + JSON.stringify(row));
    }
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR in handleAdd: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleGet(sheetName) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found: ' + sheetName, data: [] })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    Logger.log('✅ Retrieved ' + (values.length - 1) + ' rows from ' + sheetName);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        data: values 
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR in handleGet: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString(), data: [] })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleDelete(sheetName, id) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found: ' + sheetName })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get all data
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    // Find the row with matching ID (column A)
    let rowToDelete = -1;
    for (let i = 1; i < values.length; i++) { // Start from 1 to skip header
      if (values[i][0] === id) {
        rowToDelete = i + 1; // +1 because sheet rows are 1-indexed
        Logger.log('Found ID "' + id + '" at row ' + rowToDelete);
        break;
      }
    }
    
    if (rowToDelete > 0) {
      sheet.deleteRow(rowToDelete);
      Logger.log('✅ Deleted row ' + rowToDelete + ' from ' + sheetName);
      
      return ContentService.createTextOutput(
        JSON.stringify({ success: true, message: 'Row deleted successfully' })
      ).setMimeType(ContentService.MimeType.JSON);
    } else {
      Logger.log('WARNING: ID "' + id + '" not found in ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'ID not found: ' + id })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
  } catch (error) {
    Logger.log('ERROR in handleDelete: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * TEST FUNCTIONS
 */

function testSheetStructure() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ['Customers', 'Products', 'Orders', 'DeliveryPartners', 'Admins'];
  
  Logger.log('=== Testing Sheet Structure ===');
  
  sheets.forEach(function(sheetName) {
    const sheet = ss.getSheetByName(sheetName);
    if (sheet) {
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      Logger.log('\n✅ ' + sheetName + ' exists');
      Logger.log('   Headers: ' + headers.join(', '));
      Logger.log('   Rows: ' + sheet.getLastRow());
    } else {
      Logger.log('\n❌ ' + sheetName + ' NOT FOUND');
    }
  });
}

/**
 * TEST DELIVERY PARTNER UPDATE
 * Run this to test updating availability
 */
function testUpdateDeliveryPartner() {
  const testId = 'DEL-UPDATE-TEST-' + Date.now();
  
  Logger.log('=== TEST: Update Delivery Partner Availability ===\n');
  
  // Step 1: Create a new partner
  Logger.log('Step 1: Creating partner with isAvailable=true...');
  const newPartner = {
    id: testId,
    name: 'Test Update Partner',
    mobile: '7777777777',
    password: 'testpass123',
    isAvailable: true
  };
  
  handleAdd('DeliveryPartners', newPartner);
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('DeliveryPartners');
  
  // Verify creation
  const dataAfterCreate = sheet.getDataRange().getValues();
  let createdRow = null;
  for (let i = 1; i < dataAfterCreate.length; i++) {
    if (dataAfterCreate[i][0] === testId) {
      createdRow = dataAfterCreate[i];
      break;
    }
  }
  
  Logger.log('Created row: ' + JSON.stringify(createdRow));
  Logger.log('Column E (isAvailable): ' + createdRow[4]);
  
  // Convert to string for comparison (Google Sheets might store as boolean or string)
  const isAvailableValue = String(createdRow[4]).toLowerCase();
  
  if (isAvailableValue === 'true') {
    Logger.log('✅ Initial creation successful - isAvailable = true\n');
  } else {
    Logger.log('❌ Initial creation FAILED - isAvailable should be true but is: ' + createdRow[4] + '\n');
    return;
  }
  
  // Step 2: Update to unavailable
  Logger.log('Step 2: Updating partner to isAvailable=false...');
  const updatedPartner = {
    id: testId,
    name: 'Test Update Partner',
    mobile: '7777777777',
    password: 'testpass123',
    isAvailable: false
  };
  
  handleAdd('DeliveryPartners', updatedPartner);
  
  // Verify update
  const dataAfterUpdate = sheet.getDataRange().getValues();
  let updatedRow = null;
  let rowCount = 0;
  for (let i = 1; i < dataAfterUpdate.length; i++) {
    if (dataAfterUpdate[i][0] === testId) {
      updatedRow = dataAfterUpdate[i];
      rowCount++;
    }
  }
  
  Logger.log('Updated row: ' + JSON.stringify(updatedRow));
  Logger.log('Column E (isAvailable): ' + updatedRow[4]);
  Logger.log('Number of rows with this ID: ' + rowCount);
  
  // Convert to string for comparison
  const updatedIsAvailableValue = String(updatedRow[4]).toLowerCase();
  
  if (rowCount === 1 && updatedIsAvailableValue === 'false') {
    Logger.log('✅ UPDATE SUCCESSFUL!');
    Logger.log('   - Only 1 row exists (no duplicate)');
    Logger.log('   - isAvailable changed from true to false');
  } else if (rowCount > 1) {
    Logger.log('❌ UPDATE FAILED - Created duplicate row instead of updating!');
  } else if (updatedIsAvailableValue !== 'false') {
    Logger.log('❌ UPDATE FAILED - isAvailable not updated (still: ' + updatedRow[4] + ')');
  }
  
  // Cleanup
  Logger.log('\nStep 3: Cleaning up test data...');
  handleDelete('DeliveryPartners', testId);
  Logger.log('✅ Test complete!\n');
}

/**
 * TEST DELIVERY PARTNER CREATION
 * Run this to test adding a delivery partner
 */
function testAddDeliveryPartner() {
  const testData = {
    id: 'DEL-TEST-' + Date.now(),
    name: 'Test Partner',
    mobile: '9999999999',
    password: '123456',
    isAvailable: true
  };
  
  Logger.log('Testing delivery partner creation...');
  Logger.log('Test data: ' + JSON.stringify(testData));
  
  const result = handleAdd('DeliveryPartners', testData);
  Logger.log('Result: ' + result.getContent());
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('DeliveryPartners');
  const lastRow = sheet.getLastRow();
  const addedRow = sheet.getRange(lastRow, 1, 1, 5).getValues()[0];
  
  Logger.log('Added row: ' + JSON.stringify(addedRow));
  Logger.log('Password in sheet: ' + addedRow[3]);
  
  if (addedRow[3] === testData.password) {
    Logger.log('✅ PASSWORD STORED CORRECTLY!');
  } else {
    Logger.log('❌ PASSWORD NOT STORED! Expected: ' + testData.password + ', Got: ' + addedRow[3]);
  }
}

/**
 * TEST DELETION
 * Run this to test deleting a delivery partner
 */
function testDeleteDeliveryPartner() {
  const testId = 'DEL-DELETE-TEST-' + Date.now();
  const testData = {
    id: testId,
    name: 'Delete Test Partner',
    mobile: '8888888888',
    password: 'testpass',
    isAvailable: true
  };
  
  Logger.log('1. Adding test partner...');
  handleAdd('DeliveryPartners', testData);
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('DeliveryPartners');
  
  Logger.log('2. Verifying partner was added...');
  const beforeCount = sheet.getLastRow();
  Logger.log('Row count before delete: ' + beforeCount);
  
  Logger.log('3. Deleting partner...');
  const result = handleDelete('DeliveryPartners', testId);
  Logger.log('Delete result: ' + result.getContent());
  
  Logger.log('4. Verifying partner was deleted...');
  const afterCount = sheet.getLastRow();
  Logger.log('Row count after delete: ' + afterCount);
  
  if (afterCount === beforeCount - 1) {
    Logger.log('✅ DELETE TEST PASSED!');
  } else {
    Logger.log('❌ DELETE TEST FAILED!');
  }
}

/**
 * SETUP SHEETS
 * Run this ONCE to create all required sheets with headers
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Define sheets and their headers
  const sheetsConfig = {
    'Customers': ['id', 'name', 'email', 'mobile', 'password', 'address', 'city', 'state', 'pincode', 'createdAt'],
    'Products': ['id', 'name', 'description', 'purchasePrice', 'sellingPrice', 'imageUrl', 'category', 'availableQuantity'],
    'Orders': ['orderId', 'customerId', 'customerName', 'customerMobile', 'deliveryAddress', 'items', 'total', 'paymentId', 'paymentStatus', 'orderStatus', 'deliveryPartnerId', 'deliveryPartnerName', 'deliveryPartnerMobile', 'createdAt', 'updatedAt'],
    'DeliveryPartners': ['id', 'name', 'mobile', 'password', 'isAvailable'],
    'Admins': ['id', 'name', 'username', 'password']
  };
  
  Logger.log('Setting up sheets...\n');
  
  Object.keys(sheetsConfig).forEach(function(sheetName) {
    let sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      // Create sheet if it doesn't exist
      sheet = ss.insertSheet(sheetName);
      Logger.log('✅ Created sheet: ' + sheetName);
    } else {
      Logger.log('ℹ️  Sheet already exists: ' + sheetName);
    }
    
    // Set headers if first row is empty
    const firstRow = sheet.getRange(1, 1, 1, sheetsConfig[sheetName].length).getValues()[0];
    const isEmpty = firstRow.every(cell => cell === '');
    
    if (isEmpty) {
      sheet.getRange(1, 1, 1, sheetsConfig[sheetName].length).setValues([sheetsConfig[sheetName]]);
      Logger.log('   Added headers: ' + sheetsConfig[sheetName].join(', '));
    } else {
      Logger.log('   Headers already exist');
    }
  });
  
  Logger.log('\n✅ Setup complete!');
}