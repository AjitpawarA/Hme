// Email service for sending password recovery emails
// In production, you should use a backend service like SendGrid, Mailgun, or AWS SES

// Support email for HME's Berrysland
export const SUPPORT_EMAIL = 'hmeberrysland@gmail.com';

export async function sendPasswordEmail(email: string, password: string): Promise<boolean> {
  try {
    // For demo purposes, we'll use a free email service API
    // In production, replace this with your email service
    
    // Example using EmailJS (you can also use SendGrid, Mailgun, etc.)
    // For now, we'll simulate the email send
    
    console.log(`Sending password to ${email}: ${password}`);
    console.log(`Support contact: ${SUPPORT_EMAIL}`);
    
    // Simulate API call
    // In production, use:
    // const response = await fetch('YOUR_EMAIL_SERVICE_API', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     to: email,
    //     from: SUPPORT_EMAIL,
    //     subject: "HME's Berrysland - Password Recovery",
    //     body: `Your password is: ${password}\n\nPlease keep it secure.\n\nFor support, contact: ${SUPPORT_EMAIL}`
    //   })
    // });
    
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}