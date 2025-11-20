import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function TermsAndConditions() {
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
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-600 to-purple-600 text-4xl">
                🍓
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
            Terms and Conditions
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Last updated: November 15, 2024
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl mb-3 text-gray-900">1. Introduction</h2>
              <p>
                Welcome to HME's Berrysland ("we," "our," or "us"). These Terms and Conditions govern your use of our 
                e-commerce platform and services. By accessing or using our website, you agree to be bound by these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">2. Use of Service</h2>
              <h3 className="text-xl mb-2 text-gray-800">2.1 Eligibility</h3>
              <p className="mb-3">
                You must be at least 18 years old to use our services. By using our platform, you represent and warrant 
                that you meet this age requirement.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">2.2 Account Registration</h3>
              <p>
                To purchase products, you must create an account with accurate and complete information. You are 
                responsible for maintaining the confidentiality of your account credentials.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">3. Products and Pricing</h2>
              <h3 className="text-xl mb-2 text-gray-800">3.1 Product Information</h3>
              <p className="mb-3">
                We strive to provide accurate product descriptions and images. However, we do not warrant that product 
                descriptions, colors, or other content are accurate, complete, reliable, or error-free.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">3.2 Pricing</h3>
              <p className="mb-3">
                All prices are listed in Indian Rupees (₹) and are subject to change without notice. We reserve the right 
                to modify prices at any time.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">3.3 Product Availability</h3>
              <p>
                We strive to keep our inventory updated, but we cannot guarantee that all products shown are in stock. 
                We reserve the right to limit quantities or discontinue products.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">4. Orders and Payment</h2>
              <h3 className="text-xl mb-2 text-gray-800">4.1 Order Acceptance</h3>
              <p className="mb-3">
                Your receipt of an order confirmation does not signify our acceptance of your order. We reserve the right 
                to accept or decline your order for any reason.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">4.2 Payment</h3>
              <p className="mb-3">
                Payment must be made through PhonePe UPI. All payments are processed securely. You agree to provide 
                current, complete, and accurate payment information.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">4.3 Order Cancellation</h3>
              <p>
                We reserve the right to cancel any order before delivery. If your order is cancelled, any payment made 
                will be refunded to your original payment method.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">5. Delivery</h2>
              <h3 className="text-xl mb-2 text-gray-800">5.1 Delivery Areas</h3>
              <p className="mb-3">
                We deliver to specified areas only. Delivery charges, if any, will be clearly displayed before you 
                complete your purchase.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">5.2 Delivery Time</h3>
              <p className="mb-3">
                We aim to deliver products as quickly as possible. However, delivery times are estimates and not guaranteed. 
                We are not liable for delays beyond our control.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">5.3 Product Condition</h3>
              <p>
                Please inspect products upon delivery. If you receive damaged or incorrect products, contact us immediately 
                at the provided contact information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">6. Returns and Refunds</h2>
              <h3 className="text-xl mb-2 text-gray-800">6.1 Perishable Products</h3>
              <p className="mb-3">
                Due to the perishable nature of fresh fruits and berries, we cannot accept returns unless the product 
                is damaged or defective upon delivery.
              </p>
              <h3 className="text-xl mb-2 text-gray-800">6.2 Refund Process</h3>
              <p>
                Approved refunds will be processed within 5-7 business days to your original payment method.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">7. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, HME's Berrysland shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages arising out of or relating to your use of our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">8. Governing Law</h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes 
                shall be subject to the exclusive jurisdiction of the courts in your jurisdiction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">9. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting 
                on our website. Your continued use of our services constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">10. Contact Information</h2>
              <p className="mb-2">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Email: hmeberrysland@gmail.com</li>
                <li>Phone: +91 8885734723</li>
                <li>WhatsApp: +91 8885734723</li>
              </ul>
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