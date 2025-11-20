import { INFOBIP_API_KEY, INFOBIP_BASE_URL } from './constants';

export async function sendOTP(mobile: string, otp: string): Promise<boolean> {
  try {
    const response = await fetch(`${INFOBIP_BASE_URL}/sms/2/text/advanced`, {
      method: 'POST',
      headers: {
        'Authorization': `App ${INFOBIP_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            destinations: [{ to: mobile }],
            from: 'HMEBerry',
            text: `Your OTP for HME's Berrysland is: ${otp}. Valid for 5 minutes.`,
          },
        ],
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error sending OTP:', error);
    return false;
  }
}

export async function sendSMS(mobile: string, message: string): Promise<boolean> {
  try {
    const response = await fetch(`${INFOBIP_BASE_URL}/sms/2/text/advanced`, {
      method: 'POST',
      headers: {
        'Authorization': `App ${INFOBIP_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            destinations: [{ to: mobile }],
            from: 'HMEBerry',
            text: message,
          },
        ],
      }),
    });

    return response.ok;
  } catch (error) {
    console.error('Error sending SMS:', error);
    return false;
  }
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
