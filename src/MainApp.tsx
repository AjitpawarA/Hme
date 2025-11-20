import { useState, useEffect } from 'react';
import { Customer, Product, CartItem, Order, DeliveryPartner } from './lib/types';
import { fetchProducts, fetchCustomers, submitToSheet, updateProductQuantity } from './lib/googleSheets';
import { saveCustomer, getCustomer, clearCustomer } from './lib/storage';
import { sendSMS } from './lib/infobip';
import { ADMIN_MOBILE, APP_NAME } from './lib/constants';
import { initialProducts } from './lib/initialProducts';
import { SignInForm } from './components/auth/SignInForm';
import { SignupForm } from './components/auth/SignupForm';
import { ForgotPasswordForm } from './components/auth/ForgotPasswordForm';
import { ProductCard } from './components/customer/ProductCard';
import { CartDrawer } from './components/customer/CartDrawer';
import { CheckoutPage } from './components/customer/CheckoutPage';
import { OrderTracking } from './components/customer/OrderTracking';
import { OrderTestPage } from './components/OrderTestPage';
import { AdminLoginForm } from './components/admin/AdminLoginForm';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { DeliveryLoginForm } from './components/delivery/DeliveryLoginForm';
import { DeliveryPanel } from './components/delivery/DeliveryPanel';
import { Button } from './components/ui/button';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { LogOut, Home, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type View = 'customer' | 'admin' | 'delivery' | 'test';
type AuthFlow = 'signin' | 'signup' | 'forgot';
type CustomerFlow = 'auth' | 'shop' | 'checkout' | 'success' | 'orders';

interface MainAppProps {
  initialView?: View;
}

export function MainApp({ initialView = 'customer' }: MainAppProps) {
  const navigate = useNavigate();
  const [view, setView] = useState<View>(initialView);
  const [authFlow, setAuthFlow] = useState<AuthFlow>('signin');
  const [customerFlow, setCustomerFlow] = useState<CustomerFlow>('auth');
  
  // Customer state
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  
  // Admin state
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  
  // Delivery state
  const [deliveryPartner, setDeliveryPartner] = useState<DeliveryPartner | null>(null);
  
  // Products and cart
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
    const savedCustomer = getCustomer();
    
    // Check if coming from /customer-portal/shop (shop without login)
    const currentPath = window.location.pathname;
    if (currentPath.includes('/shop')) {
      setCustomerFlow('shop');
    } else if (savedCustomer) {
      setCustomer(savedCustomer);
      setCustomerFlow('shop');
    }
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    const [productsData, customersData] = await Promise.all([
      fetchProducts(),
      fetchCustomers(),
    ]);
    
    setProducts(productsData.length > 0 ? productsData : initialProducts);
    setCustomers(customersData);
    setLoading(false);
  };

  const handleSignIn = (signedInCustomer: Customer) => {
    saveCustomer(signedInCustomer);
    setCustomer(signedInCustomer);
    setCustomerFlow('shop');
    toast.success(`Welcome back, ${signedInCustomer.name}!`);
  };

  const handleSignupComplete = async (newCustomer: Customer) => {
    await submitToSheet('Customers', newCustomer);
    saveCustomer(newCustomer);
    setCustomer(newCustomer);
    setCustomers(prev => [...prev, newCustomer]);
    setCustomerFlow('shop');
    toast.success('Registration completed successfully!');
  };

  const handleCustomerLogout = () => {
    clearCustomer();
    setCustomer(null);
    setCustomerFlow('auth');
    setAuthFlow('signin');
    setCartItems([]);
    toast.info('Logged out successfully');
  };

  const handleAdminLogin = () => {
    setAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
    toast.info('Admin logged out');
  };

  const handleDeliveryLogin = (partner: DeliveryPartner) => {
    // Set partner as available when they login
    const updatedPartner = { ...partner, isAvailable: true };
    setDeliveryPartner(updatedPartner);
    toast.success(`Welcome, ${partner.name}! You are now marked as AVAILABLE`);
    
    console.log('🟢 Delivery Partner Logged In - Status: AVAILABLE');
    console.log('Partner ID:', partner.id);
    console.log('Note: In production, update availability status in Google Sheets');
  };

  const handleDeliveryLogout = () => {
    if (deliveryPartner) {
      console.log('🔴 Delivery Partner Logged Out - Status: UNAVAILABLE');
      console.log('Partner ID:', deliveryPartner.id);
      toast.info('Logged out. You are now marked as UNAVAILABLE');
    }
    setDeliveryPartner(null);
  };

  const handleAddToCart = (product: Product) => {
    // Check if product is in stock
    if (product.quantity === 0) {
      toast.error(`${product.name} is out of stock`);
      return;
    }

    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        // Check if adding one more would exceed available stock
        if (existing.quantity >= product.quantity) {
          toast.error(`Only ${product.quantity} units available in stock`);
          return prev;
        }
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, availableQuantity: product.quantity, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    
    // Check against available quantity
    const cartItem = cartItems.find(item => item.id === productId);
    if (cartItem && quantity > cartItem.availableQuantity) {
      toast.error(`Only ${cartItem.availableQuantity} units available in stock`);
      return;
    }
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
    toast.info('Item removed from cart');
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    setCustomerFlow('checkout');
  };

  const handleOrderSubmit = async (paymentId: string, orderId: string) => {
    if (!customer) return;

    console.log('🛒 ORDER SUBMISSION STARTED');
    console.log('Payment ID:', paymentId);
    console.log('Order ID:', orderId);
    console.log('Customer:', customer);

    const subtotal = cartItems.reduce((sum, item) => sum + item.sellingPrice * item.quantity, 0);
    const deliveryCharge = 100; // Fixed delivery charge ₹100
    const total = subtotal + deliveryCharge;

    // Determine payment method based on payment ID format
    const paymentMethod = paymentId.startsWith('COD-') ? 'Cash on Delivery' : 'Razorpay';

    const order: Order = {
      orderId,
      customerId: customer.id,
      customerName: customer.name,
      customerMobile: customer.mobile,
      deliveryAddress: `${customer.doorNo}, ${customer.building}, ${customer.areaStreet}, ${customer.city} - ${customer.pincode}`,
      items: cartItems,
      total: total, // Total includes delivery charge
      paymentId,
      paymentStatus: paymentMethod, // Dynamically set based on payment method
      orderStatus: 'Confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    console.log('📦 Order Object:', order);

    // Save order to Google Sheets
    console.log('💾 Saving order to Google Sheets...');
    
    // Convert items array to JSON string for Google Sheets
    const orderForSheet = {
      ...order,
      items: JSON.stringify(order.items)
    };
    
    const saveResult = await submitToSheet('Orders', orderForSheet);
    console.log('💾 Save Result:', saveResult);

    // Update product quantities for each item in the order
    console.log('📊 Updating product quantities...');
    for (const item of cartItems) {
      const product = products.find(p => p.id === item.id);
      if (product) {
        const newQuantity = product.quantity - item.quantity;
        console.log(`Updating ${product.name}: ${product.quantity} -> ${newQuantity}`);
        await updateProductQuantity(item.id, newQuantity);
      }
    }

    // Refresh products to get updated quantities
    console.log('🔄 Refreshing products...');
    const updatedProducts = await fetchProducts();
    setProducts(updatedProducts.length > 0 ? updatedProducts : initialProducts);

    // Send SMS notifications
    console.log('📱 Sending SMS notifications...');
    
    // SMS to admin with payment method
    const paymentMethodText = paymentMethod === 'Cash on Delivery' ? 'COD' : 'Razorpay';
    await sendSMS(
      ADMIN_MOBILE,
      `🔔 New Order Alert! Order ${orderId} from ${customer.name} (${customer.mobile}). Total: ₹${order.total.toFixed(2)} (${paymentMethodText}). Items: ${cartItems.length}. Check admin dashboard!`
    );

    // SMS to customer with payment method
    const paymentInfoText = paymentMethod === 'Cash on Delivery' 
      ? 'Cash on Delivery' 
      : `Paid via Razorpay (ID: ${paymentId})`;
    await sendSMS(
      customer.mobile,
      `Thank you for your order! Order ID: ${orderId}. Total: ₹${order.total.toFixed(2)} (${paymentInfoText}). We'll notify you when it's ready for delivery. - HME's Berrysland 🍓`
    );

    console.log('✅ ORDER SUBMISSION COMPLETED');
    setCartItems([]);
    setCustomerFlow('success');
    toast.success('Order placed successfully!');
  };

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-card z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl">
                🍓
              </div>
              <div className="text-left">
                <h1 className="text-xl">{APP_NAME}</h1>
                <p className="text-xs text-muted-foreground">Fresh Fruits Delivered</p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
                <Home className="h-4 w-4" />
              </Button>

              {view === 'customer' && customerFlow === 'shop' && (
                <>
                  {customer && (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCustomerFlow('orders')}
                        title="Track Orders"
                      >
                        <Package className="h-4 w-4" />
                      </Button>
                      <span className="text-sm text-muted-foreground hidden md:inline">
                        Hi, {customer.name}
                      </span>
                    </>
                  )}
                  <CartDrawer
                    items={cartItems}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    onCheckout={() => {
                      if (!customer) {
                        toast.info('Please login to proceed to checkout');
                        setCustomerFlow('auth');
                        setAuthFlow('signin');
                      } else {
                        handleCheckout();
                      }
                    }}
                  />
                  {customer ? (
                    <Button variant="ghost" size="sm" onClick={handleCustomerLogout}>
                      <LogOut className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => {
                      setCustomerFlow('auth');
                      setAuthFlow('signin');
                    }}>
                      Login
                    </Button>
                  )}
                </>
              )}

              {view === 'admin' && adminLoggedIn && (
                <>
                  <span className="text-sm text-muted-foreground hidden md:inline">
                    Admin Panel
                  </span>
                  <Button variant="ghost" size="sm" onClick={handleAdminLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              )}

              {view === 'delivery' && deliveryPartner && (
                <>
                  <span className="text-sm text-muted-foreground hidden md:inline">
                    {deliveryPartner.name}
                  </span>
                  <Button variant="ghost" size="sm" onClick={handleDeliveryLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Customer View */}
        {view === 'customer' && (
          <>
            {customerFlow === 'auth' && (
              <div className="max-w-2xl mx-auto">
                {authFlow === 'signin' && (
                  <SignInForm
                    onSignIn={handleSignIn}
                    onSwitchToSignUp={() => setAuthFlow('signup')}
                    onForgotPassword={() => setAuthFlow('forgot')}
                    customers={customers}
                  />
                )}

                {authFlow === 'signup' && (
                  <SignupForm
                    onComplete={handleSignupComplete}
                    onSwitchToSignIn={() => setAuthFlow('signin')}
                    customers={customers}
                  />
                )}

                {authFlow === 'forgot' && (
                  <ForgotPasswordForm
                    onBack={() => setAuthFlow('signin')}
                    customers={customers}
                  />
                )}
              </div>
            )}

            {customerFlow === 'shop' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl">Fresh Fruits for You</h2>
                  <p className="text-muted-foreground">
                    Hand-picked, farm-fresh fruits delivered to your doorstep
                  </p>
                </div>

                <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                  <TabsList className="w-full justify-start overflow-x-auto">
                    {categories.map(category => (
                      <TabsTrigger key={category} value={category}>
                        {category}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>

                {loading ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">Loading products...</p>
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🍒</div>
                    <p className="text-muted-foreground">No products available in this category</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => {
                      const cartItem = cartItems.find(item => item.id === product.id);
                      return (
                        <ProductCard
                          key={product.id}
                          product={product}
                          cartQuantity={cartItem?.quantity || 0}
                          onAddToCart={handleAddToCart}
                          onUpdateQuantity={handleUpdateQuantity}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {customerFlow === 'checkout' && customer && (
              <CheckoutPage
                items={cartItems}
                customer={customer}
                onPaymentSuccess={handleOrderSubmit}
                onBack={() => setCustomerFlow('shop')}
              />
            )}

            {customerFlow === 'success' && (
              <div className="max-w-md mx-auto text-center space-y-6 py-12">
                <div className="text-6xl">🎉</div>
                <h2>Order Placed Successfully!</h2>
                <p className="text-muted-foreground">
                  Thank you for your order! You'll receive SMS updates about your delivery.
                </p>
                <div className="flex flex-col gap-3">
                  <Button onClick={() => setCustomerFlow('orders')} size="lg" variant="default">
                    <Package className="h-4 w-4 mr-2" />
                    Track Your Order
                  </Button>
                  <Button onClick={() => setCustomerFlow('shop')} size="lg" variant="outline">
                    Continue Shopping
                  </Button>
                </div>
              </div>
            )}

            {customerFlow === 'orders' && customer && (
              <OrderTracking
                customerId={customer.id}
                customerMobile={customer.mobile}
                onBack={() => setCustomerFlow('shop')}
              />
            )}
          </>
        )}

        {/* Admin View */}
        {view === 'admin' && (
          <>
            {!adminLoggedIn ? (
              <AdminLoginForm onLoginSuccess={handleAdminLogin} />
            ) : (
              <AdminDashboard />
            )}
          </>
        )}

        {/* Delivery View */}
        {view === 'delivery' && (
          <>
            {!deliveryPartner ? (
              <DeliveryLoginForm onLoginSuccess={handleDeliveryLogin} />
            ) : (
              <DeliveryPanel partnerId={deliveryPartner.id} partnerName={deliveryPartner.name} />
            )}
          </>
        )}

        {/* Test View */}
        {view === 'test' && (
          <OrderTestPage />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-12 bg-card">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>© 2025 {APP_NAME}. Fresh fruits delivered with love 🍓</p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}