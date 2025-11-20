import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Last updated: November 15, 2024
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl mb-3 text-gray-900">1. Introduction</h2>
              <p>
                HME's Berrysland ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you use our e-commerce platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">2. Information We Collect</h2>
              <h3 className="text-xl mb-2 text-gray-800">2.1 Personal Information</h3>
              <p className="mb-3">
                When you register or place an order, we collect:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Full name</li>
                <li>Email address</li>
                <li>Mobile phone number</li>
                <li>Delivery address (House/Flat number, Street, Landmark, City, State, Pincode)</li>
              </ul>
              
              <h3 className="text-xl mb-2 text-gray-800">2.2 Payment Information</h3>
              <p className="mb-3">
                We use PhonePe for payment processing. We do not store your complete payment information. Payment data 
                is processed securely by PhonePe according to their privacy policy.
              </p>
              
              <h3 className="text-xl mb-2 text-gray-800">2.3 Order Information</h3>
              <p className="mb-3">
                We collect information about your orders, including products purchased, quantities, and order history.
              </p>
              
              <h3 className="text-xl mb-2 text-gray-800">2.4 Usage Information</h3>
              <p>
                We may collect information about how you access and use our platform, including your device type, 
                browser type, and pages visited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">3. How We Use Your Information</h2>
              <p className="mb-3">We use your information to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Process and fulfill your orders</li>
                <li>Send order confirmations and delivery updates via SMS</li>
                <li>Communicate with you about your account or orders</li>
                <li>Improve our products and services</li>
                <li>Send promotional offers (with your consent)</li>
                <li>Prevent fraud and enhance security</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">4. Information Sharing</h2>
              <p className="mb-3">We may share your information with:</p>
              
              <h3 className="text-xl mb-2 text-gray-800">4.1 Service Providers</h3>
              <p className="mb-3">
                We share information with third-party service providers who perform services on our behalf:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4 mb-3">
                <li>Payment processors (PhonePe)</li>
                <li>SMS notification services (Infobip)</li>
                <li>Delivery partners</li>
                <li>Data storage providers (Google Sheets)</li>
              </ul>
              
              <h3 className="text-xl mb-2 text-gray-800">4.2 Delivery Partners</h3>
              <p className="mb-3">
                We share your name, phone number, and delivery address with our delivery partners to fulfill your orders.
              </p>
              
              <h3 className="text-xl mb-2 text-gray-800">4.3 Legal Requirements</h3>
              <p>
                We may disclose your information if required by law or in response to valid legal requests.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">5. Data Storage and Security</h2>
              <h3 className="text-xl mb-2 text-gray-800">5.1 Data Storage</h3>
              <p className="mb-3">
                Your data is stored securely using Google Sheets with appropriate access controls. We implement 
                administrative, technical, and physical security measures to protect your information.
              </p>
              
              <h3 className="text-xl mb-2 text-gray-800">5.2 Data Retention</h3>
              <p>
                We retain your information for as long as necessary to fulfill the purposes outlined in this policy, 
                unless a longer retention period is required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">6. SMS Notifications</h2>
              <p>
                By providing your mobile number, you consent to receive transactional SMS notifications about your 
                orders, including order confirmations, status updates, and delivery notifications. These are essential 
                service messages and cannot be opted out of while using our service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">7. Your Rights</h2>
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information (subject to legal requirements)</li>
                <li>Withdraw consent for promotional communications</li>
                <li>Object to processing of your information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">8. Cookies and Tracking</h2>
              <p>
                We use browser storage (sessionStorage and localStorage) to maintain your login session and shopping 
                cart. This information is stored locally on your device and helps provide a better user experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">9. Third-Party Links</h2>
              <p>
                Our platform may contain links to third-party websites (e.g., WhatsApp, Google Maps). We are not 
                responsible for the privacy practices of these third parties. Please review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">10. Children's Privacy</h2>
              <p>
                Our services are not intended for children under 18. We do not knowingly collect personal information 
                from children. If you believe we have collected information from a child, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">11. Changes to Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an 
                updated revision date. Your continued use of our services after changes constitutes acceptance of the 
                updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-3 text-gray-900">12. Contact Us</h2>
              <p className="mb-2">
                If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Email: hmeberrysland@gmail.com</li>
                <li>Phone: +91 8885734723</li>
                <li>WhatsApp: +91 8885734723</li>
                <li>Address: HME's Berrysland, India</li>
              </ul>
            </section>

            <section className="bg-blue-50 p-4 rounded-lg mt-6">
              <h3 className="text-xl mb-2 text-blue-900">Data Protection Note</h3>
              <p className="text-blue-800">
                We take data protection seriously and comply with applicable Indian data protection laws. Your information 
                is handled with care and used solely for providing our services to you.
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