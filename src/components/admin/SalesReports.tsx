import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { fetchOrders, fetchProducts } from '../../lib/googleSheets';
import { Order, Product } from '../../lib/types';
import { Download, TrendingUp, DollarSign, Package, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SalesReports() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [ordersData, productsData] = await Promise.all([
      fetchOrders(),
      fetchProducts(),
    ]);
    setOrders(ordersData);
    setProducts(productsData);
    setLoading(false);
  };

  // Filter orders by date range
  const getFilteredOrdersByDate = () => {
    if (!startDate && !endDate) return orders;
    
    return orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      
      if (start && end) {
        return orderDate >= start && orderDate <= end;
      } else if (start) {
        return orderDate >= start;
      } else if (end) {
        return orderDate <= end;
      }
      return true;
    });
  };

  // Get product-wise sales
  const getProductWiseSales = () => {
    const filteredOrders = getFilteredOrdersByDate();
    const productSales: Record<string, { name: string; quantity: number; revenue: number; orders: number }> = {};

    filteredOrders.forEach(order => {
      order.items.forEach(item => {
        if (selectedProduct === 'all' || item.id === selectedProduct) {
          if (!productSales[item.id]) {
            productSales[item.id] = {
              name: item.name,
              quantity: 0,
              revenue: 0,
              orders: 0,
            };
          }
          productSales[item.id].quantity += item.quantity;
          productSales[item.id].revenue += item.sellingPrice * item.quantity;
          productSales[item.id].orders += 1;
        }
      });
    });

    return Object.values(productSales).sort((a, b) => b.revenue - a.revenue);
  };

  // Get date-wise sales
  const getDateWiseSales = () => {
    const filteredOrders = getFilteredOrdersByDate();
    const dateSales: Record<string, { date: string; orders: number; revenue: number; items: number }> = {};

    filteredOrders.forEach(order => {
      const date = new Date(order.createdAt).toLocaleDateString('en-IN');
      if (!dateSales[date]) {
        dateSales[date] = {
          date,
          orders: 0,
          revenue: 0,
          items: 0,
        };
      }
      dateSales[date].orders += 1;
      dateSales[date].revenue += order.total;
      dateSales[date].items += order.items.reduce((sum, item) => sum + item.quantity, 0);
    });

    return Object.values(dateSales).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  // Get summary statistics
  const getSummary = () => {
    const filteredOrders = getFilteredOrdersByDate();
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = filteredOrders.length;
    const totalItems = filteredOrders.reduce((sum, order) => 
      sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
    );
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    return { totalRevenue, totalOrders, totalItems, avgOrderValue };
  };

  const handleDownloadReport = (type: 'date' | 'product') => {
    let csvContent = '';
    let filename = '';

    if (type === 'date') {
      const data = getDateWiseSales();
      csvContent = 'Date,Orders,Revenue (₹),Items Sold\n' +
        data.map(row => `"${row.date}",${row.orders},${row.revenue.toFixed(2)},${row.items}`).join('\n');
      filename = `date-wise-sales-${new Date().toISOString().split('T')[0]}.csv`;
    } else {
      const data = getProductWiseSales();
      csvContent = 'Product,Quantity Sold,Revenue (₹),Number of Orders\n' +
        data.map(row => `"${row.name}",${row.quantity},${row.revenue.toFixed(2)},${row.orders}`).join('\n');
      filename = `product-wise-sales-${new Date().toISOString().split('T')[0]}.csv`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success('Report downloaded successfully');
  };

  const summary = getSummary();
  const dateWiseSales = getDateWiseSales();
  const productWiseSales = getProductWiseSales();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl">Sales Reports</h2>
          <p className="text-muted-foreground">
            Analyze sales performance by date and product
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product">Product Filter</Label>
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger>
                  <SelectValue placeholder="All Products" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  {products.map(product => (
                    <SelectItem key={product.id} value={product.id}>
                      {product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">₹{summary.totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              From {summary.totalOrders} orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Orders</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{summary.totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              {summary.totalItems} items sold
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg Order Value</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">₹{summary.avgOrderValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Per order average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Items Sold</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{summary.totalItems}</div>
            <p className="text-xs text-muted-foreground">
              Total items count
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Reports Tabs */}
      <Tabs defaultValue="date" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="date">Date-Wise Sales</TabsTrigger>
          <TabsTrigger value="product">Product-Wise Sales</TabsTrigger>
        </TabsList>

        {/* Date-Wise Report */}
        <TabsContent value="date">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Date-Wise Sales Report</CardTitle>
                  <CardDescription>Sales breakdown by date</CardDescription>
                </div>
                <Button onClick={() => handleDownloadReport('date')} variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-8">Loading...</p>
              ) : dateWiseSales.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  No sales data for selected date range
                </p>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Orders</TableHead>
                        <TableHead>Items Sold</TableHead>
                        <TableHead>Revenue</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {dateWiseSales.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell>{row.date}</TableCell>
                          <TableCell>{row.orders}</TableCell>
                          <TableCell>{row.items}</TableCell>
                          <TableCell>₹{row.revenue.toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Product-Wise Report */}
        <TabsContent value="product">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Product-Wise Sales Report</CardTitle>
                  <CardDescription>Sales breakdown by product</CardDescription>
                </div>
                <Button onClick={() => handleDownloadReport('product')} variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-8">Loading...</p>
              ) : productWiseSales.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  No sales data available
                </p>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Quantity Sold</TableHead>
                        <TableHead>Number of Orders</TableHead>
                        <TableHead>Revenue</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {productWiseSales.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>{row.quantity}</TableCell>
                          <TableCell>{row.orders}</TableCell>
                          <TableCell>₹{row.revenue.toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
