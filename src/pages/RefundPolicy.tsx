import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function RefundPolicy() {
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
            Refund Policy
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Last updated: November 15, 2024
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl mb-3 text-gray-900">1. Overview</h2>
              <p>
                At HME's Berrysland, we are committed to delivering the freshest fruits and berries to your doorstep. 
                We understand that quality is paramount when it comes to fresh produce. This Refund Policy outlines 
                the circumstances under which refunds are applicable.
              </p>
            </section>

            <section className="bg-green-50 p-4 rounded-lg">
              <h2 className="text-2xl mb-3 text-green-900">2. Refund Eligibility</h2>
              <p className="mb-3">
                You are eligible for a full refund if:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Damaged Products:</strong> Products arrive damaged, rotten, or spoiled</li>
                <li><strong>Wrong Items:</strong> You receive incorrect products or missing items from your order</li>
                <li><strong>Quality Issues:</strong> Products do not meet our freshness standards</li>
                <li><strong>Delivery Issues:</strong> Products are delivered beyond the promised timeframe causing quality deterioration</li>
                <li><strong>Order Cancellation:</strong> We cancel your order due to product unavailability</li>
              </ul>
            </section>

            <section className="bg-red-50 p-4 rounded-lg">
              <h2 className="text-2xl mb-3 text-red-900">3. Non-Refundable Situations</h2>
              <p className="mb-3">
                Refunds will NOT be provided in the following cases:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Change of Mind:</strong> Customer changes mind after delivery is completed</li>
                <li><strong>Delayed Receipt:</strong> Customer is unavailable to receive the order and products deteriorate</li>
                <li><strong>Improper Storage:</strong> Products spoil due to improper storage by customer after delivery</li>
                <li><strong>Natural Variations:</strong> Minor variations in size, color, or shape (natural for fresh produce)</li>
                <li><strong>Partial Consumption:</strong> Products consumed partially and then claimed as defective</li>
                <li><strong>Late Complaint:</strong> Complaints raised more than 24 hours after delivery</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">4. How to Request a Refund</h2>
              
              <h3 className="text-xl mb-2 text-gray-800">4.1 Immediate Inspection</h3>
              <p className="mb-3">
                Please inspect your order immediately upon delivery. If you notice any issues, inform the delivery 
                partner right away and take photos of the problematic items.
              </p>

              <h3 className="text-xl mb-2 text-gray-800">4.2 Contact Us</h3>
              <p className="mb-3">
                To request a refund, contact us within 24 hours of delivery through:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Phone: +91 8885734723</li>
                <li>WhatsApp: +91 8885734723</li>
                <li>Email: hmeberrysland@gmail.com</li>
              </ul>

              <h3 className="text-xl mb-2 text-gray-800">4.3 Provide Details</h3>
              <p className="mb-3">
                When requesting a refund, please provide:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Order ID</li>
                <li>Date and time of delivery</li>
                <li>Clear photos of the issue</li>
                <li>Description of the problem</li>
                <li>Your registered mobile number</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">5. Refund Process</h2>

              <h3 className="text-xl mb-2 text-gray-800">5.1 Review Period</h3>
              <p className="mb-3">
                Once we receive your refund request with all required information and photos, our team will review 
                it within 24-48 hours (business days).
              </p>

              <h3 className="text-xl mb-2 text-gray-800">5.2 Approval</h3>
              <p className="mb-3">
                If your refund is approved, you will receive a confirmation via SMS and email within 24-48 hours 
                of request submission.
              </p>

              <h3 className="text-xl mb-2 text-gray-800">5.3 Refund Timeline</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-3">
                <ul className="space-y-2">
                  <li>
                    <strong className="text-blue-900">PhonePe/UPI Payments:</strong>
                    <span className="text-blue-800"> 3-5 business days</span>
                  </li>
                  <li>
                    <strong className="text-blue-900">Bank Transfers:</strong>
                    <span className="text-blue-800"> 5-7 business days</span>
                  </li>
                  <li>
                    <strong className="text-blue-900">Debit/Credit Cards:</strong>
                    <span className="text-blue-800"> 5-10 business days</span>
                  </li>
                </ul>
              </div>

              <h3 className="text-xl mb-2 text-gray-800">5.4 Refund Method</h3>
              <p>
                All refunds will be processed to your original payment method. We do not provide cash refunds 
                or store credit unless specifically requested and approved.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">6. Partial Refunds</h2>
              <p className="mb-3">
                In some cases, only a partial refund may be granted:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Only specific items in a multi-item order are defective</li>
                <li>Minor quality issues that don't affect overall product usability</li>
                <li>Issues that occurred due to partial customer responsibility</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">7. Replacement Policy</h2>
              <p className="mb-3">
                As an alternative to refunds, we may offer:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  <strong>Free Replacement:</strong> Same products delivered at no extra cost (subject to availability)
                </li>
                <li>
                  <strong>Store Credit:</strong> Credit for future purchases equivalent to the refund amount
                </li>
                <li>
                  <strong>Alternative Products:</strong> Different products of equal or greater value
                </li>
              </ul>
              <p className="mt-3 text-sm text-gray-600">
                The customer may choose their preferred resolution method from the available options.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">8. Cancellation & Refunds</h2>

              <h3 className="text-xl mb-2 text-gray-800">8.1 Order Cancellation by Customer</h3>
              <div className="space-y-2 mb-3">
                <p><strong>Before Order Processing:</strong> Full refund (100%)</p>
                <p><strong>Order Being Prepared:</strong> 50% refund</p>
                <p><strong>Out for Delivery:</strong> No refund</p>
                <p><strong>Delivered:</strong> Subject to standard refund policy</p>
              </div>

              <h3 className="text-xl mb-2 text-gray-800">8.2 Order Cancellation by HME's Berrysland</h3>
              <p>
                If we cancel your order due to stock unavailability, technical issues, or force majeure, you will 
                receive a full refund within 3-5 business days.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">9. Special Conditions</h2>

              <h3 className="text-xl mb-2 text-gray-800">9.1 Perishable Nature</h3>
              <p className="mb-3">
                Due to the highly perishable nature of fresh fruits and berries, all refund requests must be made 
                within 24 hours of delivery. Claims made after this period will not be entertained.
              </p>

              <h3 className="text-xl mb-2 text-gray-800">9.2 Quality Guarantee</h3>
              <p className="mb-3">
                We guarantee the quality of our products at the time of delivery. Once delivered, it is the customer's 
                responsibility to store the products properly to maintain freshness.
              </p>

              <h3 className="text-xl mb-2 text-gray-800">9.3 Photographic Evidence</h3>
              <p>
                For all refund claims, photographic evidence is mandatory. Photos must clearly show the issue with 
                the product. Claims without photos will require verification by our team before processing.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">10. Failed Transactions</h2>
              <p className="mb-3">
                If payment is deducted from your account but the order is not confirmed:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Contact us immediately with transaction details</li>
                <li>Refund will be processed within 5-7 business days after verification</li>
                <li>Keep your transaction ID/receipt for reference</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">11. Refund Tracking</h2>
              <p>
                Once your refund is approved and processed, you will receive:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>SMS notification with refund confirmation</li>
                <li>Refund reference number</li>
                <li>Estimated credit date to your account</li>
              </ul>
              <p className="mt-3 text-sm text-gray-600">
                You can contact us anytime to check the status of your refund using the reference number.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">12. Disputes</h2>
              <p>
                If you are not satisfied with our refund decision, you may escalate the matter by emailing 
                hmeberrysland@gmail.com with your order details and concern. Our senior management will review 
                and respond within 3-5 business days.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">13. Contact Information</h2>
              <p className="mb-2">
                For any questions or concerns regarding refunds, please contact:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Email: hmeberrysland@gmail.com</li>
                <li>Phone: +91 8885734723</li>
                <li>WhatsApp: +91 8885734723</li>
                <li>Customer Support Hours: 9:00 AM - 8:00 PM (All Days)</li>
              </ul>
            </section>

            <section className="bg-yellow-50 p-4 rounded-lg mt-6">
              <h3 className="text-xl mb-2 text-yellow-900">Important Note</h3>
              <p className="text-yellow-800">
                This Refund Policy is subject to change without prior notice. Any updates will be posted on this page 
                with a revised date. We recommend reviewing this policy periodically. Your continued use of our 
                services after any changes constitutes acceptance of the updated policy.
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