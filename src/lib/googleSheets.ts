import { GOOGLE_APPS_SCRIPT_URL, SHEET_ID } from './constants';
import type { Customer, Product, Order, DeliveryPartner, Admin } from './types';

/**
 * ==============================================
 * GOOGLE SHEETS API - BULLETPROOF VERSION
 * ==============================================
 * 
 * This implementation uses NO-CORS mode for POST requests
 * because Google Apps Script doesn't support CORS in Figma iframe.
 * 
 * How it works:
 * 1. POST requests use mode: 'no-cors' (fire and forget)
 * 2. We can't read the response, but request IS sent
 * 3. Check Google Sheet or Apps Script Executions to verify
 * 4. GET requests use direct CSV export (no CORS issues)
 * 
 * ==============================================
 */

// Helper function to parse CSV
function parseCSV(csv: string): string[][] {
  const rows = csv.split('\n').map(row => {
    const cells: string[] = [];
    let currentCell = '';
    let inQuotes = false;
    
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        cells.push(currentCell.trim());
        currentCell = '';
      } else {
        currentCell += char;
      }
    }
    cells.push(currentCell.trim());
    
    return cells;
  }).filter(row => row.some(cell => cell !== ''));
  
  return rows;
}

/**
 * Submit data to Google Sheets
 * Uses no-cors mode - request is sent but response cannot be read
 */
export async function submitToSheet(sheetName: string, data: any): Promise<boolean> {
  try {
    console.log('');
    console.log('═══════════════════════════════════════════════════════');
    console.log('📤 SUBMITTING TO GOOGLE SHEETS');
    console.log('═══════════════════════════════════════════════════════');
    console.log('Sheet Name:', sheetName);
    console.log('Data Keys:', Object.keys(data).join(', '));
    console.log('URL:', GOOGLE_APPS_SCRIPT_URL);
    console.log('Mode: no-cors (required for Figma iframe)');
    console.log('───────────────────────────────────────────────────────');
    
    const payload = {
      action: 'add',
      sheetName,
      data,
    };
    
    console.log('📦 Payload Preview:');
    console.log('  - Action:', payload.action);
    console.log('  - Sheet:', payload.sheetName);
    console.log('  - Data Fields:', Object.keys(payload.data).length);
    console.log('───────────────────────────────────────────────────────');
    
    // Use no-cors mode - the request WILL be sent successfully
    // We just can't read the response due to CORS restrictions
    const startTime = Date.now();
    
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Critical for Figma iframe
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    
    const elapsed = Date.now() - startTime;
    
    console.log('');
    console.log('✅ REQUEST SENT SUCCESSFULLY!');
    console.log('⏱️  Time elapsed:', elapsed + 'ms');
    console.log('');
    console.log('⚠️  NOTE: Using no-cors mode');
    console.log('   ↳ Request was sent to Google Sheets');
    console.log('   ↳ Response cannot be read (browser security)');
    console.log('   ↳ This is NORMAL and EXPECTED!');
    console.log('');
    console.log('🔍 TO VERIFY DATA WAS SAVED:');
    console.log('   1. Open your Google Sheet');
    console.log('   2. Go to "' + sheetName + '" tab');
    console.log('   3. Refresh the page (F5)');
    console.log('   4. Look for your data');
    console.log('');
    console.log('🔍 OR CHECK APPS SCRIPT EXECUTIONS:');
    console.log('   1. Open Apps Script editor');
    console.log('   2. Click Executions icon (clock)');
    console.log('   3. Look for recent execution');
    console.log('   4. Check for success/error');
    console.log('═══════════════════════════════════════════════════════');
    console.log('');
    
    // Return true because request was sent successfully
    // The actual save happens server-side in Apps Script
    return true;
    
  } catch (error) {
    console.error('');
    console.error('═══════════════════════════════════════════════════════');
    console.error('❌ ERROR SUBMITTING TO GOOGLE SHEETS');
    console.error('═══════════════════════════════════════════════════════');
    console.error('Error:', error);
    console.error('═══════════════════════════════════════════════════════');
    console.error('');
    return false;
  }
}

/**
 * Delete data from Google Sheets
 */
