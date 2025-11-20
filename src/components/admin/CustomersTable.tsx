import { Customer } from '../../lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CustomersTableProps {
  customers: Customer[];
}

export function CustomersTable({ customers }: CustomersTableProps) {
  console.log('👥 CustomersTable rendering with', customers.length, 'customers');
  
  const handleDownload = () => {
    // Convert customers to CSV
    const headers = ['ID', 'Name', 'Mobile', 'Email', 'Password', 'Door No', 'Building', 'Area/Street', 'City', 'Pincode', 'Landmark', 'Latitude', 'Longitude', 'Created At'];
    const csvData = customers.map(c => [
      c.id,
      c.name,
      c.mobile,
      c.mail, // Fixed: use 'mail' not 'email'
      c.password,
      c.doorNo,
      c.building, // Fixed: use 'building' not 'buildingName'
      c.areaStreet,
      c.city,
      c.pincode,
      c.landmark,
      c.latitude || '',
      c.longitude || '',
      c.createdAt,
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `\"${cell}\"`).join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `customers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    toast.success('Customers data downloaded successfully');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>All Customers</CardTitle>
          <Button onClick={handleDownload} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Pincode</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Registered</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center">
                    No customers found
                  </TableCell>
                </TableRow>
              ) : (
                customers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell className="text-sm">{customer.name}</TableCell>
                    <TableCell className="text-sm">{customer.mobile}</TableCell>
                    <TableCell className="text-sm">{customer.mail}</TableCell>
                    <TableCell className="text-sm">
                      {customer.doorNo}, {customer.building}, {customer.areaStreet}
                    </TableCell>
                    <TableCell className="text-sm">{customer.city}</TableCell>
                    <TableCell className="text-sm">{customer.pincode}</TableCell>
                    <TableCell className="text-sm">
                      {customer.latitude && customer.longitude ? (
                        <a
                          href={`https://www.google.com/maps?q=${customer.latitude},${customer.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          View Map
                        </a>
                      ) : (
                        'N/A'
                      )}
                    </TableCell>
                    <TableCell className="text-sm">
                      {new Date(customer.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}