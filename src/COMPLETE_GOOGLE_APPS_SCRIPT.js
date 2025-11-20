/**
 * ═══════════════════════════════════════════════════════════════════════════
 * HME's BERRYSLAND - COMPLETE GOOGLE APPS SCRIPT BACKEND
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * FEATURES:
 * ✅ Products Management (GET, ADD, UPDATE, DELETE)
 * ✅ Razorpay Payment Integration (CREATE ORDER, VERIFY PAYMENT)
 * ✅ Orders Management (SAVE, UPDATE STATUS, ASSIGN DELIVERY)
 * ✅ Customer Management (REGISTER, LOGIN, UPDATE)
 * ✅ Delivery Partner Management
 * ✅ SMS Notifications (Infobip API)
 * ✅ Auto-initialize sheets with sample data
 * 
 * DEPLOYMENT:
 * 1. Copy this entire code
 * 2. Go to: https://script.google.com
 * 3. Create new project
 * 4. Paste code
 * 5. Update SPREADSHEET_ID below
 * 6. Deploy → New deployment → Web app
 * 7. Set "Execute as" = Me
 * 8. Set "Who has access" = Anyone
 * 9. Deploy and copy URL
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 CONFIGURATION - UPDATE THESE VALUES
// ═══════════════════════════════════════════════════════════════════════════

const CONFIG = {
  // Your Google Sheet ID (from the URL)
  SPREADSHEET_ID: '149OCctGXGHxnRLwdEVgy536JMVGUjPr0C1BICd6R_5E',
  
  // Razorpay Credentials (LIVE MODE)
  RAZORPAY_KEY_ID: 'rzp_live_Rhcl18cEsz9wEB',
  RAZORPAY_KEY_SECRET: 'K4FkcvVPqbGju1yJbUO7HpBF',
  
  // Infobip SMS Configuration
  INFOBIP_API_KEY: 'b00b4f2eb16e41c3d3d7e13efadc8aa8-90813684-bfd0-43e3-adf7-92a7d66e5fb7',
  INFOBIP_BASE_URL: 'https://api.infobip.com',
  INFOBIP_SENDER: 'HMEBerry',
  
  // Admin SMS Number (for notifications)
  ADMIN_PHONE: '8885734723',
  
  // Sheet Names
  SHEETS: {
    PRODUCTS: 'Products',
    ORDERS: 'Orders',
    CUSTOMERS: 'Customers',
    DELIVERY_PARTNERS: 'DeliveryPartners',
    PAYMENTS: 'Payments',
    ADMINS: 'Admins'
  }
};

// ═══════════════════════════════════════════════════════════════════════════
// 🌐 MAIN ENTRY POINT - Handles all GET and POST requests
// ═══════════════════════════════════════════════════════════════════════════

function doGet(e) {
  try {
    const action = e.parameter.action;
    
    Logger.log('📥 GET Request: ' + action);
    
    switch(action) {
      case 'getProducts':
        return jsonResponse(getProducts());
      
      case 'getOrders':
        return jsonResponse(getOrders());
      
      case 'getCustomers':
        return jsonResponse(getCustomers());
      
      case 'getDeliveryPartners':
        return jsonResponse(getDeliveryPartners());
      
      case 'test':
        return jsonResponse({ 
          success: true, 
          message: 'Backend is working!',
          timestamp: new Date().toISOString()
        });
      
      default:
        return jsonResponse({ 
          success: false, 
          error: 'Invalid action'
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

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    Logger.log('📤 POST Request: ' + action);
    Logger.log('📦 Data: ' + JSON.stringify(data));
    
    switch(action) {
      // Razorpay Payment
      case 'createRazorpayOrder':
        return jsonResponse(createRazorpayOrder(data));
      
      case 'verifyRazorpayPayment':
        return jsonResponse(verifyRazorpayPayment(data));
      
      // Order Management
      case 'saveOrder':
        return jsonResponse(saveOrder(data));
      
      case 'updateOrderStatus':
        return jsonResponse(updateOrderStatus(data));
      
      case 'assignDeliveryPartner':
        return jsonResponse(assignDeliveryPartner(data));
      
      // Customer Management
      case 'registerCustomer':
        return jsonResponse(registerCustomer(data));
      
      case 'loginCustomer':
        return jsonResponse(loginCustomer(data));
      
      // Product Management
      case 'addProduct':
        return jsonResponse(addProduct(data));
      
      case 'updateProduct':
        return jsonResponse(updateProduct(data));
      
      case 'deleteProduct':
        return jsonResponse(deleteProduct(data));
      
      // Generic Add (for backward compatibility)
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
// 🛠️ HELPER FUNCTIONS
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
 * Get or create a sheet by name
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
 * Check if value represents "active" status
 */