export async function deleteFromSheet(sheetName: string, id: string): Promise<boolean> {
  try {
    console.log('');
    console.log('═══════════════════════════════════════════════════════');
    console.log('🗑️ DELETING FROM GOOGLE SHEETS');
    console.log('═══════════════════════════════════════════════════════');
    console.log('Sheet Name:', sheetName);
    console.log('ID to Delete:', id);
    console.log('URL:', GOOGLE_APPS_SCRIPT_URL);
    console.log('───────────────────────────────────────────────────────');
    
    const payload = {
      action: 'delete',
      sheetName,
      id,
    };
    
    console.log('📦 Delete Payload:', JSON.stringify(payload, null, 2));
    
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    
    console.log('');
    console.log('✅ DELETE REQUEST SENT SUCCESSFULLY!');
    console.log('');
    console.log('⚠️  NOTE: Using no-cors mode');
    console.log('   ↳ Request was sent to Google Sheets');
    console.log('   ↳ Response cannot be read (browser security)');
    console.log('   ↳ This is NORMAL and EXPECTED!');
    console.log('');
    console.log('🔍 TO VERIFY DELETION:');
    console.log('   1. Open your Google Sheet');
    console.log('   2. Go to "' + sheetName + '" tab');
    console.log('   3. Refresh the page (F5)');
    console.log('   4. Look for ID: ' + id);
    console.log('   5. Row should be deleted');
    console.log('');
    console.log('🔍 OR CHECK APPS SCRIPT EXECUTIONS:');
    console.log('   1. Open Apps Script editor');
    console.log('   2. Click Executions icon (clock)');
    console.log('   3. Look for "delete" execution');
    console.log('   4. Check for success/error');
    console.log('═══════════════════════════════════════════════════════');
    console.log('');
    
    return true;
    
  } catch (error) {
    console.error('');
    console.error('═══════════════════════════════════════════════════════');
    console.error('❌ ERROR DELETING FROM GOOGLE SHEETS');
    console.error('═══════════════════════════════════════════════════════');
    console.error('Error:', error);
    console.error('═══════════════════════════════════════════════════════');
    console.error('');
    return false;
  }
}

/**
 * Fetch customers using CSV export (no CORS issues)
 * Columns: ID, NAME, MOBILE, MAIL, PASSWORD, DOOR NO, BUILDING, AREA/STREET, CITY, PINCODE, LANDMARK, Latitude, Longitude, Created At
 */
