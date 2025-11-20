/**
 * ========================================
 * HME's BERRYSLAND - GOOGLE APPS SCRIPT
 * Razorpay Payment Gateway Integration
 * ========================================
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Go to: https://script.google.com
 * 2. Create "New Project"
 * 3. Delete all default code
 * 4. Copy and paste THIS ENTIRE FILE
 * 5. Click "Deploy" → "New deployment"
 * 6. Type: "Web app"
 * 7. Execute as: "Me"
 * 8. Who has access: "Anyone"
 * 9. Click "Deploy"
 * 10. Copy the deployment URL
 * 11. Update GOOGLE_APPS_SCRIPT_URL in your frontend /lib/constants.ts
 * 
 * IMPORTANT: This script handles:
 * - Razorpay order creation
 * - Payment signature verification
 * - Secure key_secret storage
 */

// ========================================
// CONFIGURATION - UPDATE THESE VALUES
// ========================================

const RAZORPAY_KEY_ID = 'rzp_live_Rhcl18cEsz9wEB';
const RAZORPAY_KEY_SECRET = 'K4FkcvVPqbGju1yJbUO7HpBF';
const SHEET_ID = '1BRcEqv26LiSjh4DeWzy92vRM4m3mdTABsrsSsfR0hdg';

// ========================================
// MAIN HANDLER - DO NOT MODIFY
// ========================================

function doPost(e) {
  try {
    const params = JSON.parse(e.postData.contents);
    const action = params.action;

    console.log('Received action:', action);

    switch (action) {
      case 'createRazorpayOrder':
        return createRazorpayOrder(params);
      
      case 'verifyRazorpayPayment':
        return verifyRazorpayPayment(params);
      
      case 'addCustomer':
        return addCustomer(params);
      
      case 'addDeliveryPartner':
        return addDeliveryPartner(params);
      
      case 'addOrder':
        return addOrder(params);
      
      case 'updateOrderStatus':
        return updateOrderStatus(params);
      
      default:
        return jsonResponse({ success: false, error: 'Unknown action' });
    }
  } catch (error) {
    console.error('Error in doPost:', error);
    return jsonResponse({ 
      success: false, 
      error: error.toString(),
      message: 'Server error occurred'
    });
  }
}

function doGet(e) {
  try {
    const action = e.parameter.action;

    switch (action) {
      case 'getCustomers':
        return getCustomers();
      
      case 'getDeliveryPartners':
        return getDeliveryPartners();
      
      case 'getOrders':
        return getOrders();
      
      case 'getProducts':
        return getProducts();
      
      default:
        return jsonResponse({ success: false, error: 'Unknown action' });
    }
  } catch (error) {
    console.error('Error in doGet:', error);
    return jsonResponse({ 
      success: false, 
      error: error.toString() 
    });
  }
}

// ========================================
// RAZORPAY FUNCTIONS
// ========================================

/**
 * Create Razorpay Order
 */
function createRazorpayOrder(params) {
  try {
    const { amount, currency, receipt, customerId, customerName, customerEmail, customerMobile } = params;

    console.log('Creating Razorpay order:', { amount, receipt });

    // Razorpay API endpoint
    const url = 'https://api.razorpay.com/v1/orders';

    // Create order payload
    const payload = {
      amount: Math.round(amount * 100), // Convert to paise
      currency: currency || 'INR',
      receipt: receipt || `receipt_${Date.now()}`,
      notes: {
        customer_id: customerId,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_mobile: customerMobile
      }
    };

    // Create authorization header (Basic Auth)
    const authHeader = 'Basic ' + Utilities.base64Encode(RAZORPAY_KEY_ID + ':' + RAZORPAY_KEY_SECRET);

    // Make API request
    const options = {
      method: 'post',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    };

    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();

    console.log('Razorpay API Response Code:', responseCode);
    console.log('Razorpay API Response:', responseText);

    if (responseCode === 200) {
      const orderData = JSON.parse(responseText);
      return jsonResponse({
        success: true,
        order: orderData
      });
    } else {
      console.error('Razorpay error:', responseText);
      return jsonResponse({
        success: false,
        error: 'Failed to create Razorpay order',
        details: responseText
      });
    }
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    return jsonResponse({
      success: false,
      error: error.toString()
    });
  }
}

/**
 * Verify Razorpay Payment Signature
 */