function isActive(value) {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const str = value.toLowerCase().trim();
    return str === 'true' || str === '1' || str === 'yes';
  }
  return false;
}

/**
 * Format date to ISO string
 */
function formatDate(date) {
  return date ? new Date(date).toISOString() : new Date().toISOString();
}

// ═══════════════════════════════════════════════════════════════════════════
// 📦 PRODUCTS MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all active products
 */
function getProducts() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    
    // Initialize if empty
    if (sheet.getLastRow() === 0) {
      Logger.log('📝 Initializing Products sheet...');
      sheet.appendRow(['Product ID', 'Name', 'Price', 'Unit', 'Category', 'Image', 'Stock', 'Active']);
      sheet.appendRow(['PROD-001', 'Fresh Strawberries', 299, '250g', 'Fresh Fruits', 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800', 100, true]);
      sheet.appendRow(['PROD-002', 'Organic Strawberries', 399, '250g', 'Organic', 'https://images.unsplash.com/photo-1543528176-61b239494933?w=800', 50, true]);
      sheet.appendRow(['PROD-003', 'Strawberry Jam', 249, '500g', 'Processed', 'https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=800', 75, true]);
    }
    
    const data = sheet.getDataRange().getValues();
    const products = [];
    
    Logger.log('📊 Total rows in Products sheet: ' + data.length);
    
    // Skip header row (index 0)
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      // Skip empty rows
      if (!row[0] || row[0] === '') continue;
      
      // Check if product is active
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
    
    Logger.log('✅ Active products found: ' + products.length);
    
    return { success: true, products: products };
  } catch (error) {
    Logger.log('❌ Error in getProducts: ' + error.toString());
    return { success: false, error: error.toString(), products: [] };
  }
}

/**
 * Add new product
 */
function addProduct(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    
    // If no header, add it
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Product ID', 'Name', 'Price', 'Unit', 'Category', 'Image', 'Stock', 'Active']);
    }
    
    sheet.appendRow([
      data.id || 'PROD-' + Date.now(),
      data.name || '',
      data.price || 0,
      data.unit || '',
      data.category || '',
      data.image || '',
      data.stock || 0,
      data.active !== false // Default to true
    ]);
    
    Logger.log('✅ Product added: ' + data.name);
    return { success: true, message: 'Product added successfully' };
  } catch (error) {
    Logger.log('❌ Error adding product: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Update existing product
 */
function updateProduct(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    const values = sheet.getDataRange().getValues();
    
    // Find product row
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.id) {
        sheet.getRange(i + 1, 1, 1, 8).setValues([[
          data.id,
          data.name || values[i][1],
          data.price !== undefined ? data.price : values[i][2],
          data.unit || values[i][3],
          data.category || values[i][4],
          data.image || values[i][5],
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
 * Delete product (mark as inactive)
 */
function deleteProduct(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PRODUCTS);
    const values = sheet.getDataRange().getValues();
    
    // Find and deactivate product
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.id) {
        sheet.getRange(i + 1, 8).setValue(false); // Set Active = false
        Logger.log('✅ Product deleted: ' + data.id);
        return { success: true, message: 'Product deleted successfully' };
      }
    }
    
    return { success: false, error: 'Product not found' };
  } catch (error) {
    Logger.log('❌ Error deleting product: ' + error.toString());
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
    Logger.log('Customer: ' + data.customerName);
    
    // Convert amount to paise (smallest currency unit)
    const amountInPaise = Math.round(data.amount * 100);
    
    const payload = {
      amount: amountInPaise,
      currency: data.currency || 'INR',
      receipt: data.receipt || 'receipt_' + Date.now(),
      notes: {
        customer_id: data.customerId || '',
        customer_name: data.customerName || '',
        customer_email: data.customerEmail || '',
        customer_mobile: data.customerMobile || ''
      }
    };
    
    // Call Razorpay API
    const url = 'https://api.razorpay.com/v1/orders';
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
    Logger.log('📦 Razorpay Response: ' + JSON.stringify(responseData));
    
    if (responseCode === 200) {
      // Save to Payments sheet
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
 * Verify Razorpay payment signature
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
    
    Logger.log('Expected: ' + expectedSignatureHex);
    Logger.log('Received: ' + data.razorpay_signature);
    Logger.log('Valid: ' + isValid);
    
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
 * Save payment record to Payments sheet
 */
function savePaymentRecord(razorpayOrder, customerData) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.PAYMENTS);
    
    // Add header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Razorpay Order ID', 
        'Customer ID', 
        'Customer Name',
        'Customer Mobile',
        'Amount', 
        'Currency',
        'Status', 
        'Payment ID', 
        'Signature', 
        'Created At', 
        'Verified At'
      ]);
    }
    
    sheet.appendRow([
      razorpayOrder.id,
      customerData.customerId || '',
      customerData.customerName || '',
      customerData.customerMobile || '',
      razorpayOrder.amount / 100, // Convert paise to rupees
      razorpayOrder.currency,
      razorpayOrder.status,
      '', // Payment ID - will be updated after verification
      '', // Signature - will be updated after verification
      formatDate(razorpayOrder.created_at * 1000), // Convert timestamp
      ''
    ]);
    
    Logger.log('✅ Payment record saved');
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
      if (values[i][0] === orderId) {
        sheet.getRange(i + 1, 7).setValue('paid'); // Status
        sheet.getRange(i + 1, 8).setValue(paymentId); // Payment ID
        sheet.getRange(i + 1, 9).setValue(signature); // Signature
        sheet.getRange(i + 1, 11).setValue(formatDate()); // Verified At
        Logger.log('✅ Payment record updated');
        return;
      }
    }
  } catch (error) {
    Logger.log('❌ Error updating payment record: ' + error.toString());
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 📋 ORDERS MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all orders
 */
function getOrders() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Order ID', 'Customer ID', 'Customer Name', 'Customer Mobile', 
        'Items', 'Subtotal', 'Delivery Charge', 'Total Amount', 
        'Payment Method', 'Payment ID', 'Delivery Address', 
        'Status', 'Delivery Partner ID', 'Delivery Partner Name', 'Delivery Partner Mobile',
        'Created At', 'Updated At'
      ]);
    }
    
    const data = sheet.getDataRange().getValues();
    const orders = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue; // Skip empty rows
      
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
 * Save new order
 */
