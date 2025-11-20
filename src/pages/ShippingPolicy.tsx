import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function ShippingPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
                <span className="text-xl">🍓</span>
              </div>
              <span className="text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                HME's Berrysland
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl mb-2 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Shipping & Delivery Policy
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Last updated: November 15, 2024
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl mb-3 text-gray-900">1. Overview</h2>
              <p>
                At HME's Berrysland, we understand that fresh produce requires special care and timely delivery. 
                This Shipping & Delivery Policy outlines how we ensure your fresh fruits and berries reach you in 
                perfect condition.
              </p>
            </section>

            <section className="bg-blue-50 p-4 rounded-lg">
              <h2 className="text-2xl mb-3 text-blue-900">2. Delivery Areas</h2>
              <p className="mb-3">
                We currently deliver to select areas. Please check delivery availability by entering your pincode 
                during checkout.
              </p>
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> We are continuously expanding our delivery network. If your area is not 
                currently serviceable, please check back soon or contact us for updates.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">3. Delivery Charges</h2>
              
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <h3 className="text-xl mb-2 text-green-900">Free Delivery</h3>
                <p className="text-green-800">
                  🎉 <strong>Orders above ₹500:</strong> FREE delivery to your doorstep!
                </p>
              </div>

              <div className="space-y-2">
                <p><strong>Orders below ₹500:</strong> ₹40 delivery charge applies</p>
                <p className="text-sm text-gray-600">
                  Delivery charges are calculated automatically at checkout based on your order value and location.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">4. Delivery Timeframes</h2>

              <h3 className="text-xl mb-2 text-gray-800">4.1 Standard Delivery</h3>
              <div className="space-y-2 mb-4">
                <p><strong>Same-Day Delivery:</strong> Orders placed before 12:00 PM will be delivered the same day</p>
                <p><strong>Next-Day Delivery:</strong> Orders placed after 12:00 PM will be delivered the next day</p>
                <p className="text-sm text-gray-600">
                  *Subject to product availability and delivery slot availability in your area
                </p>
              </div>

              <h3 className="text-xl mb-2 text-gray-800">4.2 Delivery Time Slots</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  <li>🌅 <strong>Morning Slot:</strong> 8:00 AM - 12:00 PM</li>
                  <li>🌞 <strong>Afternoon Slot:</strong> 12:00 PM - 4:00 PM</li>
                  <li>🌆 <strong>Evening Slot:</strong> 4:00 PM - 8:00 PM</li>
                </ul>
                <p className="text-sm text-gray-600 mt-3">
                  You can select your preferred time slot during checkout (subject to availability).
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">5. Order Processing</h2>

              <h3 className="text-xl mb-2 text-gray-800">5.1 Order Confirmation</h3>
              <p className="mb-3">
                Once you place an order, you will receive:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Order confirmation SMS with Order ID</li>
                <li>Email confirmation with order details</li>
                <li>Estimated delivery time</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">5.2 Order Preparation</h3>
              <p className="mb-3">
                Your order goes through the following stages:
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span>1</span>
                  </div>
                  <div>
                    <strong>Order Received:</strong> We receive and verify your order
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span>2</span>
                  </div>
                  <div>
                    <strong>Quality Check:</strong> Fresh products are carefully selected and quality checked
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span>3</span>
                  </div>
                  <div>
                    <strong>Packing:</strong> Products are hygienically packed to maintain freshness
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span>4</span>
                  </div>
                  <div>
                    <strong>Out for Delivery:</strong> Assigned to delivery partner and on the way to you
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">6. Order Tracking</h2>
              <p className="mb-3">
                Stay updated on your order status:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Real-time SMS notifications for each order status change</li>
                <li>Track your order through your customer dashboard</li>
                <li>Contact our delivery partner directly once order is out for delivery</li>
                <li>Estimated time of arrival (ETA) updates</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">7. Delivery Process</h2>

              <h3 className="text-xl mb-2 text-gray-800">7.1 Contactless Delivery</h3>
              <p className="mb-3">
                We offer contactless delivery for your safety:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Delivery partner will call/ring your doorbell</li>
                <li>Products will be placed at your doorstep</li>
                <li>Delivery confirmation via photo (optional)</li>
                <li>Payment is processed online (PhonePe UPI)</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">7.2 Doorstep Delivery</h3>
              <p className="mb-3">
                Our delivery partners ensure:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Products are delivered to your specified address</li>
                <li>Proper handling to maintain product quality</li>
                <li>Courteous and professional service</li>
                <li>Verification of order details before handover</li>
              </ul>
            </section>

            <section className="bg-yellow-50 p-4 rounded-lg">
              <h2 className="text-2xl mb-3 text-yellow-900">8. Inspection at Delivery</h2>
              <p className="mb-3 text-yellow-800">
                <strong>Important:</strong> Please inspect your order immediately upon delivery.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-yellow-800">
                <li>Check if all items are present as per your order</li>
                <li>Inspect the quality and freshness of products</li>
                <li>Report any issues immediately to the delivery partner</li>
                <li>Take photos if you notice any damage or quality issues</li>
              </ul>
              <p className="mt-3 text-sm text-yellow-800">
                Issues reported within 24 hours of delivery are eligible for refund/replacement as per our Refund Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">9. Failed Delivery Attempts</h2>

              <h3 className="text-xl mb-2 text-gray-800">9.1 Customer Unavailable</h3>
              <p className="mb-3">
                If you're not available to receive the order:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Our delivery partner will attempt to contact you via phone</li>
                <li>A maximum of 2 delivery attempts will be made</li>
                <li>You can reschedule delivery for the next available slot</li>
                <li>Order will be held for up to 24 hours</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">9.2 Cancellation After Failed Attempts</h3>
              <p>
                If delivery cannot be completed after 2 attempts or within 24 hours of failed delivery, the order 
                will be automatically cancelled. Refund will be processed as per our Refund Policy (cancellation charges may apply).
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">10. Address Information</h2>

              <h3 className="text-xl mb-2 text-gray-800">10.1 Accurate Address</h3>
              <p className="mb-3">
                Please ensure you provide complete and accurate delivery address including:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>House/Flat number</li>
                <li>Building/Apartment name</li>
                <li>Street/Area name</li>
                <li>Landmark (helpful for easy location)</li>
                <li>City and Pincode</li>
                <li>Contact number</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">10.2 Address Changes</h3>
              <p>
                Address changes are allowed only before the order is "Out for Delivery". Contact customer support 
                immediately if you need to change the delivery address. Changes cannot be made once the order is 
                out for delivery.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">11. Special Delivery Instructions</h2>
              <p className="mb-3">
                You can add special delivery instructions during checkout:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Gate code or security instructions</li>
                <li>Preferred delivery location (e.g., "Leave at door")</li>
                <li>Best time to call</li>
                <li>Any other specific requirements</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                We'll do our best to accommodate special requests, though we cannot guarantee fulfillment in all cases.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">12. Packaging & Freshness</h2>

              <h3 className="text-xl mb-2 text-gray-800">12.1 Eco-Friendly Packaging</h3>
              <p className="mb-3">
                We use:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Food-grade, hygienic packaging materials</li>
                <li>Eco-friendly and recyclable packaging wherever possible</li>
                <li>Temperature-controlled packaging for sensitive products</li>
                <li>Protective cushioning to prevent damage during transit</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">12.2 Freshness Guarantee</h3>
              <p>
                All products are packed fresh on the day of delivery. We guarantee product freshness at the time of 
                delivery. After delivery, proper storage as per product requirements is the customer's responsibility.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">13. Holidays & Special Days</h2>
              <p className="mb-3">
                Delivery operations during holidays:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We deliver 7 days a week, including Sundays</li>
                <li>Limited or no delivery on major national holidays</li>
                <li>Increased delivery time during festival seasons</li>
                <li>Holiday schedule will be communicated in advance via SMS/email</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">14. Force Majeure</h2>
              <p>
                We will not be liable for any delay or failure to deliver due to circumstances beyond our reasonable 
                control, including but not limited to:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                <li>Natural disasters (floods, earthquakes, storms)</li>
                <li>Pandemics or public health emergencies</li>
                <li>Government restrictions or lockdowns</li>
                <li>Riots, strikes, or civil disturbances</li>
                <li>Severe weather conditions affecting transportation</li>
              </ul>
              <p className="mt-3 text-sm text-gray-600">
                In such cases, we will make our best efforts to fulfill orders and keep you informed of any delays.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">15. Bulk Orders & Corporate Deliveries</h2>
              <p className="mb-3">
                For bulk orders or corporate deliveries:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Please contact us at least 24 hours in advance</li>
                <li>Minimum order quantity may apply</li>
                <li>Special pricing and delivery arrangements available</li>
                <li>Dedicated support for corporate clients</li>
              </ul>
              <p className="mt-3">
                Contact: <strong>hmeberrysland@gmail.com</strong> or <strong>+91 8885734723</strong>
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">16. Customer Responsibilities</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Be available to receive the order or authorize someone to receive on your behalf</li>
                <li>Provide accurate contact information and delivery address</li>
                <li>Inspect products immediately upon delivery</li>
                <li>Inform us of any issues within 24 hours</li>
                <li>Store products properly after delivery to maintain freshness</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">17. Contact for Delivery Support</h2>
              <p className="mb-2">
                For any delivery-related queries, contact:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Customer Support: +91 8885734723</li>
                <li>WhatsApp: +91 8885734723</li>
                <li>Email: hmeberrysland@gmail.com</li>
                <li>Support Hours: 8:00 AM - 9:00 PM (All Days)</li>
              </ul>
            </section>

            <section className="bg-pink-50 p-4 rounded-lg mt-6">
              <h3 className="text-xl mb-2 text-pink-900">Our Commitment</h3>
              <p className="text-pink-800">
                At HME's Berrysland, we are committed to delivering the freshest fruits and berries with the highest 
                level of care and service. Your satisfaction is our priority, and we continuously work to improve our 
                delivery experience. Thank you for choosing HME's Berrysland! 🍓
              </p>
            </section>
          </div>

          <div className="mt-8 pt-8 border-t text-center">
            <Button onClick={() => navigate('/')} size="lg">
              Return to Home
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}