function verifyRazorpayPayment(params) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = params;

    console.log('Verifying payment:', { razorpay_order_id, razorpay_payment_id });

    // Create signature string
    const signatureString = razorpay_order_id + '|' + razorpay_payment_id;

    // Generate expected signature using HMAC SHA256
    const expectedSignature = Utilities.computeHmacSha256Signature(
      Utilities.newBlob(signatureString).getBytes(),
      RAZORPAY_KEY_SECRET
    );

    // Convert to hex string
    const expectedSignatureHex = expectedSignature.map(function(byte) {
      return ('0' + (byte & 0xFF).toString(16)).slice(-2);
    }).join('');

    console.log('Expected signature:', expectedSignatureHex);
    console.log('Received signature:', razorpay_signature);

    // Verify signature
    const isValid = expectedSignatureHex === razorpay_signature;

    return jsonResponse({
      success: true,
      verified: isValid,
      message: isValid ? 'Payment verified successfully' : 'Payment verification failed'
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return jsonResponse({
      success: false,
      error: error.toString()
    });
  }
}

// ========================================
// GOOGLE SHEETS FUNCTIONS
// ========================================

function getSheet(sheetName) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  return sheet;
}

function addCustomer(params) {
  try {
    const sheet = getSheet('Customers');
    const { id, name, mobile, mail, password, doorNo, building, area, city, pincode, landmark } = params;

    sheet.appendRow([
      id,
      name,
      mobile,
      mail,
      password,
      doorNo,
      building,
      area,
      city,
      pincode,
      landmark,
      new Date().toISOString()
    ]);

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function getCustomers() {
  try {
    const sheet = getSheet('Customers');
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return jsonResponse({ success: true, customers: [] });
    }

    const customers = data.slice(1).map(row => ({
      id: row[0],
      name: row[1],
      mobile: row[2],
      mail: row[3],
      password: row[4],
      doorNo: row[5],
      building: row[6],
      area: row[7],
      city: row[8],
      pincode: row[9],
      landmark: row[10],
      createdAt: row[11]
    }));

    return jsonResponse({ success: true, customers });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function addDeliveryPartner(params) {
  try {
    const sheet = getSheet('DeliveryPartners');
    const { id, name, mobile, mail, password, vehicleNumber, licenseNumber } = params;

    sheet.appendRow([
      id,
      name,
      mobile,
      mail,
      password,
      vehicleNumber,
      licenseNumber,
      new Date().toISOString()
    ]);

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function getDeliveryPartners() {
  try {
    const sheet = getSheet('DeliveryPartners');
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return jsonResponse({ success: true, partners: [] });
    }

    const partners = data.slice(1).map(row => ({
      id: row[0],
      name: row[1],
      mobile: row[2],
      mail: row[3],
      password: row[4],
      vehicleNumber: row[5],
      licenseNumber: row[6],
      createdAt: row[7]
    }));

    return jsonResponse({ success: true, partners });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function addOrder(params) {
  try {
    const sheet = getSheet('Orders');
    const { 
      id, customerId, customerName, customerMobile, customerAddress,
      items, subtotal, deliveryCharge, total, paymentMethod, paymentId,
      status, deliveryPartnerId 
    } = params;

    sheet.appendRow([
      id,
      customerId,
      customerName,
      customerMobile,
      customerAddress,
      JSON.stringify(items),
      subtotal,
      deliveryCharge,
      total,
      paymentMethod,
      paymentId,
      status,
      deliveryPartnerId || '',
      new Date().toISOString(),
      '' // updatedAt
    ]);

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function getOrders() {
  try {
    const sheet = getSheet('Orders');
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return jsonResponse({ success: true, orders: [] });
    }

    const orders = data.slice(1).map(row => ({
      id: row[0],
      customerId: row[1],
      customerName: row[2],
      customerMobile: row[3],
      customerAddress: row[4],
      items: JSON.parse(row[5] || '[]'),
      subtotal: row[6],
      deliveryCharge: row[7],
      total: row[8],
      paymentMethod: row[9],
      paymentId: row[10],
      status: row[11],
      deliveryPartnerId: row[12],
      createdAt: row[13],
      updatedAt: row[14]
    }));

    return jsonResponse({ success: true, orders });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function updateOrderStatus(params) {
  try {
    const sheet = getSheet('Orders');
    const { orderId, status, deliveryPartnerId } = params;
    const data = sheet.getDataRange().getValues();

    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === orderId) {
        sheet.getRange(i + 1, 12).setValue(status); // status column
        if (deliveryPartnerId) {
          sheet.getRange(i + 1, 13).setValue(deliveryPartnerId); // deliveryPartnerId column
        }
        sheet.getRange(i + 1, 15).setValue(new Date().toISOString()); // updatedAt column
        return jsonResponse({ success: true });
      }
    }

    return jsonResponse({ success: false, error: 'Order not found' });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

function getProducts() {
  try {
    const sheet = getSheet('Products');
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      return jsonResponse({ success: true, products: [] });
    }

    const products = data.slice(1).map(row => ({
      id: row[0],
      name: row[1],
      description: row[2],
      mrp: row[3],
      sellingPrice: row[4],
      unit: row[5],
      image: row[6],
      category: row[7],
      inStock: row[8]
    }));

    return jsonResponse({ success: true, products });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

// ========================================
// HELPER FUNCTIONS
// ========================================

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
