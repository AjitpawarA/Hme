/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🍓 HME'S BERRYSLAND - COMPLETE BACKEND DATABASE SYSTEM
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * DATABASE: https://docs.google.com/spreadsheets/d/1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758/edit
 * 
 * THIS SCRIPT HANDLES:
 * ✅ Customer Registration & Login (Authentication)
 * ✅ Admin Authentication
 * ✅ Products Management (CRUD - INCLUDING PERMANENT DELETE)
 * ✅ Orders Management (Create, Update, Assign Delivery)
 * ✅ Razorpay Payment Gateway (Create Orders, Verify Payments)
 * ✅ Delivery Partners Management
 * ✅ SMS Notifications (Infobip)
 * ✅ Auto-Initialize All Database Sheets
 * ✅ PERMANENT DELETE (Removes row from Google Sheet)
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Open: https://docs.google.com/spreadsheets/d/1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758/edit
 * 2. Extensions → Apps Script
 * 3. Copy this ENTIRE code
 * 4. Save (Ctrl+S)
 * 5. Run "initializeDatabase" function FIRST TIME
 * 6. Deploy → New deployment → Web app
 * 7. Execute as: Me
 * 8. Who has access: Anyone
 * 9. Deploy and copy URL
 * 10. Update frontend /lib/constants.ts with new URL
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════

const CONFIG = {
  // ✅ NEW DATABASE SHEET ID
  SPREADSHEET_ID: '1Njwn3Sp5QZUVzf_inpvEpGm_bHSOTYawNnfN1ubg758',
  
  // 💳 RAZORPAY LIVE CREDENTIALS
  RAZORPAY_KEY_ID: 'rzp_live_Rhcl18cEsz9wEB',
  RAZORPAY_KEY_SECRET: 'K4FkcvVPqbGju1yJbUO7HpBF',
  RAZORPAY_API_URL: 'https://api.razorpay.com/v1',
  
  // 📱 INFOBIP SMS CREDENTIALS
  INFOBIP_API_KEY: 'b00b4f2eb16e41c3d3d7e13efadc8aa8-90813684-bfd0-43e3-adf7-92a7d66e5fb7',
  INFOBIP_BASE_URL: 'https://api.infobip.com',
  INFOBIP_SENDER: 'HMEBerry',
  
  // 👨‍💼 ADMIN SETTINGS
  ADMIN_PHONE: '8885734723',
  SUPPORT_EMAIL: 'hmeberrysland@gmail.com',
  
  // 📊 SHEET NAMES (Database Tables)
  SHEETS: {
    CUSTOMERS: 'Customers',
    PRODUCTS: 'Products',
    ORDERS: 'Orders',
    PAYMENTS: 'Payments',
    DELIVERY_PARTNERS: 'DeliveryPartners',
    ADMINS: 'Admins'
  }
};

// ═══════════════════════════════════════════════════════════════════════════
// 🌐 MAIN ENTRY POINTS (HTTP Handlers)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Handle GET requests
 */
function doGet(e) {
  try {
    const action = e.parameter.action;
    Logger.log('📥 GET Request: ' + action);
    
    switch(action) {
      case 'test':
        return jsonResponse({
          success: true,
          message: '🎉 Backend is working perfectly!',
          timestamp: new Date().toISOString(),
          database: 'Connected to HME Berrysland Database'
        });
      
      case 'getProducts':
        return jsonResponse(getProducts());
      
      case 'getOrders':
        return jsonResponse(getOrders());
      
      case 'getCustomers':
        return jsonResponse(getCustomers());
      
      case 'getDeliveryPartners':
        return jsonResponse(getDeliveryPartners());
      
      default:
        return jsonResponse({
          success: false,
          error: 'Invalid action. Available: test, getProducts, getOrders, getCustomers, getDeliveryPartners'
        });
    }
  } catch (error) {
    Logger.log('❌ GET Error: ' + error.toString());
    return jsonResponse({
      success: false,
      error: error.toString()
    });
  }
}

