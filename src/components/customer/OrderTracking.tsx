import { useState, useEffect } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ArrowLeft, Package, CheckCircle2, Truck, MapPin, Clock } from 'lucide-react';
import { Order } from '../../lib/types';
import { fetchOrders } from '../../lib/googleSheets';

interface OrderTrackingProps {
  customerId: string;
  customerMobile: string;
  onBack: () => void;
}

export function OrderTracking({ customerId, customerMobile, onBack }: OrderTrackingProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔍 LOADING ORDERS FOR CUSTOMER');
      console.log('Customer ID:', customerId);
      console.log('Customer Mobile:', customerMobile);
      
      const allOrders = await fetchOrders();
      console.log('📦 All Orders Fetched:', allOrders.length);
      console.log('Orders Data:', allOrders);
      
      // Filter orders by customer ID or mobile
      const customerOrders = allOrders.filter(
        order => order.customerId === customerId || order.customerMobile === customerMobile
      );
      
      console.log('✅ Customer Orders Filtered:', customerOrders.length);
      console.log('Customer Orders:', customerOrders);
      
      // Sort by date (newest first)
      customerOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setOrders(customerOrders);
    } catch (err) {
      console.error('❌ Error loading orders:', err);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-500';
      case 'Preparing':
        return 'bg-yellow-500';
      case 'Out for Delivery':
        return 'bg-purple-500';
      case 'Delivered':
        return 'bg-green-500';
      case 'Cancelled':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return <CheckCircle2 className="h-5 w-5" />;
      case 'Preparing':
        return <Package className="h-5 w-5" />;
      case 'Out for Delivery':
        return <Truck className="h-5 w-5" />;
      case 'Delivered':
        return <MapPin className="h-5 w-5" />;
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  const getOrderStatusSteps = (currentStatus: string) => {
    const steps = [
      { status: 'Confirmed', label: 'Order Confirmed', icon: CheckCircle2 },
      { status: 'Preparing', label: 'Preparing', icon: Package },
      { status: 'Out for Delivery', label: 'Out for Delivery', icon: Truck },
      { status: 'Delivered', label: 'Delivered', icon: MapPin },
    ];

    const currentIndex = steps.findIndex(s => s.status === currentStatus);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      active: index === currentIndex,
    }));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Shop
        </Button>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Shop
        </Button>
        <div className="text-center py-12">
          <p className="text-red-500">Error: {error}</p>
          <Button variant="ghost" size="sm" onClick={loadOrders}>
            Refresh Orders
          </Button>
        </div>
      </div>
    );
  }

  if (selectedOrder) {
    const statusSteps = getOrderStatusSteps(selectedOrder.orderStatus);
    
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => setSelectedOrder(null)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to All Orders
        </Button>

        <Card className="p-6">
          <div className="space-y-6">
            {/* Order Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl mb-1">Order #{selectedOrder.orderId.slice(-8).toUpperCase()}</h2>
                <p className="text-sm text-muted-foreground">
                  Placed on {formatDate(selectedOrder.createdAt)}
                </p>
              </div>
              <Badge className={`${getStatusColor(selectedOrder.orderStatus)} text-white`}>
                {selectedOrder.orderStatus}
              </Badge>
            </div>

            <Separator />

            {/* Order Tracking Timeline */}
            <div className="space-y-4">
              <h3 className="text-lg">Order Tracking</h3>
              <div className="relative">
                {statusSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.status} className="flex items-start mb-6 last:mb-0">
                      {/* Timeline Line */}
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`absolute left-[15px] top-[40px] w-0.5 h-12 ${
                            step.completed ? 'bg-primary' : 'bg-gray-300'
                          }`}
                          style={{ top: `${index * 64 + 40}px` }}
                        />
                      )}
                      
                      {/* Icon */}
                      <div
                        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                          step.completed
                            ? 'border-primary bg-primary text-white'
                            : 'border-gray-300 bg-white text-gray-400'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      
                      {/* Content */}
                      <div className="ml-4 flex-1">
                        <p className={`${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {step.label}
                        </p>
                        {step.active && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {selectedOrder.updatedAt && `Updated: ${formatDate(selectedOrder.updatedAt)}`}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Delivery Address */}
            <div className="space-y-2">
              <h3 className="text-lg">Delivery Address</h3>
              <p className="text-sm text-muted-foreground">{selectedOrder.deliveryAddress}</p>
            </div>

            <Separator />

            {/* Order Items */}
            <div className="space-y-3">
              <h3 className="text-lg">Order Items</h3>
              {selectedOrder.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{item.emoji}</div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ₹{item.sellingPrice} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-medium">₹{(item.sellingPrice * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <Separator />

            {/* Payment Details */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{selectedOrder.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Charges</span>
                <span>{selectedOrder.total >= 500 ? 'FREE' : '₹40'}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-lg">₹{selectedOrder.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Payment Status</span>
                <Badge variant={selectedOrder.paymentStatus === 'Paid' ? 'default' : 'secondary'}>
                  {selectedOrder.paymentStatus}
                </Badge>
              </div>
              {selectedOrder.paymentId && (
                <p className="text-xs text-muted-foreground">
                  Payment ID: {selectedOrder.paymentId}
                </p>
              )}
            </div>

            {/* Delivery Partner Info */}
            {selectedOrder.deliveryPartnerId && (
              <>
                <Separator />
                <div className="space-y-2">
                  <h3 className="text-lg">Delivery Partner</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedOrder.deliveryPartnerName || 'Assigned'}
                  </p>
                  {selectedOrder.deliveryPartnerMobile && (
                    <p className="text-sm text-muted-foreground">
                      Contact: {selectedOrder.deliveryPartnerMobile}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-1">My Orders</h2>
          <p className="text-sm text-muted-foreground">Track your order status and history</p>
        </div>
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Shop
        </Button>
      </div>

      {orders.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl mb-2">No Orders Yet</h3>
          <p className="text-muted-foreground mb-6">
            You haven't placed any orders yet. Start shopping to see your orders here!
          </p>
          <Button onClick={onBack}>Start Shopping</Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card
              key={order.orderId}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedOrder(order)}
            >
              <div className="space-y-4">
                {/* Order Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="mb-1">Order #{order.orderId.slice(-8).toUpperCase()}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(order.orderStatus)} text-white`}>
                    <span className="mr-1">{getStatusIcon(order.orderStatus)}</span>
                    {order.orderStatus}
                  </Badge>
                </div>

                {/* Order Items Summary */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Package className="h-4 w-4" />
                  <span>{order.items.length} item(s)</span>
                  <span>•</span>
                  <span>₹{order.total.toFixed(2)}</span>
                </div>

                {/* Order Items Preview */}
                <div className="flex items-center gap-2">
                  {order.items.slice(0, 5).map((item) => (
                    <div key={item.id} className="text-2xl" title={item.name}>
                      {item.emoji}
                    </div>
                  ))}
                  {order.items.length > 5 && (
                    <span className="text-sm text-muted-foreground">
                      +{order.items.length - 5} more
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <Button variant="outline" className="w-full" onClick={() => setSelectedOrder(order)}>
                  View Details & Track Order
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Refresh Button */}
      <div className="text-center">
        <Button variant="ghost" size="sm" onClick={loadOrders}>
          Refresh Orders
        </Button>
      </div>
    </div>
  );
}