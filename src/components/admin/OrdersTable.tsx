import { useState } from 'react';
import { Order, DeliveryPartner } from '../../lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { sendSMS } from '../../lib/infobip';
import { updateOrderWithDelivery, updateOrderStatus } from '../../lib/googleSheets';
import { toast } from 'sonner@2.0.3';
import { Truck, MapPin } from 'lucide-react';

interface OrdersTableProps {
  orders: Order[];
  deliveryPartners: DeliveryPartner[];
  onRefresh: () => void;
}

export function OrdersTable({ orders, deliveryPartners, onRefresh }: OrdersTableProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<string>('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [assigningDelivery, setAssigningDelivery] = useState(false);

  // Debug logging for delivery partners
  console.log('🚚 OrdersTable Delivery Partners:', {
    total: deliveryPartners?.length || 0,
    available: deliveryPartners?.filter(p => p.isAvailable).length || 0,
    partners: deliveryPartners?.map(p => ({
      id: p.id,
      name: p.name,
      isAvailable: p.isAvailable
    }))
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Pending': 'secondary',
      'Confirmed': 'default',
      'Preparing': 'default',
      'Out for Delivery': 'default',
      'Delivered': 'default',
      'Cancelled': 'destructive',
    };
    return colors[status] || 'secondary';
  };

  const handleAssignDelivery = async () => {
    if (!selectedOrder || !selectedPartner) return;

    const partner = deliveryPartners.find(p => p.id === selectedPartner);
    if (!partner) return;

    setAssigningDelivery(true);
    try {
      // Update order with delivery partner
      await updateOrderWithDelivery(
        selectedOrder,
        partner.id,
        partner.name,
        partner.mobile
      );

      // Send SMS to delivery partner
      const deliveryAddress = selectedOrder.deliveryAddress;
      await sendSMS(
        partner.mobile,
        `🚚 New delivery assigned! Order: ${selectedOrder.orderId}. Pickup from HME's Berrysland. Deliver to: ${deliveryAddress}. Customer: ${selectedOrder.customerMobile}`
      );

      // Send SMS to customer
      await sendSMS(
        selectedOrder.customerMobile,
        `🚚 Your order ${selectedOrder.orderId} is out for delivery! Our delivery partner ${partner.name} (${partner.mobile}) will deliver it soon. Track your order in the app!`
      );

      toast.success(`Delivery partner ${partner.name} assigned successfully!`);
      setDialogOpen(false);
      setSelectedOrder(null);
      setSelectedPartner('');
      
      // Wait 2 seconds for the sheet to update (new row to be appended)
      setTimeout(() => {
        onRefresh();
      }, 2000);
    } catch (error) {
      toast.error('Failed to assign delivery partner. Please try again.');
      console.error('Error assigning delivery:', error);
    } finally {
      setAssigningDelivery(false);
    }
  };

  const handleStatusChange = async (order: Order, newStatus: string) => {
    try {
      await updateOrderStatus(order, newStatus);

      // Send SMS based on status
      let message = '';
      if (newStatus === 'Preparing') {
        message = `📦 Great news! Your order ${order.orderId} is now being prepared. We'll notify you once it's out for delivery.`;
      } else if (newStatus === 'Delivered') {
        message = `✅ Your order ${order.orderId} has been delivered! Thank you for shopping at HME's Berrysland. We hope you enjoy your fresh fruits! 🍓`;
      } else if (newStatus === 'Cancelled') {
        message = `❌ Your order ${order.orderId} has been cancelled. If you have any questions, please contact us.`;
      }

      if (message) {
        await sendSMS(order.customerMobile, message);
      }

      toast.success(`Order status updated to ${newStatus}`);
      onRefresh();
    } catch (error) {
      toast.error('Failed to update order status');
      console.error('Error updating status:', error);
    }
  };

  const openAssignDialog = (order: Order) => {
    console.log('🚚 Opening assign dialog for order:', order.orderId);
    console.log('📊 Delivery Partners State:', {
      total: deliveryPartners?.length || 0,
      available: deliveryPartners?.filter(p => p.isAvailable).length || 0,
      allPartners: deliveryPartners?.map(p => ({
        id: p.id,
        name: p.name,
        isAvailable: p.isAvailable,
        isAvailableType: typeof p.isAvailable
      }))
    });
    setSelectedOrder(order);
    setDialogOpen(true);
  };

  const closeAssignDialog = () => {
    setDialogOpen(false);
    setSelectedOrder(null);
    setSelectedPartner('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center">
                    No orders found
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => (
                  <TableRow key={order.orderId}>
                    <TableCell className="text-sm">{order.orderId}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{order.customerName}</div>
                        <div className="text-muted-foreground">{order.customerMobile}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {order.items.length} item(s)
                    </TableCell>
                    <TableCell className="text-sm">₹{order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(order.orderStatus) as any}>
                        {order.orderStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-green-600">
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {order.orderStatus === 'Confirmed' && (
                          <Button
                            size="sm"
                            onClick={() => handleStatusChange(order, 'Preparing')}
                          >
                            Mark Preparing
                          </Button>
                        )}
                        {order.orderStatus === 'Preparing' && (
                          <Button
                            size="sm"
                            onClick={() => openAssignDialog(order)}
                          >
                            <Truck className="mr-2 h-4 w-4" />
                            Order Ready - Assign Delivery
                          </Button>
                        )}
                        {order.orderStatus === 'Out for Delivery' && (
                          <Button
                            size="sm"
                            onClick={() => handleStatusChange(order, 'Delivered')}
                          >
                            Mark Delivered
                          </Button>
                        )}
                        {(order.orderStatus === 'Confirmed' || order.orderStatus === 'Preparing') && (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleStatusChange(order, 'Cancelled')}
                          >
                            Cancel Order
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Assign Delivery Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Delivery Partner</DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Order: {selectedOrder.orderId}
                  </p>
                  <div className="space-y-1">
                    <p className="text-sm">
                      <MapPin className="inline h-4 w-4 mr-1" />
                      {selectedOrder.deliveryAddress}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Customer: {selectedOrder.customerName} ({selectedOrder.customerMobile})
                    </p>
                    <p className="text-sm">
                      Total Amount: ₹{selectedOrder.total.toFixed(2)}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm">Select Delivery Partner</label>
                  
                  {(!deliveryPartners || deliveryPartners.filter(p => p.isAvailable).length === 0) ? (
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                      <p className="text-sm text-yellow-800">
                        No available delivery partners. Please ensure at least one delivery partner is marked as available.
                      </p>
                    </div>
                  ) : (
                    <>
                      <Select value={selectedPartner} onValueChange={setSelectedPartner}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select delivery partner" />
                        </SelectTrigger>
                        <SelectContent>
                          {deliveryPartners.filter(p => p.isAvailable).map(partner => (
                            <SelectItem key={partner.id} value={partner.id}>
                              {partner.name} - {partner.mobile}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <div className="flex gap-2">
                        <Button
                          onClick={closeAssignDialog}
                          variant="outline"
                          className="flex-1"
                          disabled={assigningDelivery}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleAssignDelivery}
                          disabled={!selectedPartner || assigningDelivery}
                          className="flex-1"
                        >
                          {assigningDelivery ? 'Assigning...' : 'Confirm Assignment'}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}