export async function fetchCustomers(): Promise<Customer[]> {
  try {
    console.log('🔄 Fetching customers from Google Sheets CSV...');
    console.log('📡 Sheet ID:', SHEET_ID);
    
    const csvUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Customers`;
    console.log('📡 CSV URL:', csvUrl);
    
    const response = await fetch(csvUrl);
    
    if (!response.ok) {
      console.error('❌ CSV response not OK:', response.status);
      return [];
    }
    
    const csvText = await response.text();
    console.log('📄 CSV received, length:', csvText.length);
    
    const rows = parseCSV(csvText);
    console.log(`📊 Total rows: ${rows.length}`);
    
    if (rows.length <= 1) {
      console.warn('⚠️ No customer data rows found (only header or empty)');
      return [];
    }
    
    // Log header for debugging
    console.log('📋 CSV Header:', rows[0]);
    
    const customers = rows.slice(1).map(row => {
      const customer = {
        id: row[0] || '',
        name: row[1] || '',
        mobile: row[2] || '',
        mail: row[3] || '',
        password: row[4] || '',
        doorNo: row[5] || '',
        building: row[6] || '',
        areaStreet: row[7] || '',
        city: row[8] || '',
        pincode: row[9] || '',
        landmark: row[10] || '',
        latitude: row[11] || '',
        longitude: row[12] || '',
        createdAt: row[13] || '',
      };
      
      console.log(`✅ Customer: ${customer.id} | ${customer.name} | ${customer.mobile}`);
      
      return customer;
    });
    
    console.log(`✅ Loaded ${customers.length} customers from Google Sheets`);
    return customers;
  } catch (error) {
    console.error('❌ Error fetching customers:', error);
    return [];
  }
}

/**
 * Fetch products using CSV export (FALLBACK - always works)
 * Columns: Product ID, Name, Price, Unit, Category, Image, Stock, Active
 */
export async function fetchProducts(): Promise<Product[]> {
  try {
    console.log('🔄 Fetching products from Google Sheets CSV...');
    console.log('📡 Sheet ID:', SHEET_ID);
    
    const csvUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Products`;
    console.log('📡 CSV URL:', csvUrl);
    
    const response = await fetch(csvUrl);
    
    if (!response.ok) {
      console.error('❌ CSV response not OK:', response.status);
      return [];
    }
    
    const csvText = await response.text();
    console.log('📄 CSV received, length:', csvText.length);
    
    const rows = parseCSV(csvText);
    console.log(`📊 Total rows: ${rows.length}`);
    
    if (rows.length <= 1) {
      console.warn('⚠️ No product data rows found (only header or empty)');
      return [];
    }
    
    // Log header for debugging
    console.log('📋 CSV Header:', rows[0]);
    
    // Skip header row, parse data rows
    // Columns: Product ID (0), Name (1), Price (2), Unit (3), Category (4), Image (5), Stock (6), Active (7)
    const products: Product[] = rows.slice(1)
      .filter(row => {
        // Filter out empty rows and inactive products
        const isNotEmpty = row[0] && row[0].trim() !== '';
        const isActive = !row[7] || row[7].trim().toLowerCase() === 'true' || row[7].trim() === 'TRUE';
        
        if (isNotEmpty && !isActive) {
          console.log(`⏭️ Skipping inactive product: ${row[0]} - ${row[1]}`);
        }
        
        return isNotEmpty && isActive;
      })
      .map(row => {
        const product = {
          id: row[0] || '',
          name: row[1] || '',
          description: row[4] || '', // Use category as description
          purchasePrice: Number(row[2]) || 0,
          sellingPrice: Number(row[2]) || 0, // Use same price for both
          imageUrl: row[5] || '',
          category: row[4] || '',
          quantity: Number(row[6]) || 0, // Stock column
        };
        
        console.log(`✅ Product: ${product.id} | ${product.name} | Stock: ${product.quantity} | Price: ₹${product.sellingPrice}`);
        
        return product;
      });
    
    console.log(`✅ Loaded ${products.length} active products from Google Sheets`);
    return products;
    
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    return [];
  }
}

/**
 * Fetch orders using CSV export (no CORS issues)
 */
export async function fetchOrders(): Promise<Order[]> {
  try {
    console.log('🔄 Fetching orders from Google Sheets CSV...');
    
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Orders`
    );
    
    if (!response.ok) {
      console.error('❌ Response not OK:', response.status);
      return [];
    }
    
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    console.log(`📊 Found ${rows.length - 1} order rows`);
    
    if (rows.length <= 1) return [];
    
    const orders = rows.slice(1).map(row => {
      // Safely parse items JSON
      let items = [];
      try {
        const itemsStr = row[5] || '[]'; // Column F (index 5) - "Items "
        if (itemsStr && itemsStr.trim() !== '') {
          items = JSON.parse(itemsStr);
        }
      } catch (e) {
        console.warn('Could not parse order items:', row[0]);
        items = [];
      }
      
      return {
        orderId: row[0] || '',
        customerId: row[1] || '',
        customerName: row[2] || '',
        customerMobile: row[3] || '',
        deliveryAddress: row[4] || '',
        items: items,
        total: parseFloat(row[6]) || 0,
        paymentId: row[7] || '',
        paymentStatus: row[8] || '',
        orderStatus: (row[9] || 'Pending') as any,
        deliveryPartnerId: row[10] || undefined,
        deliveryPartnerName: row[11] || undefined,
        deliveryPartnerMobile: row[12] || undefined,
        createdAt: row[13] || '',
        updatedAt: row[14] || row[13] || '',
      };
    }).filter(order => order.orderId); // Filter out empty rows
    
    console.log(`✅ Parsed ${orders.length} valid orders`);
    
    // Deduplicate orders - keep only the latest version of each order
    const orderMap = new Map<string, Order>();
    orders.forEach(order => {
      const existing = orderMap.get(order.orderId);
      if (!existing || new Date(order.updatedAt) > new Date(existing.updatedAt)) {
        orderMap.set(order.orderId, order);
      }
    });
    
    return Array.from(orderMap.values());
  } catch (error) {
    console.error('❌ Error fetching orders:', error);
    return [];
  }
}

/**
 * Fetch delivery partners using CSV export (no CORS issues)
 */
export async function fetchDeliveryPartners(): Promise<DeliveryPartner[]> {
  try {
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=DeliveryPartners`
    );
    
    if (!response.ok) return [];
    
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    if (rows.length <= 1) return [];
    
    return rows.slice(1).map(row => ({
      id: row[0] || '',
      name: row[1] || '',
      mobile: row[2] || '',
      password: row[3] || '',
      isAvailable: String(row[4] || '').toLowerCase() === 'true',
    }));
  } catch (error) {
    console.error('Error fetching delivery partners:', error);
    return [];
  }
}

