/**
 * ===============================================
 * HME's Berrysland - Complete Google Apps Script
 * ===============================================
 * 
 * VERIFIED COMPLETE - No Syntax Errors
 * Copy ALL lines from line 1 to the very end
 * 
 * SETUP:
 * 1. Select ALL text in this file (Ctrl+A)
 * 2. Copy (Ctrl+C)
 * 3. Go to Apps Script editor
 * 4. Delete ALL existing code
 * 5. Paste (Ctrl+V)
 * 6. Save (Ctrl+S)
 * 7. Deploy as Web App
 */

// Handle GET requests (for testing the deployment)
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ 
      success: true, 
      message: 'HME Berrysland API is running!',
      timestamp: new Date().toISOString(),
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
    
    if (action === 'add') {
      return handleAdd(sheetName, data.data);
    }
    
    if (action === 'delete') {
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
    
    sheet.appendRow(row);
    Logger.log('✅ Row appended successfully to ' + sheetName);
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: 'Data added successfully' })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR in handleAdd: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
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
    
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    const headers = values[0];
    const idIndex = headers.indexOf('ID');
    
    if (idIndex === -1) {
      Logger.log('ERROR: ID column not found in ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'ID column not found in ' + sheetName })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    let rowToDelete = -1;
    for (let i = 1; i < values.length; i++) {
      if (values[i][idIndex] === id) {
        rowToDelete = i + 1;
        break;
      }
    }
    
    if (rowToDelete === -1) {
      Logger.log('ERROR: ID not found in ' + sheetName);
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'ID not found in ' + sheetName })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    sheet.deleteRow(rowToDelete);
    Logger.log('✅ Row deleted successfully from ' + sheetName);
    
    return ContentService.createTextOutput(
      JSON.stringify({ success: true, message: 'Data deleted successfully' })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR in handleDelete: ' + error.toString());
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function testSheetStructure() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  const customersSheet = ss.getSheetByName('Customers');
  if (customersSheet) {
    Logger.log('✅ Customers sheet exists');
    const headers = customersSheet.getRange(1, 1, 1, 10).getValues()[0];
    Logger.log('Headers: ' + headers.join(', '));
  } else {
    Logger.log('❌ Customers sheet NOT found');
  }
  
  const productsSheet = ss.getSheetByName('Products');
  if (productsSheet) {
    Logger.log('✅ Products sheet exists');
    const headers = productsSheet.getRange(1, 1, 1, 8).getValues()[0];
    Logger.log('Headers: ' + headers.join(', '));
  } else {
    Logger.log('❌ Products sheet NOT found');
  }
  
  const ordersSheet = ss.getSheetByName('Orders');
  if (ordersSheet) {
    Logger.log('✅ Orders sheet exists');
    const headers = ordersSheet.getRange(1, 1, 1, 15).getValues()[0];
    Logger.log('Headers: ' + headers.join(', '));
  } else {
    Logger.log('❌ Orders sheet NOT found');
  }
  
  const deliverySheet = ss.getSheetByName('DeliveryPartners');
  if (deliverySheet) {
    Logger.log('✅ DeliveryPartners sheet exists');
    const headers = deliverySheet.getRange(1, 1, 1, 5).getValues()[0];
    Logger.log('Headers: ' + headers.join(', '));
    Logger.log('Expected columns: ID, Name, Mobile, Password, IsAvailable');
    
    if (headers[3] && headers[3].toLowerCase().includes('password')) {
      Logger.log('✅ Password column found at index 3 (column D)');
    } else {
      Logger.log('❌ Password column NOT at index 3. Found: ' + headers[3]);
    }
  } else {
    Logger.log('❌ DeliveryPartners sheet NOT found');
  }
  
  const adminsSheet = ss.getSheetByName('Admins');
  if (adminsSheet) {
    Logger.log('✅ Admins sheet exists');
    const headers = adminsSheet.getRange(1, 1, 1, 4).getValues()[0];
    Logger.log('Headers: ' + headers.join(', '));
  } else {
    Logger.log('❌ Admins sheet NOT found');
  }
}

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
  
  if (afterCount < beforeCount) {
    Logger.log('✅ DELETION SUCCESSFUL!');
  } else {
    Logger.log('❌ DELETION FAILED!');
  }
}

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  let sheet = ss.getSheetByName('Customers');
  if (!sheet) {
    sheet = ss.insertSheet('Customers');
    sheet.appendRow(['ID', 'Name', 'Email', 'Mobile', 'Password', 'Address', 'City', 'State', 'Pincode', 'CreatedAt']);
    Logger.log('✅ Created Customers sheet');
  }
  
  sheet = ss.getSheetByName('Products');
  if (!sheet) {
    sheet = ss.insertSheet('Products');
    sheet.appendRow(['ID', 'Name', 'Description', 'PurchasePrice', 'SellingPrice', 'ImageURL', 'Category', 'AvailableQuantity']);
    Logger.log('✅ Created Products sheet');
  }
  
  sheet = ss.getSheetByName('Orders');
  if (!sheet) {
    sheet = ss.insertSheet('Orders');
    sheet.appendRow(['OrderID', 'CustomerID', 'CustomerName', 'CustomerMobile', 'DeliveryAddress', 'Items', 'Total', 'PaymentID', 'PaymentStatus', 'OrderStatus', 'DeliveryPartnerID', 'DeliveryPartnerName', 'DeliveryPartnerMobile', 'CreatedAt', 'UpdatedAt']);
    Logger.log('✅ Created Orders sheet');
  }
  
  sheet = ss.getSheetByName('DeliveryPartners');
  if (!sheet) {
    sheet = ss.insertSheet('DeliveryPartners');
    sheet.appendRow(['ID', 'Name', 'Mobile', 'Password', 'IsAvailable']);
    Logger.log('✅ Created DeliveryPartners sheet');
  }
  
  sheet = ss.getSheetByName('Admins');
  if (!sheet) {
    sheet = ss.insertSheet('Admins');
    sheet.appendRow(['ID', 'Name', 'Username', 'Password']);
    Logger.log('✅ Created Admins sheet');
  }
  
  Logger.log('✅ All sheets created/verified!');
}
