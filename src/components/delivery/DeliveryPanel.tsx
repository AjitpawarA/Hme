import { useState, useEffect } from 'react';
import { Order } from '../../lib/types';
import { fetchOrders, updateOrderStatus } from '../../lib/googleSheets';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { MapPin, Package, Phone, Navigation, CheckCircle2 } from 'lucide-react';
import { sendSMS } from '../../lib/infobip';
import { toast } from 'sonner@2.0.3';

interface DeliveryPanelProps {
  partnerId: string;
  partnerName: string;
}

export function DeliveryPanel({ partnerId, partnerName }: DeliveryPanelProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const allOrders = await fetchOrders();
      // Filter orders assigned to this delivery partner
      const myOrders = allOrders.filter(
        o => o.deliveryPartnerId === partnerId && 
        (o.orderStatus === 'Out for Delivery' || o.orderStatus === 'Delivered')
      );
      // Sort by date - newest first, but show 'Out for Delivery' first
      myOrders.sort((a, b) => {
        if (a.orderStatus === 'Out for Delivery' && b.orderStatus === 'Delivered') return -1;
        if (a.orderStatus === 'Delivered' && b.orderStatus === 'Out for Delivery') return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      setOrders(myOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 2000); // Refresh every 2 seconds
    return () => clearInterval(interval);
  }, [partnerId]);

  const handleDelivered = async (order: Order) => {
    try {
      // Update order status
      await updateOrderStatus(order.orderId, 'Delivered');

      // Send SMS to customer
      await sendSMS(
        order.customerMobile,
        `✅ Your order ${order.orderId} has been delivered successfully! Thank you for choosing HME's Berrysland. Enjoy your fresh fruits! 🍓`
      );

      toast.success('Order marked as delivered');
      loadOrders();
    } catch (error) {
      console.error('Error marking order as delivered:', error);
      toast.error('Failed to mark order as delivered');
    }
  };

  const getDirections = (order: Order, lat?: number, lng?: number) => {
    if (lat && lng) {
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
    } else {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.deliveryAddress)}`, '_blank');
    }
  };

  const activeOrders = orders.filter(o => o.orderStatus === 'Out for Delivery');
  const completedOrders = orders.filter(o => o.orderStatus === 'Delivered');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>Delivery Panel</h2>
          <p className="text-sm text-muted-foreground">
            Welcome, {partnerName}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-600 animate-pulse"></span>
            <span className="text-sm">Available</span>
          </div>
          <Button variant="outline" onClick={loadOrders} disabled={loading}>
            {loading ? 'Loading...' : 'Refresh'}
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Active Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activeOrders.length}</div>
            <p className="text-xs text-muted-foreground">Orders out for delivery</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Completed Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{completedOrders.length}</div>
            <p className="text-xs text-muted-foreground">Orders delivered</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4">
        {orders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Package className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No deliveries assigned</p>
            </CardContent>
          </Card>
        ) : (
          orders.map((order) => (
            <Card key={order.orderId}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Order {order.orderId}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <Badge>{order.orderStatus}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="text-sm">Customer Details</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>{order.customerName}</p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <a href={`tel:${order.customerMobile}`} className="text-primary hover:underline">
                        {order.customerMobile}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Delivery Address
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {order.deliveryAddress}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm">Order Items</h4>
                  <div className="text-sm text-muted-foreground">
                    {order.items.map((item, idx) => (
                      <p key={idx}>
                        {item.name} x {item.quantity}
                      </p>
                    ))}
                  </div>
                  <p className="text-sm">
                    Total: <span className="text-primary text-lg">₹{order.total.toFixed(2)}</span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => getDirections(order)}
                    variant="outline"
                    className="flex-1"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </Button>
                  
                  {order.orderStatus === 'Out for Delivery' && (
                    <Button
                      onClick={() => handleDelivered(order)}
                      className="flex-1"
                    >
                      Mark as Delivered
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}