/**
 * Fetch admins using CSV export (no CORS issues)
 */
export async function fetchAdmins(): Promise<Admin[]> {
  try {
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Admins`
    );
    
    if (!response.ok) return [];
    
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    if (rows.length <= 1) return [];
    
    // Column order from backend: Admin ID, Username, Password, Name, Email, Mobile, Created At
    return rows.slice(1).map(row => ({
      id: row[0] || '',
      username: row[1] || '', // Column B - Username
      password: row[2] || '', // Column C - Password
      name: row[3] || '', // Column D - Name
      email: row[4] || '', // Column E - Email
      mobile: row[5] || '', // Column F - Mobile
      createdAt: row[6] || '', // Column G - Created At
    }));
  } catch (error) {
    console.error('Error fetching admins:', error);
    return [];
  }
}

/**
 * Update product quantity
 */
export async function updateProductQuantity(productId: string, newQuantity: number): Promise<boolean> {
  try {
    const payload = {
      action: 'updateQuantity',
      sheetName: 'Products',
      data: {
        productId,
        newQuantity,
      },
    };
    
    await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    
    console.log(`✅ Quantity update request sent for product ${productId}`);
    return true;
  } catch (error) {
    console.error('Error updating product quantity:', error);
    return false;
  }
}

/**
 * Update order with delivery partner assignment
 */
export async function updateOrderWithDelivery(
  order: Order,
  deliveryPartnerId: string,
  deliveryPartnerName: string,
  deliveryPartnerMobile: string
): Promise<boolean> {
  try {
    console.log('=== 🚚 UPDATING ORDER WITH DELIVERY PARTNER ===');
    console.log('Order ID:', order.orderId);
    console.log('Delivery Partner:', deliveryPartnerName);
    
    // Create updated order with new delivery partner info
    const updatedOrder = {
      orderId: order.orderId,
      customerId: order.customerId,
      customerName: order.customerName,
      customerMobile: order.customerMobile,
      deliveryAddress: order.deliveryAddress,
      items: JSON.stringify(order.items), // Stringify items for Google Sheets
      total: order.total,
      paymentId: order.paymentId,
      paymentStatus: order.paymentStatus,
      orderStatus: 'Out for Delivery',
      deliveryPartnerId,
      deliveryPartnerName,
      deliveryPartnerMobile,
      createdAt: order.createdAt,
      updatedAt: new Date().toISOString(),
    };
    
    // Submit the updated order
    return await submitToSheet('Orders', updatedOrder);
  } catch (error) {
    console.error('❌ Error updating order with delivery:', error);
    return false;
  }
}

/**
 * Update order status only
 */
export async function updateOrderStatus(order: Order, status: string): Promise<boolean> {
  try {
    console.log('=== 📝 UPDATING ORDER STATUS ===');
    console.log('Order ID:', order.orderId);
    console.log('New Status:', status);
    
    // Create updated order with new status
    const updatedOrder = {
      orderId: order.orderId,
      customerId: order.customerId,
      customerName: order.customerName,
      customerMobile: order.customerMobile,
      deliveryAddress: order.deliveryAddress,
      items: JSON.stringify(order.items), // Stringify items for Google Sheets
      total: order.total,
      paymentId: order.paymentId,
      paymentStatus: order.paymentStatus,
      orderStatus: status,
      deliveryPartnerId: order.deliveryPartnerId,
      deliveryPartnerName: order.deliveryPartnerName,
      deliveryPartnerMobile: order.deliveryPartnerMobile,
      createdAt: order.createdAt,
      updatedAt: new Date().toISOString(),
    };
    
    // Submit the updated order
    return await submitToSheet('Orders', updatedOrder);
  } catch (error) {
    console.error('❌ Error updating order status:', error);
    return false;
  }
}