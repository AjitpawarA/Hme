import { PHONEPE_MERCHANT_ID, PHONEPE_SALT_KEY, PHONEPE_SALT_INDEX, PHONEPE_MODE, isPhonePeConfigured } from './constants';

// PhonePe API endpoints
const PHONEPE_PRODUCTION_URL = 'https://api.phonepe.com/apis/hermes';
const PHONEPE_UAT_URL = 'https://api-preprod.phonepe.com/apis/pg-sandbox'; // For testing

// Get the correct base URL based on mode
const getPhonePeBaseUrl = () => {
  return PHONEPE_MODE === 'production' ? PHONEPE_PRODUCTION_URL : PHONEPE_UAT_URL;
};

interface PhonePePaymentRequest {
  merchantId: string;
  merchantTransactionId: string;
  merchantUserId: string;
  amount: number; // in paise (1 rupee = 100 paise)
  redirectUrl: string;
  redirectMode: string;
  callbackUrl: string;
  mobileNumber: string;
  paymentInstrument: {
    type: string;
  };
}

/**
 * Generate SHA256 hash for PhonePe API
 */
async function generateChecksum(payload: string, endpoint: string): Promise<string> {
  const string = payload + endpoint + PHONEPE_SALT_KEY;
  
  // Convert string to Uint8Array
  const encoder = new TextEncoder();
  const data = encoder.encode(string);
  
  // Generate SHA256 hash
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  
  // Convert buffer to hex string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  
  return hashHex + '###' + PHONEPE_SALT_INDEX;
}

/**
 * Initiate PhonePe payment
 */
export async function initiatePhonePePayment(
  orderId: string,
  customerId: string,
  amount: number,
  mobileNumber: string
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    // Convert amount to paise
    const amountInPaise = Math.round(amount * 100);
    
    // Create payment request
    const paymentRequest: PhonePePaymentRequest = {
      merchantId: PHONEPE_MERCHANT_ID,
      merchantTransactionId: orderId,
      merchantUserId: customerId,
      amount: amountInPaise,
      redirectUrl: `${window.location.origin}/payment-callback`,
      redirectMode: 'REDIRECT',
      callbackUrl: `${window.location.origin}/api/phonepe-callback`,
      mobileNumber: mobileNumber,
      paymentInstrument: {
        type: 'PAY_PAGE', // This will show all payment options including UPI
      },
    };

    // Convert payload to base64
    const payloadString = JSON.stringify(paymentRequest);
    const base64Payload = btoa(payloadString);
    
    // Generate checksum
    const endpoint = '/pg/v1/pay';
    const checksum = await generateChecksum(base64Payload, endpoint);
    
    // Make API request
    const response = await fetch(`${getPhonePeBaseUrl()}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-VERIFY': checksum,
      },
      body: JSON.stringify({
        request: base64Payload,
      }),
    });

    const result = await response.json();

    if (result.success && result.data?.instrumentResponse?.redirectInfo?.url) {
      return {
        success: true,
        url: result.data.instrumentResponse.redirectInfo.url,
      };
    } else {
      return {
        success: false,
        error: result.message || 'Failed to initiate payment',
      };
    }
  } catch (error) {
    console.error('PhonePe payment error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment initiation failed',
    };
  }
}

/**
 * Check PhonePe payment status
 */
export async function checkPhonePePaymentStatus(
  merchantTransactionId: string
): Promise<{ success: boolean; status?: string; error?: string }> {
  try {
    const endpoint = `/pg/v1/status/${PHONEPE_MERCHANT_ID}/${merchantTransactionId}`;
    const checksum = await generateChecksum('', endpoint);

    const response = await fetch(`${getPhonePeBaseUrl()}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-VERIFY': checksum,
        'X-MERCHANT-ID': PHONEPE_MERCHANT_ID,
      },
    });

    const result = await response.json();

    if (result.success) {
      return {
        success: true,
        status: result.data?.state,
      };
    } else {
      return {
        success: false,
        error: result.message || 'Failed to check payment status',
      };
    }
  } catch (error) {
    console.error('PhonePe status check error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Status check failed',
    };
  }
}

/**
 * Open PhonePe UPI deep link (for direct UPI payment)
 */
export function openPhonePeUPI(
  amount: number,
  merchantName: string,
  transactionNote: string,
  upiId: string = 'merchant@ybl' // Replace with your UPI ID
): void {
  const amountStr = amount.toFixed(2);
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${amountStr}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
  
  // Try to open UPI app
  window.location.href = upiUrl;
}