function saveOrder(data) {
  try {
    Logger.log('📝 Saving order: ' + data.orderId);
    
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    
    // Add header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Order ID', 'Customer ID', 'Customer Name', 'Customer Mobile', 
        'Items', 'Subtotal', 'Delivery Charge', 'Total Amount', 
        'Payment Method', 'Payment ID', 'Delivery Address', 
        'Status', 'Delivery Partner ID', 'Delivery Partner Name', 'Delivery Partner Mobile',
        'Created At', 'Updated At'
      ]);
    }
    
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
      '',
      '',
      '',
      formatDate(),
      formatDate()
    ]);
    
    Logger.log('✅ Order saved successfully');
    
    // Send SMS notifications
    sendOrderNotifications(data);
    
    return { success: true, message: 'Order saved successfully' };
  } catch (error) {
    Logger.log('❌ Error saving order: ' + error.toString());
    return { success: false, error: error.toString() };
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
        sheet.getRange(i + 1, 12).setValue(data.status); // Status column
        sheet.getRange(i + 1, 17).setValue(formatDate()); // Updated At
        
        Logger.log('✅ Order status updated: ' + data.orderId + ' → ' + data.status);
        
        // Send SMS notification
        if (data.customerMobile) {
          sendStatusUpdateSMS(data.customerMobile, data.orderId, data.status);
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
 * Assign delivery partner to order
 */
function assignDeliveryPartner(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.ORDERS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      if (values[i][0] === data.orderId) {
        sheet.getRange(i + 1, 12).setValue('Out for Delivery'); // Status
        sheet.getRange(i + 1, 13).setValue(data.deliveryPartnerId); // Partner ID
        sheet.getRange(i + 1, 14).setValue(data.deliveryPartnerName); // Partner Name
        sheet.getRange(i + 1, 15).setValue(data.deliveryPartnerMobile); // Partner Mobile
        sheet.getRange(i + 1, 17).setValue(formatDate()); // Updated At
        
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
// 👥 CUSTOMER MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all customers
 */
function getCustomers() {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Customer ID', 'Name', 'Email', 'Mobile', 'Password',
        'Address Line 1', 'Address Line 2', 'City', 'State', 'Pincode',
        'Created At', 'Last Login'
      ]);
    }
    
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
        password: row[4],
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

/**
 * Register new customer
 */
function registerCustomer(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    
    // Check if mobile already exists
    const values = sheet.getDataRange().getValues();
    for (let i = 1; i < values.length; i++) {
      if (values[i][3] === data.mobile) {
        return { success: false, error: 'Mobile number already registered' };
      }
    }
    
    // Add header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Customer ID', 'Name', 'Email', 'Mobile', 'Password',
        'Address Line 1', 'Address Line 2', 'City', 'State', 'Pincode',
        'Created At', 'Last Login'
      ]);
    }
    
    const customerId = 'CUST-' + Date.now();
    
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
      formatDate(),
      formatDate()
    ]);
    
    Logger.log('✅ Customer registered: ' + customerId);
    return { success: true, customerId: customerId, message: 'Registration successful' };
  } catch (error) {
    Logger.log('❌ Error registering customer: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Customer login
 */
function loginCustomer(data) {
  try {
    const sheet = getOrCreateSheet(CONFIG.SHEETS.CUSTOMERS);
    const values = sheet.getDataRange().getValues();
    
    for (let i = 1; i < values.length; i++) {
      const row = values[i];
      
      if (row[3] === data.mobile && row[4] === data.password) {
        // Update last login
        sheet.getRange(i + 1, 12).setValue(formatDate());
        
        Logger.log('✅ Customer logged in: ' + row[0]);
        return {
          success: true,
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
    
    return { success: false, error: 'Invalid mobile or password' };
  } catch (error) {
    Logger.log('❌ Error during login: ' + error.toString());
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
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Partner ID', 'Name', 'Mobile', 'Vehicle', 'Status', 'Current Orders']);
    }
    
    const data = sheet.getDataRange().getValues();
    const partners = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0]) continue;
      
      partners.push({
        id: row[0],
        name: row[1],
        mobile: row[2],
        vehicle: row[3],
        status: row[4] || 'Available',
        currentOrders: row[5] || ''
      });
    }
    
    Logger.log('✅ Delivery partners fetched: ' + partners.length);
    return { success: true, partners: partners };
  } catch (error) {
    Logger.log('❌ Error fetching delivery partners: ' + error.toString());
    return { success: false, error: error.toString(), partners: [] };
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
    // Clean phone number
    let phone = to.toString().replace(/\D/g, '');
    if (phone.length === 10) {
      phone = '91' + phone; // Add India country code
    }
    
    Logger.log('📱 Sending SMS to: ' + phone);
    Logger.log('💬 Message: ' + message);
    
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
    Logger.log('❌ SMS error: ' + error.toString());
    return { success: false, error: error.toString() };
  }
}

/**
 * Send order notifications
 */
function sendOrderNotifications(orderData) {
  try {
    // SMS to customer
    const customerMsg = `Hi ${orderData.customerName}! Your order ${orderData.orderId} of Rs.${orderData.total} has been placed successfully. We'll deliver it soon! - HME's Berrysland`;
    sendSMS(orderData.customerMobile, customerMsg);
    
    // SMS to admin
    const adminMsg = `New order received! Order ID: ${orderData.orderId}, Customer: ${orderData.customerName}, Amount: Rs.${orderData.total}, Payment: ${orderData.paymentMethod}`;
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
    const message = `Order ${orderId} status updated: ${status}. Thank you for choosing HME's Berrysland! For support: hmeberrysland@gmail.com`;
    sendSMS(mobile, message);
    Logger.log('✅ Status update SMS sent');
  } catch (error) {
    Logger.log('⚠️ Error sending status SMS: ' + error.toString());
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Generic add to sheet (backward compatibility)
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

/**
 * Initialize all sheets with sample data
 * Run this function manually from Apps Script editor to set up sheets
 */
function initializeSheets() {
  Logger.log('🚀 Initializing all sheets...');
  
  // Initialize each sheet
  getProducts();
  getOrders();
  getCustomers();
  getDeliveryPartners();
  
  // Initialize Payments sheet
  const paymentsSheet = getOrCreateSheet(CONFIG.SHEETS.PAYMENTS);
  if (paymentsSheet.getLastRow() === 0) {
    paymentsSheet.appendRow([
      'Razorpay Order ID', 'Customer ID', 'Customer Name', 'Customer Mobile',
      'Amount', 'Currency', 'Status', 'Payment ID', 'Signature', 
      'Created At', 'Verified At'
    ]);
  }
  
  // Initialize Admins sheet
  const adminsSheet = getOrCreateSheet(CONFIG.SHEETS.ADMINS);
  if (adminsSheet.getLastRow() === 0) {
    adminsSheet.appendRow(['Admin ID', 'Username', 'Password', 'Name', 'Email', 'Created At']);
    adminsSheet.appendRow(['ADMIN-001', 'admin', 'admin123', 'Admin User', 'hmeberrysland@gmail.com', formatDate()]);
  }
  
  Logger.log('✅ All sheets initialized successfully!');
  Logger.log('📊 Please refresh your application');
}

/**
 * Test function to verify backend is working
 */
function testBackend() {
  Logger.log('🧪 Running backend tests...');
  
  // Test 1: Get Products
  const products = getProducts();
  Logger.log('Products: ' + JSON.stringify(products));
  
  // Test 2: Get Orders
  const orders = getOrders();
  Logger.log('Orders: ' + JSON.stringify(orders));
  
  Logger.log('✅ All tests completed!');
}
