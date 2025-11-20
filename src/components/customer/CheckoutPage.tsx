import { ArrowLeft, Truck, Package, IndianRupee, CreditCard, Banknote } from 'lucide-react';
import { useState } from 'react';
import { Customer } from '@/lib/types';
import { toast } from 'sonner@2.0.3';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { DELIVERY_CHARGE, isRazorpayConfigured } from '@/lib/constants';
import { initiateRazorpayPayment } from '@/lib/razorpay';

interface CartItem {
  id: string;
  name: string;
  sellingPrice: number;
  quantity: number;
}

interface CheckoutPageProps {
  items: CartItem[];
  customer: Customer;
  onPaymentSuccess: (paymentId: string, orderId: string) => void;
  onBack: () => void;
}

export function CheckoutPage({ items, customer, onPaymentSuccess, onBack }: CheckoutPageProps) {
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('cod'); // Default to COD
  
  const subtotal = items.reduce((sum, item) => sum + item.sellingPrice * item.quantity, 0);
  const deliveryCharge = DELIVERY_CHARGE;
  const total = subtotal + deliveryCharge;

  const handleRazorpayPayment = async () => {
    setProcessing(true);
    
    try {
      const orderId = `ORD-${Date.now()}`;
      
      console.log('🔵 RAZORPAY PAYMENT INITIATED');
      console.log('Order ID:', orderId);
      console.log('Customer:', customer.name);
      console.log('Amount:', total);
      console.log('Customer Email:', customer.mail);
      
      await initiateRazorpayPayment({
        orderId,
        customerId: customer.id,
        customerName: customer.name,
        customerEmail: customer.mail,
        customerMobile: customer.mobile,
        amount: total,
        onSuccess: (paymentId, razorpayOrderId, signature) => {
          console.log('✅ Payment successful:', { paymentId, razorpayOrderId, signature });
          onPaymentSuccess(paymentId, orderId);
          setProcessing(false);
          toast.success('Payment successful! Your order has been placed.');
        },
        onFailure: (error) => {
          console.error('❌ Payment failed:', error);
          setProcessing(false);
          toast.error(error.error || 'Payment failed. Please try again.');
        },
      });
    } catch (error) {
      console.error('❌ Payment error:', error);
      setProcessing(false);
      toast.error('Payment failed. Please try again.');
    }
  };

  const handleCODOrder = () => {
    // Cash on Delivery - No payment gateway needed
    setProcessing(true);
    
    setTimeout(() => {
      const orderId = `ORD-${Date.now()}`;
      const paymentId = `COD-${Date.now()}`;
      
      console.log('✅ COD Order placed:', { orderId, paymentId, total, customer: customer.name });
      
      onPaymentSuccess(paymentId, orderId);
      setProcessing(false);
      toast.success('Order placed successfully! Pay cash on delivery.');
    }, 1000);
  };

  const handlePlaceOrder = () => {
    if (paymentMethod === 'razorpay' && isRazorpayConfigured()) {
      handleRazorpayPayment();
    } else {
      handleCODOrder();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="outline" onClick={onBack}>
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Shopping
      </Button>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Delivery Address Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Delivery Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="font-medium">{customer.name}</p>
              <p className="text-sm text-muted-foreground">{customer.mobile}</p>
            </div>
            
            <Separator />
            
            <div className="text-sm space-y-1">
              <p>{customer.doorNo}, {customer.building}</p>
              <p>{customer.areaStreet}</p>
              <p>{customer.city} - {customer.pincode}</p>
              {customer.landmark && (
                <p className="text-muted-foreground">Landmark: {customer.landmark}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Order Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Items List */}
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{(item.sellingPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <Separator />
            
            {/* Price Breakdown */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Charge</span>
                <span>₹{deliveryCharge}</span>
              </div>
            </div>
            
            <Separator />
            
            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-lg">Total Amount</span>
              <span className="text-2xl text-primary">₹{total.toFixed(2)}</span>
            </div>

            <Separator />

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Select Payment Method:</p>
              
              {/* Cash on Delivery Option */}
              <button
                className={`w-full p-3 border rounded-lg flex items-center gap-3 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-950'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                onClick={() => setPaymentMethod('cod')}
                disabled={processing}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === 'cod' ? 'border-purple-600' : 'border-gray-300'
                }`}>
                  {paymentMethod === 'cod' && (
                    <div className="w-3 h-3 rounded-full bg-purple-600" />
                  )}
                </div>
                <Banknote className="h-5 w-5 text-green-600" />
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium">Cash on Delivery</p>
                  <p className="text-xs text-muted-foreground">
                    Pay cash at the time of delivery
                  </p>
                </div>
              </button>

              {/* Razorpay Option (if configured) */}
              {isRazorpayConfigured() && (
                <button
                  className={`w-full p-3 border rounded-lg flex items-center gap-3 transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-950'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                  onClick={() => setPaymentMethod('razorpay')}
                  disabled={processing}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === 'razorpay' ? 'border-purple-600' : 'border-gray-300'
                  }`}>
                    {paymentMethod === 'razorpay' && (
                      <div className="w-3 h-3 rounded-full bg-purple-600" />
                    )}
                  </div>
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">Pay Online</p>
                    <p className="text-xs text-muted-foreground">
                      Card, UPI, Net Banking, Wallets
                    </p>
                  </div>
                </button>
              )}
            </div>

            <Separator />

            {/* Place Order Button */}
            <Button
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
              size="lg"
              onClick={handlePlaceOrder}
              disabled={processing}
            >
              {paymentMethod === 'razorpay' ? (
                <>
                  <CreditCard className="mr-2 h-5 w-5" />
                  {processing ? 'Processing Payment...' : 'Pay Now'}
                </>
              ) : (
                <>
                  <Truck className="mr-2 h-5 w-5" />
                  {processing ? 'Placing Order...' : 'Place Order'}
                </>
              )}
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              {paymentMethod === 'razorpay' 
                ? 'Secure payment powered by Razorpay'
                : 'Fresh fruits delivered from our farm in Nilgiris'
              }
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
