import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Plus, Shield, Trash2, RefreshCw, Eye, EyeOff, Copy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { fetchAdmins, submitToSheet } from '../../lib/googleSheets';
import { Admin } from '../../lib/types';

export function AdminManager() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    mobile: '',
    email: '',
  });

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    setLoading(true);
    const data = await fetchAdmins();
    setAdmins(data);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    // Check if username already exists
    if (admins.some(a => a.username.toLowerCase() === formData.username.toLowerCase())) {
      toast.error('Username already exists');
      return;
    }

    const newAdmin: Admin = {
      id: `ADMIN-${Date.now()}`,
      username: formData.username,
      password: formData.password,
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      createdAt: new Date().toISOString(),
    };

    // Submit to Google Sheets
    await submitToSheet('Admins', newAdmin);
    
    // Update local state
    setAdmins(prev => [...prev, newAdmin]);
    
    setFormData({ username: '', password: '', name: '', mobile: '', email: '' });
    setOpen(false);
    toast.success('Admin added successfully to Google Sheets');
  };

  const handleRefresh = () => {
    loadAdmins();
    toast.success('Admin list refreshed');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Admin Management</CardTitle>
              <CardDescription>Manage admin users and their credentials (stored in Google Sheets)</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleRefresh} variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Admin
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Admin</DialogTitle>
                    <DialogDescription>
                      Create a new admin account - data will be saved to Google Sheets
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter admin name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="username">Username *</Label>
                      <Input
                        id="username"
                        required
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/\s/g, '') })}
                        placeholder="Enter username (lowercase, no spaces)"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="At least 6 characters"
                        minLength={6}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <Input
                        id="mobile"
                        type="tel"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="admin@example.com"
                      />
                    </div>

                    <div className="bg-yellow-50 p-3 rounded-md text-sm">
                      <p className="text-yellow-800">
                        ⚠️ <strong>Important:</strong> Admin details will be saved to Google Sheets "Admins" tab
                      </p>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">Add Admin</Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8">Loading admins from Google Sheets...</p>
          ) : admins.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No admins found in Google Sheets</p>
              <Button onClick={() => setOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Admin
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Username</TableHead>
                    <TableHead>Password</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {admins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell className="text-sm">{admin.id}</TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-2">
                          {admin.id.startsWith('ADMIN-00') && (
                            <Shield className="h-4 w-4 text-primary" />
                          )}
                          {admin.name}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{admin.username}</TableCell>
                      <TableCell className="text-sm font-mono">
                        <div className="flex items-center">
                          <Input
                            type={showPassword === admin.id ? 'text' : 'password'}
                            value={admin.password}
                            readOnly
                            className="bg-transparent border-none focus:outline-none"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowPassword(showPassword === admin.id ? null : admin.id)}
                          >
                            {showPassword === admin.id ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{admin.mobile || '-'}</TableCell>
                      <TableCell className="text-sm">{admin.email || '-'}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(admin.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Google Sheets Integration</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-blue-800 space-y-2">
          <p>✅ Admin data is stored in Google Sheets "Admins" tab</p>
          <p>✅ All admins can login with their username and password</p>
          <p>✅ Passwords are visible for easy recovery</p>
          <p>⚠️ For production, implement password encryption</p>
          <p className="mt-4 text-xs">
            <strong>Sheet Columns:</strong> ID, Name, Username, Password, Mobile, Email, Created At
          </p>
        </CardContent>
      </Card>
    </div>
  );
}