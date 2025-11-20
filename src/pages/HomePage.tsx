import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { AboutSection } from '../components/customer/AboutSection';
import { ShoppingBag, Shield, Truck, ArrowRight, Leaf, Award, Clock, Heart, User, MessageCircle } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918885734723', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
                <span className="text-xl">🍓</span>
              </div>
              <span className="text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Berrysland
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => navigate('/customer-portal/shop')}
                className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Shop Now
              </Button>
              <Button
                onClick={() => navigate('/customer-portal/login')}
                variant="outline"
                className="flex items-center gap-2 border-pink-300 text-pink-600 hover:bg-pink-50"
              >
                <User className="w-4 h-4" />
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10" />
        
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-3xl">🍓</span>
              </div>
              <h1 className="text-5xl md:text-6xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                HME's Berrysland
              </h1>
            </div>
            
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-800">
              Fresh Berries & Exotic Fruits
            </h2>
            
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Farm-fresh strawberries, blueberries, and exotic fruits delivered straight to your doorstep. 
              100% organic, handpicked with love.
            </p>
          </div>

          {/* Hero Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1655745570225-d92558d90e7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwcmVkJTIwc3RyYXdiZXJyaWVzfGVufDF8fHx8MTc2MzA5OTc5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Strawberries"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1584459853781-6e4ed51deebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJsdWViZXJyaWVzfGVufDF8fHx8MTc2MzA5MjM2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Blueberries"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1605879883262-0cd26b362f54?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RhcmZydWl0fGVufDB8fDB8fHww&fm=jpg&q=60&w=3000"
                alt="Star Fruit"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Second Row */}
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1678183134393-423cf16440a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHN0cmF3YmVycnklMjBwaW5lYmVycnl8ZW58MXx8fHwxNzYzMTMwMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Pineberry (White Strawberry)"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://bangaloreagrico.in/wp-content/uploads/2017/01/anjili-chakka-riped-fruit.jpg"
                alt="Artocarpus hirsutus (Wild Jackfruit)"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1662435224025-00877bd3c3a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJsYWNrYmVycmllc3xlbnwxfHx8fDE3NjMwNjY1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Blackberries"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Portal Selection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Choose Your Portal</h2>
            <p className="text-gray-600">Access the platform based on your role</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Customer Portal */}
            <Card className="hover:shadow-2xl transition-all duration-300 border-2 hover:border-pink-300 group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">Customer Portal</CardTitle>
                <CardDescription>Browse & order fresh fruits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                    Browse premium products
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                    Add items to cart
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                    Pay via UPI
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                    Track orders in real-time
                  </li>
                </ul>
                <Button
                  onClick={() => navigate('/customer-portal/login')}
                  className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 group"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            {/* Admin Portal */}
            <Card className="hover:shadow-2xl transition-all duration-300 border-2 hover:border-purple-300 group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">Admin Portal</CardTitle>
                <CardDescription>Manage orders & operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    View all orders
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Real-time notifications
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Assign deliveries
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                    Revenue analytics
                  </li>
                </ul>
                <Button
                  onClick={() => navigate('/admin-portal/login')}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 group"
                >
                  Admin Login
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            {/* Delivery Portal */}
            <Card className="hover:shadow-2xl transition-all duration-300 border-2 hover:border-blue-300 group">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Truck className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">Delivery Portal</CardTitle>
                <CardDescription>Manage deliveries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    View assigned orders
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Customer contact info
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Update delivery status
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Navigation to address
                  </li>
                </ul>
                <Button
                  onClick={() => navigate('/delivery-portal/login')}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 group"
                >
                  Delivery Login
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">Why Choose HME's Berrysland?</h2>
            <p className="text-gray-600">Quality fruits, fresh delivery, happy customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-2">100% Organic</h3>
              <p className="text-sm text-gray-600">No chemicals, just pure natural goodness</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="mb-2">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Same-day delivery for fresh products</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="mb-2">Premium Quality</h3>
              <p className="text-sm text-gray-600">Handpicked and quality checked</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="mb-2">Made with Love</h3>
              <p className="text-sm text-gray-600">From our farms to your table</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <AboutSection />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🍓</span>
                </div>
                <span className="text-2xl">HME's Berrysland</span>
              </div>
              <p className="text-gray-400 mb-4">Fresh berries and exotic fruits delivered daily</p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => navigate('/customer-portal/shop')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Shop Now
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/customer-portal/login')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Customer Login
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/admin-portal/login')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Admin Portal
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/delivery-portal/login')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Delivery Partner
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal & Contact */}
            <div>
              <h3 className="text-lg mb-4">Legal & Contact</h3>
              <ul className="space-y-2 mb-4">
                <li>
                  <button
                    onClick={() => navigate('/terms')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/privacy')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/refund')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/shipping')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Shipping Policy
                  </button>
                </li>
              </ul>
              <div className="text-gray-400 text-sm space-y-1">
                <p>📧 hmeberrysland@gmail.com</p>
                <p>📞 +91 8885734723</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            <p>Made with ❤️ for fresh fruit lovers</p>
            <p className="mt-2">© 2025 HME's Berrysland. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      </button>
    </div>
  );
}