/**
 * Handle POST requests
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('📤 POST Request: ' + action);
    Logger.log('📦 Data: ' + JSON.stringify(data).substring(0, 200) + '...');
    Logger.log('═══════════════════════════════════════════════════════');
    
    switch(action) {
      // 👥 CUSTOMER AUTHENTICATION
      case 'registerCustomer':
        return jsonResponse(registerCustomer(data));
      
      case 'loginCustomer':
        return jsonResponse(loginCustomer(data));
      
      // 👨‍💼 ADMIN AUTHENTICATION
      case 'loginAdmin':
        return jsonResponse(loginAdmin(data));
      
      // 💳 RAZORPAY PAYMENT
      case 'createRazorpayOrder':
        return jsonResponse(createRazorpayOrder(data));
      
      case 'verifyRazorpayPayment':
        return jsonResponse(verifyRazorpayPayment(data));
      
      // 📦 ORDER MANAGEMENT
      case 'saveOrder':
        return jsonResponse(saveOrder(data));
      
      case 'updateOrderStatus':
        return jsonResponse(updateOrderStatus(data));
      
      case 'assignDeliveryPartner':
        return jsonResponse(assignDeliveryPartner(data));
      
      // 🍓 PRODUCT MANAGEMENT
      case 'addProduct':
        return jsonResponse(addProduct(data));
      
      case 'updateProduct':
        return jsonResponse(updateProduct(data));
      
      case 'deleteProduct':
        return jsonResponse(deleteProduct(data));
      
      case 'updateStock':
        return jsonResponse(updateProductStock(data));
      
      // 🚚 DELIVERY PARTNER
      case 'addDeliveryPartner':
        return jsonResponse(addDeliveryPartner(data));
      
      case 'updateDeliveryPartnerStatus':
        return jsonResponse(updateDeliveryPartnerStatus(data));
      
      // 🗑️ GENERIC DELETE (For any sheet - Products, Orders, etc.)
      case 'delete':
        return jsonResponse(deleteFromSheet(data));
      
      // 🔧 GENERIC
      case 'add':
        return jsonResponse(addToSheet(data.sheetName, data.data));
      
      default:
        return jsonResponse({
          success: false,
          error: 'Invalid action: ' + action
        });
    }
  } catch (error) {
    Logger.log('❌ POST Error: ' + error.toString());
    return jsonResponse({
      success: false,
      error: error.toString()
    });
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🛠️ CORE HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Return JSON response
 */
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Get or create sheet
 */
function getOrCreateSheet(sheetName) {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  let sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    Logger.log('📄 Creating new sheet: ' + sheetName);
    sheet = ss.insertSheet(sheetName);
  }
  
  return sheet;
}

/**
 * Check if value is active
 */
function isActive(value) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const str = value.toLowerCase().trim();
    return str === 'true' || str === '1' || str === 'yes' || str === 'active';
  }
  return false;
}

/**
 * Format timestamp
 */
function timestamp() {
  return new Date().toISOString();
}

/**
 * Format date from various inputs
 */
function formatDate(date) {
  if (!date) return timestamp();
  if (date instanceof Date) return date.toISOString();
  if (typeof date === 'number') return new Date(date).toISOString();
  if (typeof date === 'string') return new Date(date).toISOString();
  return timestamp();
}

/**
 * Generate unique ID
 */
