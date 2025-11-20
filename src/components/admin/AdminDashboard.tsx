import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { OrdersTable } from './OrdersTable';
import { CustomersTable } from './CustomersTable';
import { ProductsManager } from './ProductsManager';
import { SalesReports } from './SalesReports';
import { DeliveryPartnerManager } from './DeliveryPartnerManager';
import { AdminManager } from './AdminManager';
import { ConnectionTest } from './ConnectionTest';
import { fetchOrders, fetchCustomers, fetchProducts, fetchDeliveryPartners } from '../../lib/googleSheets';
import { Order, Customer, Product, DeliveryPartner } from '../../lib/types';
import { DASHBOARD_REFRESH_INTERVAL } from '../../lib/constants';
import { BarChart3, Users, Package, TrendingUp, Truck, ShieldCheck, Wrench } from 'lucide-react';

export function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [deliveryPartners, setDeliveryPartners] = useState<DeliveryPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    loadData();
    const interval = setInterval(() => {
      loadData();
      setLastRefresh(new Date());
    }, DASHBOARD_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [ordersData, customersData, productsData, partnersData] = await Promise.all([
      fetchOrders(),
      fetchCustomers(),
      fetchProducts(),
      fetchDeliveryPartners(),
    ]);
    setOrders(ordersData);
    setCustomers(customersData);
    setProducts(productsData);
    setDeliveryPartners(partnersData);
    setLoading(false);
    
    console.log('📊 Admin Dashboard Data Loaded:');
    console.log(`  Orders: ${ordersData.length}`);
    console.log(`  Customers: ${customersData.length}`);
    console.log(`  Products: ${productsData.length}`);
    console.log(`  Delivery Partners: ${partnersData.length}`);
    console.log(`  Available Partners: ${partnersData.filter(p => p.isAvailable).length}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl">Admin Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            Last refreshed: {lastRefresh.toLocaleTimeString()}
          </p>
        </div>
      </div>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="grid w-full grid-cols-7 gap-1">
          <TabsTrigger value="orders" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Orders</span>
          </TabsTrigger>
          <TabsTrigger value="customers" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Customers</span>
          </TabsTrigger>
          <TabsTrigger value="products" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Products</span>
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Reports</span>
          </TabsTrigger>
          <TabsTrigger value="delivery" className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            <span className="hidden sm:inline">Delivery</span>
          </TabsTrigger>
          <TabsTrigger value="admins" className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Admins</span>
          </TabsTrigger>
          <TabsTrigger value="connection" className="flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            <span className="hidden sm:inline">Test</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <OrdersTable 
            orders={orders} 
            deliveryPartners={deliveryPartners}
            onRefresh={loadData} 
          />
        </TabsContent>

        <TabsContent value="customers">
          <CustomersTable customers={customers} />
        </TabsContent>

        <TabsContent value="products">
          <ProductsManager products={products} onRefresh={loadData} onProductsChange={setProducts} />
        </TabsContent>

        <TabsContent value="reports">
          <SalesReports />
        </TabsContent>

        <TabsContent value="delivery">
          <DeliveryPartnerManager />
        </TabsContent>

        <TabsContent value="admins">
          <AdminManager />
        </TabsContent>

        <TabsContent value="connection">
          <ConnectionTest />
        </TabsContent>
      </Tabs>
    </div>
  );
}