function generateId(prefix) {
  return prefix + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// ═══════════════════════════════════════════════════════════════════════════
// 🗑️ GENERIC DELETE FUNCTION (PERMANENT ROW DELETION)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Delete row from any sheet by ID (PERMANENT DELETION)
 * This function ACTUALLY DELETES the row from Google Sheets
 */
function deleteFromSheet(data) {
  try {
    Logger.log('');
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('🗑️ PERMANENT DELETE OPERATION');
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('Sheet Name: ' + data.sheetName);
    Logger.log('ID to Delete: ' + data.id);
    Logger.log('───────────────────────────────────────────────────────');
    
    const sheet = getOrCreateSheet(data.sheetName);
    
    if (!sheet) {
      Logger.log('❌ ERROR: Sheet not found: ' + data.sheetName);
      return {
        success: false,
        error: 'Sheet not found: ' + data.sheetName
      };
    }
    
    // Get all data
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    
    Logger.log('📊 Total rows in sheet: ' + values.length);
    Logger.log('🔍 Searching for ID: ' + data.id);
    
    // Find and delete the row with matching ID (Column A)
    let deleted = false;
    let deletedRowData = null;
    
    // Start from bottom to avoid index shifting issues
    for (let i = values.length - 1; i >= 1; i--) {
      const rowId = values[i][0] ? values[i][0].toString() : '';
      
      Logger.log('Checking row ' + (i + 1) + ': ID = ' + rowId);
      
      if (rowId === data.id) {
        Logger.log('');
        Logger.log('✅ MATCH FOUND!');
        Logger.log('Row Number: ' + (i + 1));
        Logger.log('Row Data: ' + JSON.stringify(values[i]));
        Logger.log('');
        
        deletedRowData = values[i];
        
        // DELETE THE ROW (i+1 because sheet rows are 1-indexed)
        sheet.deleteRow(i + 1);
        
        Logger.log('🗑️ ROW DELETED FROM GOOGLE SHEET!');
        Logger.log('');
        deleted = true;
        break;
      }
    }
    
    if (deleted) {
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('✅✅✅ DELETE SUCCESSFUL! ✅✅✅');
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('Sheet: ' + data.sheetName);
      Logger.log('Deleted ID: ' + data.id);
      Logger.log('Deleted Data: ' + JSON.stringify(deletedRowData));
      Logger.log('New Total Rows: ' + (values.length - 1));
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('');
      
      return {
        success: true,
        message: 'Row permanently deleted from Google Sheet',
        deletedId: data.id,
        deletedData: deletedRowData,
        sheet: data.sheetName,
        previousRowCount: values.length,
        newRowCount: values.length - 1
      };
    } else {
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('⚠️ ID NOT FOUND');
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('Sheet: ' + data.sheetName);
      Logger.log('Searched ID: ' + data.id);
      Logger.log('Total rows searched: ' + (values.length - 1));
      Logger.log('═══════════════════════════════════════════════════════');
      Logger.log('');
      
      return {
        success: false,
        error: 'ID not found in sheet: ' + data.id,
        sheet: data.sheetName,
        rowsSearched: values.length - 1
      };
    }
    
  } catch (error) {
    Logger.log('');
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('❌ DELETE ERROR');
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('Error: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    Logger.log('═══════════════════════════════════════════════════════');
    Logger.log('');
    
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🗄️ DATABASE INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Initialize entire database with all sheets and sample data
 * RUN THIS FUNCTION FIRST TIME!
 */
function initializeDatabase() {
  Logger.log('🚀 INITIALIZING DATABASE...');
  Logger.log('═══════════════════════════════════════════════════════');
  
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  
  // 1. CREATE CUSTOMERS SHEET
  Logger.log('📋 Creating Customers sheet...');
  const customersSheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
  if (customersSheet.getLastRow() === 0) {
    customersSheet.appendRow([
      'Customer ID', 'Name', 'Email', 'Mobile', 'Password',
      'Address Line 1', 'Address Line 2', 'City', 'State', 'Pincode',
      'Created At', 'Last Login'
    ]);
    customersSheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    Logger.log('✅ Customers sheet created');
  }
  
  // 2. CREATE PRODUCTS SHEET
  Logger.log('📋 Creating Products sheet...');
  const productsSheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
  if (productsSheet.getLastRow() === 0) {
    productsSheet.appendRow([
      'Product ID', 'Name', 'Price', 'Unit', 'Category', 'Image', 'Stock', 'Active'
    ]);
    productsSheet.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    
    // Add sample products
    const sampleProducts = [
      ['PROD-001', 'Fresh Strawberries', 299, '250g', 'Fresh Fruits', 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800', 100, 'TRUE'],
      ['PROD-002', 'Organic Strawberries', 399, '250g', 'Organic', 'https://images.unsplash.com/photo-1543528176-61b239494933?w=800', 50, 'TRUE'],
      ['PROD-003', 'Strawberry Jam', 249, '500g', 'Processed', 'https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=800', 75, 'TRUE'],
      ['PROD-004', 'Strawberry Smoothie Mix', 199, '200g', 'Fresh Fruits', 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800', 60, 'TRUE'],
      ['PROD-005', 'Dried Strawberries', 349, '150g', 'Processed', 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=800', 40, 'TRUE']
    ];
    
    sampleProducts.forEach(product => {
      productsSheet.appendRow(product);
    });
    
    Logger.log('✅ Products sheet created with 5 sample products');
  }
  
  // 3. CREATE ORDERS SHEET
  Logger.log('📋 Creating Orders sheet...');
  const ordersSheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
  if (ordersSheet.getLastRow() === 0) {
    ordersSheet.appendRow([
      'Order ID', 'Customer ID', 'Customer Name', 'Customer Mobile',
      'Items (JSON)', 'Subtotal', 'Delivery Charge', 'Total Amount',
      'Payment Method', 'Payment ID', 'Delivery Address',
      'Status', 'Delivery Partner ID', 'Delivery Partner Name', 'Delivery Partner Mobile',
      'Created At', 'Updated At'
    ]);
    ordersSheet.getRange(1, 1, 1, 17).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    Logger.log('✅ Orders sheet created');
  }
  
  // 4. CREATE PAYMENTS SHEET
  Logger.log('📋 Creating Payments sheet...');
  const paymentsSheet = getOrCreateSheet(CONFIG.SHEETS.PAYMENTS);
  if (paymentsSheet.getLastRow() === 0) {
    paymentsSheet.appendRow([
      'Payment ID', 'Razorpay Order ID', 'Razorpay Payment ID', 'Razorpay Signature',
      'Customer ID', 'Customer Name', 'Customer Mobile',
      'Amount (INR)', 'Currency', 'Status',
      'Created At', 'Verified At'
    ]);
    paymentsSheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    Logger.log('✅ Payments sheet created');
  }
  
  // 5. CREATE DELIVERY PARTNERS SHEET
  Logger.log('📋 Creating DeliveryPartners sheet...');
  const partnersSheet = getOrCreateSheet(CONFIG.SHEETS.DELIVERY_PARTNERS);
  if (partnersSheet.getLastRow() === 0) {
    partnersSheet.appendRow([
      'Partner ID', 'Name', 'Mobile', 'Password', 'Vehicle Type', 'Vehicle Number',
      'Status', 'Current Orders', 'Total Deliveries', 'Created At'
    ]);
    partnersSheet.getRange(1, 1, 1, 10).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    
    // Add sample delivery partner
    partnersSheet.appendRow([
      'DEL-001', 'Raj Kumar', '9876543210', 'delivery123', 'Bike', 'KA01AB1234',
      'Available', '', 0, timestamp()
    ]);
    
    Logger.log('✅ DeliveryPartners sheet created with sample partner');
  }
  
  // 6. CREATE ADMINS SHEET
  Logger.log('📋 Creating Admins sheet...');
  const adminsSheet = getOrCreateSheet(CONFIG.SHEETS.ADMINS);
  if (adminsSheet.getLastRow() === 0) {
    adminsSheet.appendRow([
      'Admin ID', 'Username', 'Password', 'Name', 'Email', 'Mobile', 'Created At'
    ]);
    adminsSheet.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#9333ea').setFontColor('#ffffff');
    
    // Add default admin
    adminsSheet.appendRow([
      'ADMIN-001', 'admin', 'admin123', 'Super Admin', CONFIG.SUPPORT_EMAIL, CONFIG.ADMIN_PHONE, timestamp()
    ]);
    
    Logger.log('✅ Admins sheet created with default admin (username: admin, password: admin123)');
  }
  
  Logger.log('═══════════════════════════════════════════════════════');
  Logger.log('✅✅✅ DATABASE INITIALIZATION COMPLETE! ✅✅✅');
  Logger.log('═══════════════════════════════════════════════════════');
  Logger.log('');
  Logger.log('📊 SHEETS CREATED:');
  Logger.log('   1. Customers (Empty - will fill on registration)');
  Logger.log('   2. Products (5 sample products)');
  Logger.log('   3. Orders (Empty - will fill on orders)');
  Logger.log('   4. Payments (Empty - will fill on payments)');
  Logger.log('   5. DeliveryPartners (1 sample partner)');
  Logger.log('   6. Admins (1 default admin)');
  Logger.log('');
  Logger.log('🚀 NEXT STEPS:');
  Logger.log('   1. Deploy this script as Web App');
  Logger.log('   2. Copy deployment URL');
  Logger.log('   3. Update frontend constants.ts');
  Logger.log('   4. Test your application!');
  Logger.log('═══════════════════════════════════════════════════════');
}

// ═══════════════════════════════════════════════════════════════════════════
// 👥 CUSTOMER AUTHENTICATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Register new customer
 */
function registerCustomer(data) {
  try {
    Logger.log('👤 Registering new customer: ' + data.mobile);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    
    // Check if mobile already exists
    const values = sheet.getDataRange().getValues();
    for (let i = 1; i < values.length; i++) {
      if (values[i][3] === data.mobile) {
        Logger.log('❌ Mobile already registered: ' + data.mobile);
        return {
          success: false,
          error: 'Mobile number already registered. Please login.'
        };
      }
    }
    
    // Generate customer ID
    const customerId = generateId('CUST');
    
    // Add customer
    sheet.appendRow([
      customerId,
      data.name || '',
      data.email || '',
      data.mobile || '',
      data.password || '',
      data.addressLine1 || '',
      data.addressLine2 || '',
      data.city || '',
      data.state || '',
      data.pincode || '',
      timestamp(),
      timestamp()
    ]);
    
    Logger.log('✅ Customer registered: ' + customerId);
    
    // Send welcome SMS
    sendSMS(data.mobile, `Welcome to HME's Berrysland! Your account has been created successfully. Start shopping fresh strawberries now! 🍓`);
    
    return {
      success: true,
      message: 'Registration successful!',
      customer: {
        id: customerId,
        name: data.name,
        email: data.email,
        mobile: data.mobile,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        state: data.state,
        pincode: data.pincode
      }
    };
  } catch (error) {
    Logger.log('❌ Registration error: ' + error.toString());
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Customer login
 */
function loginCustomer(data) {
  try {
    Logger.log('🔐 Customer login attempt: ' + data.mobile);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    const values = sheet.getDataRange().getValues();
    
    // Find customer
    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      
      if (row[3] === data.mobile && row[4] === data.password) {
        // Update last login
        sheet.getRange(i + 1, 12).setValue(timestamp());
        
        Logger.log('✅ Customer logged in: ' + row[0]);
        
        return {
          success: true,
          message: 'Login successful!',
          customer: {
            id: row[0],
            name: row[1],
            email: row[2],
            mobile: row[3],
            addressLine1: row[5],
            addressLine2: row[6],
            city: row[7],
            state: row[8],
            pincode: row[9]
          }
        };
      }
    }
    
    Logger.log('❌ Invalid credentials for: ' + data.mobile);
    return {
      success: false,
      error: 'Invalid mobile number or password'
    };
  } catch (error) {
    Logger.log('❌ Login error: ' + error.toString());
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Get all customers
 */
function getCustomers() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    const data = sheet.getDataRange().getValues();
    const customers = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue;
      
      customers.push({
        id: row[0],
        name: row[1],
        email: row[2],
        mobile: row[3],
        addressLine1: row[5],
        addressLine2: row[6],
        city: row[7],
        state: row[8],
        pincode: row[9],
        createdAt: formatDate(row[10]),
        lastLogin: formatDate(row[11])
      });
    }
    
    Logger.log('✅ Customers fetched: ' + customers.length);
    return { success: true, customers: customers };
  } catch (error) {
    Logger.log('❌ Error fetching customers: ' + error.toString());
    return { success: false, error: error.toString(), customers: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 👨‍💼 ADMIN AUTHENTICATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Admin login
 */
function loginAdmin(data) {
  try {
    Logger.log('🔐 Admin login attempt: ' + data.username);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ADMINS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      
      if (row[1] === data.username && row[2] === data.password) {
        Logger.log('✅ Admin logged in: ' + row[0]);
        
        return {
          success: true,
          message: 'Admin login successful!',
          admin: {
            id: row[0],
            username: row[1],
            name: row[3],
            email: row[4],
            mobile: row[5]
          }
        };
      }
    }
    
    Logger.log('❌ Invalid admin credentials');
    return {
      success: false,
      error: 'Invalid username or password'
    };
  } catch (error) {
    Logger.log('❌ Admin login error: ' + error.toString());
    return {
      success: false,
      error: error.toString()
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🍓 PRODUCTS MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all active products
 */
function getProducts() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    const data = sheet.getDataRange().getValues();
    const products = [];
    
    Logger.log('📊 Total rows in Products: ' + data.length);
    
    // Skip header (row 0)
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      // Skip empty rows
      if (!row[0] || row[0] === '') continue;
      
      // Check if active
      if (isActive(row[7])) {
        products.push({
          id: row[0],
          name: row[1],
          price: Number(row[2]) || 0,
          unit: row[3] || '',
          category: row[4] || '',
          image: row[5] || '',
          stock: Number(row[6]) || 0
        });
      }
    }
    
    Logger.log('✅ Active products: ' + products.length);
    return { success: true, products: products };
  } catch (error) {
    Logger.log('❌ Error fetching products: ' + error.toString());
    return { success: false, error: error.toString(), products: [] };
  }
}

/**
 * Add new product
 */
function addProduct(data) {
  try {
    Logger.log('📦 Adding new product: ' + data.name);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    
    const productId = data.id || generateId('PROD');
    
    sheet.appendRow([
      productId,
      data.name || '',
      data.price || 0,
      data.unit || '',
      data.category || '',
      data.image || '',
      data.stock || 0,
      'TRUE'
    ]);
    
    Logger.log('✅ Product added: ' + productId);
    return { success: true, message: 'Product added successfully', productId: productId };
  } catch (error) {
    Logger.log('❌ Error adding product: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Update product
 */
function updateProduct(data) {
  try {
    Logger.log('🔄 Updating product: ' + data.id);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.id) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[
          data.id,
          data.name !== undefined ? data.name : values[i][1],
          data.price !== undefined ? data.price : values[i][2],
          data.unit !== undefined ? data.unit : values[i][3],
          data.category !== undefined ? data.category : values[i][4],
          data.image !== undefined ? data.image : values[i][5],
          data.stock !== undefined ? data.stock : values[i][6],
          data.active !== undefined ? data.active : values[i][7]
        ]]);
        
        Logger.log('✅ Product updated: ' + data.id);
        return { success: true, message: 'Product updated successfully' };
      }
    }
    
    return { success: false, error: 'Product not found' };
  } catch (error) {
    Logger.log('❌ Error updating product: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Delete product (PERMANENT deletion using generic delete function)
 */
function deleteProduct(data) {
  try {
    Logger.log('🗑️ Delete product called: ' + data.id);
    
    // Use the generic delete function
    return deleteFromSheet({
      sheetName: CONFIG.SHEETS.PRODUCTS,
      id: data.id
    });
    
  } catch (error) {
    Logger.log('❌ Error in deleteProduct: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Update product stock
 */
function updateProductStock(data) {
  try {
    Logger.log('📊 Updating stock for: ' + data.productId);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.productId) {
        const currentStock = Number(values[i][6]) || 0;
        const newStock = data.newStock !== undefined ? data.newStock : (currentStock + (data.change || 0));
        
        sheet.getRange(i + 1, 7).setValue(Math.max(0, newStock));
        
        Logger.log('✅ Stock updated for ' + data.productId + ': ' + newStock);
        return { success: true, message: 'Stock updated successfully', newStock: newStock };
      }
    }
    
    return { success: false, error: 'Product not found' };
  } catch (error) {
    Logger.log('❌ Error updating stock: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 💳 RAZORPAY PAYMENT INTEGRATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Create Razorpay order
 */
function createRazorpayOrder(data) {
  try {
    Logger.log('💳 Creating Razorpay order...');
    Logger.log('Amount: ₹' + data.amount);
    Logger.log('Customer: ' + data.customerName + ' (' + data.customerMobile + ')');
    
    // Convert to paise
    const amountInPaise = Math.round(data.amount * 100);
    
    const payload = {
      amount: amountInPaise,
      currency: data.currency || 'INR',
      receipt: data.receipt || generateId('RCPT'),
      notes: {
        customer_id: data.customerId || '',
        customer_name: data.customerName || '',
        customer_email: data.customerEmail || '',
        customer_mobile: data.customerMobile || ''
      }
    };
    
    // Call Razorpay API
    const url = CONFIG.RAZORPAY_API_URL + '/orders';
    const options = {
      method: 'post',
      contentType: 'application/json',
      headers: {
        'Authorization': 'Basic ' + Utilities.base64Encode(
          CONFIG.RAZORPAY_KEY_ID + ':' + CONFIG.RAZORPAY_KEY_SECRET
        )
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };
    
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseData = JSON.parse(response.getContentText());
    
    Logger.log('📡 Razorpay Response Code: ' + responseCode);
    
    if (responseCode === 200) {
      // Save payment record
      savePaymentRecord(responseData, data);
      
      Logger.log('✅ Razorpay order created: ' + responseData.id);
      return {
        success: true,
        order: responseData
      };
    } else {
      Logger.log('❌ Razorpay error: ' + JSON.stringify(responseData));
      return {
        success: false,
        error: responseData.error ? responseData.error.description : 'Failed to create order'
      };
    }
  } catch (error) {
    Logger.log('❌ Error creating Razorpay order: ' + error.toString());
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Verify Razorpay payment
 */
function verifyRazorpayPayment(data) {
  try {
    Logger.log('🔐 Verifying Razorpay payment...');
    Logger.log('Order ID: ' + data.razorpay_order_id);
    Logger.log('Payment ID: ' + data.razorpay_payment_id);
    
    // Generate expected signature
    const message = data.razorpay_order_id + '|' + data.razorpay_payment_id;
    const expectedSignature = Utilities.computeHmacSha256Signature(
      Utilities.newBlob(message).getBytes(),
      CONFIG.RAZORPAY_KEY_SECRET
    );
    const expectedSignatureHex = expectedSignature
      .map(byte => {
        const hex = (byte & 0xFF).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
      })
      .join('');
    
    const isValid = expectedSignatureHex === data.razorpay_signature;
    
    Logger.log('Signature Valid: ' + isValid);
    
    // Update payment record
    if (isValid) {
      updatePaymentRecord(data.razorpay_order_id, data.razorpay_payment_id, data.razorpay_signature);
    }
    
    return {
      success: true,
      verified: isValid
    };
  } catch (error) {
    Logger.log('❌ Error verifying payment: ' + error.toString());
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Save payment record
 */
function savePaymentRecord(razorpayOrder, customerData) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PAYMENTS);
    
    const paymentId = generateId('PAY');
    
    sheet.appendRow([
      paymentId,
      razorpayOrder.id,
      '', // Razorpay Payment ID - will be updated after payment
      '', // Signature - will be updated after verification
      customerData.customerId || '',
      customerData.customerName || '',
      customerData.customerMobile || '',
      razorpayOrder.amount / 100, // Convert paise to rupees
      razorpayOrder.currency,
      razorpayOrder.status,
      timestamp(),
      ''
    ]);
    
    Logger.log('✅ Payment record saved: ' + paymentId);
  } catch (error) {
    Logger.log('❌ Error saving payment record: ' + error.toString());
  }
}

/**
 * Update payment record after verification
 */
function updatePaymentRecord(orderId, paymentId, signature) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PAYMENTS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][1] === orderId) { // Match Razorpay Order ID
        sheet.getRange(i + 1, 3).setValue(paymentId); // Razorpay Payment ID
        sheet.getRange(i + 1, 4).setValue(signature); // Signature
        sheet.getRange(i + 1, 10).setValue('paid'); // Status
        sheet.getRange(i + 1, 12).setValue(timestamp()); // Verified At
        Logger.log('✅ Payment record updated');
        return;
      }
    }
  } catch (error) {
    Logger.log('❌ Error updating payment record: ' + error.toString());
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 📦 ORDERS MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Save new order
 */
function saveOrder(data) {
  try {
    Logger.log('📝 Saving order: ' + data.orderId);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    
    const items = typeof data.items === 'string' ? data.items : JSON.stringify(data.items);
    
    sheet.appendRow([
      data.orderId,
      data.customerId || '',
      data.customerName || '',
      data.customerMobile || '',
      items,
      data.subtotal || 0,
      data.deliveryCharge || 100,
      data.total || 0,
      data.paymentMethod || 'COD',
      data.paymentId || '',
      data.deliveryAddress || '',
      data.status || 'Pending',
      '', // Delivery Partner ID
      '', // Delivery Partner Name
      '', // Delivery Partner Mobile
      timestamp(),
      timestamp()
    ]);
    
    Logger.log('✅ Order saved successfully');
    
    // Update product stock
    if (data.items) {
      const itemsArray = typeof data.items === 'string' ? JSON.parse(data.items) : data.items;
      itemsArray.forEach(item => {
        updateProductStock({
          productId: item.id,
          change: -item.quantity
        });
      });
    }
    
    // Send notifications
    sendOrderNotifications(data);
    
    return { success: true, message: 'Order saved successfully' };
  } catch (error) {
    Logger.log('❌ Error saving order: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Get all orders
 */
function getOrders() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    const data = sheet.getDataRange().getValues();
    const orders = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue;
      
      orders.push({
        orderId: row[0],
        customerId: row[1],
        customerName: row[2],
        customerMobile: row[3],
        items: row[4] || '[]',
        subtotal: Number(row[5]) || 0,
        deliveryCharge: Number(row[6]) || 0,
        total: Number(row[7]) || 0,
        paymentMethod: row[8] || '',
        paymentId: row[9] || '',
        deliveryAddress: row[10] || '',
        status: row[11] || 'Pending',
        deliveryPartnerId: row[12] || '',
        deliveryPartnerName: row[13] || '',
        deliveryPartnerMobile: row[14] || '',
        createdAt: formatDate(row[15]),
        updatedAt: formatDate(row[16])
      });
    }
    
    Logger.log('✅ Orders fetched: ' + orders.length);
    return { success: true, orders: orders };
  } catch (error) {
    Logger.log('❌ Error fetching orders: ' + error.toString());
    return { success: false, error: error.toString(), orders: [] };
  }
}

/**
 * Update order status
 */
function updateOrderStatus(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.orderId) {
        sheet.getRange(i + 1, 12).setValue(data.status);
        sheet.getRange(i + 1, 17).setValue(timestamp());
        
        Logger.log('✅ Order status updated: ' + data.orderId + ' → ' + data.status);
        
        // Send SMS notification
        if (values[i][3]) { // Customer mobile
          sendStatusUpdateSMS(values[i][3], data.orderId, data.status);
        }
        
        return { success: true, message: 'Order status updated' };
      }
    }
    
    return { success: false, error: 'Order not found' };
  } catch (error) {
    Logger.log('❌ Error updating order status: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Assign delivery partner
 */
function assignDeliveryPartner(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.orderId) {
        sheet.getRange(i + 1, 12).setValue('Out for Delivery');
        sheet.getRange(i + 1, 13).setValue(data.deliveryPartnerId);
        sheet.getRange(i + 1, 14).setValue(data.deliveryPartnerName);
        sheet.getRange(i + 1, 15).setValue(data.deliveryPartnerMobile);
        sheet.getRange(i + 1, 17).setValue(timestamp());
        
        Logger.log('✅ Delivery partner assigned: ' + data.deliveryPartnerName);
        return { success: true, message: 'Delivery partner assigned' };
      }
    }
    
    return { success: false, error: 'Order not found' };
  } catch (error) {
    Logger.log('❌ Error assigning delivery partner: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🚚 DELIVERY PARTNERS MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all delivery partners
 */
function getDeliveryPartners() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.DELIVERY_PARTNERS);
    const data = sheet.getDataRange().getValues();
    const partners = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue;
      
      partners.push({
        id: row[0],
        name: row[1],
        mobile: row[2],
        password: row[3],
        vehicleType: row[4],
        vehicleNumber: row[5],
        status: row[6] || 'Available',
        currentOrders: row[7] || '',
        totalDeliveries: Number(row[8]) || 0,
        createdAt: formatDate(row[9])
      });
    }
    
    Logger.log('✅ Delivery partners fetched: ' + partners.length);
    return { success: true, partners: partners };
  } catch (error) {
    Logger.log('❌ Error fetching delivery partners: ' + error.toString());
    return { success: false, error: error.toString(), partners: [] };
  }
}

/**
 * Add delivery partner
 */
function addDeliveryPartner(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.DELIVERY_PARTNERS);
    
    const partnerId = generateId('DEL');
    
    sheet.appendRow([
      partnerId,
      data.name || '',
      data.mobile || '',
      data.password || '',
      data.vehicleType || '',
      data.vehicleNumber || '',
      'Available',
      '',
      0,
      timestamp()
    ]);
    
    Logger.log('✅ Delivery partner added: ' + partnerId);
    return { success: true, message: 'Delivery partner added', partnerId: partnerId };
  } catch (error) {
    Logger.log('❌ Error adding delivery partner: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Update delivery partner status
 */
function updateDeliveryPartnerStatus(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.DELIVERY_PARTNERS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.partnerId) {
        sheet.getRange(i + 1, 7).setValue(data.status);
        Logger.log('✅ Delivery partner status updated: ' + data.partnerId);
        return { success: true, message: 'Status updated' };
      }
    }
    
    return { success: false, error: 'Delivery partner not found' };
  } catch (error) {
    Logger.log('❌ Error updating delivery partner status: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 📱 SMS NOTIFICATIONS (INFOBIP)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Send SMS via Infobip
 */
function sendSMS(to, message) {
  try {
    // Clean and format phone number
    let phone = to.toString().replace(/\D/g, '');
    if (phone.length === 10) {
      phone = '91' + phone;
    }
    
    Logger.log('📱 Sending SMS to: ' + phone);
    
    const payload = {
      messages: [{
        destinations: [{ to: phone }],
        from: CONFIG.INFOBIP_SENDER,
        text: message
      }]
    };
    
    const options = {
      method: 'post',
      contentType: 'application/json',
      headers: {
        'Authorization': 'App ' + CONFIG.INFOBIP_API_KEY
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };
    
    const response = UrlFetchApp.fetch(CONFIG.INFOBIP_BASE_URL + '/sms/2/text/advanced', options);
    const result = JSON.parse(response.getContentText());
    
    Logger.log('✅ SMS sent successfully');
    return { success: true, result: result };
  } catch (error) {
    Logger.log('⚠️ SMS error: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Send order notifications
 */
function sendOrderNotifications(orderData) {
  try {
    // Customer SMS
    const customerMsg = `Hi ${orderData.customerName}! Your order ${orderData.orderId} of Rs.${orderData.total} has been placed successfully. We'll deliver it soon! 🍓 - HME's Berrysland`;
    sendSMS(orderData.customerMobile, customerMsg);
    
    // Admin SMS
    const adminMsg = `🔔 New Order! ID: ${orderData.orderId} | Customer: ${orderData.customerName} | Amount: Rs.${orderData.total} | Payment: ${orderData.paymentMethod}`;
    sendSMS(CONFIG.ADMIN_PHONE, adminMsg);
    
    Logger.log('✅ Order notifications sent');
  } catch (error) {
    Logger.log('⚠️ Error sending notifications: ' + error.toString());
  }
}

/**
 * Send status update SMS
 */
function sendStatusUpdateSMS(mobile, orderId, status) {
  try {
    const message = `Order ${orderId} status: ${status}. Thank you for choosing HME's Berrysland! 🍓 Support: ${CONFIG.SUPPORT_EMAIL}`;
    sendSMS(mobile, message);
  } catch (error) {
    Logger.log('⚠️ Error sending status SMS: ' + error.toString());
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 GENERIC UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Generic add to sheet
 */
function addToSheet(sheetName, data) {
  try {
    const sheet = getOrCreateSheet(sheetName);
    const values = Object.values(data);
    sheet.appendRow(values);
    
    Logger.log('✅ Data added to ' + sheetName);
    return { success: true, message: 'Data added successfully' };
  } catch (error) {
    Logger.log('❌ Error adding to sheet: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🧪 TEST FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Test backend functionality
 */
function testBackend() {
  Logger.log('🧪 Testing backend...');
  
  Logger.log('Test 1: Get Products');
  const products = getProducts();
  Logger.log('Products: ' + JSON.stringify(products).substring(0, 200));
  
  Logger.log('Test 2: Get Orders');
  const orders = getOrders();
  Logger.log('Orders: ' + JSON.stringify(orders).substring(0, 200));
  
  Logger.log('✅ Tests complete!');
}

/**
 * Test delete function manually
 * Replace 'PROD-XXX' with a real product ID to test
 */
function testDeleteFunction() {
  Logger.log('🧪 Testing Delete Function...');
  
  // CHANGE THIS TO A REAL PRODUCT ID FROM YOUR SHEET!
  const testProductId = 'PROD-001';
  
  Logger.log('Attempting to delete: ' + testProductId);
  
  const result = deleteFromSheet({
    sheetName: 'Products',
    id: testProductId
  });
  
  Logger.log('Result: ' + JSON.stringify(result, null, 2));
  
  if (result.success) {
    Logger.log('✅ DELETE TEST SUCCESSFUL!');
    Logger.log('Product was permanently deleted from sheet');
  } else {
    Logger.log('❌ DELETE TEST FAILED');
    Logger.log('Error: ' + result.error);
  }
}

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📖 HOW TO USE THIS SCRIPT
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * FIRST TIME SETUP:
 * 1. Run "initializeDatabase" function (creates all sheets with headers)
 * 2. Deploy as Web App (Deploy → New deployment → Web app)
 * 3. Execute as: Me
 * 4. Who has access: Anyone
 * 5. Copy deployment URL
 * 6. Update frontend /lib/constants.ts with URL
 * 
 * TESTING:
 * 1. Run "testBackend" to test basic functionality
 * 2. Run "testDeleteFunction" to test delete (change the product ID first!)
 * 3. Check Executions (clock icon) to see logs
 * 
 * DEPLOYING UPDATES:
 * 1. Make changes to code
 * 2. Save (Ctrl+S)
 * 3. Deploy → Manage deployments
 * 4. Click Edit (pencil icon)
 * 5. Version: New version
 * 6. Deploy
 * 
 * VERIFYING DELETE WORKS:
 * 1. Add a test product via admin dashboard
 * 2. Note the Product ID
 * 3. Delete it via admin dashboard
 * 4. Check Apps Script Executions (clock icon)
 * 5. Should see "DELETE SUCCESSFUL" in logs
 * 6. Check Products sheet - row should be gone
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 */
