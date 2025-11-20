import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { fetchDeliveryPartners, submitToSheet, deleteFromSheet } from '../../lib/googleSheets';
import { DeliveryPartner } from '../../lib/types';
import { Plus, Trash2, UserCheck, UserX, Eye, EyeOff, Copy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function DeliveryPartnerManager() {
  const [partners, setPartners] = useState<DeliveryPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    password: '',
  });

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    setLoading(true);
    const data = await fetchDeliveryPartners();
    setPartners(data);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.mobile.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!formData.password || formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    // Check if mobile already exists
    if (partners.some(p => p.mobile === formData.mobile)) {
      toast.error('Mobile number already registered');
      return;
    }

    const newPartner: DeliveryPartner = {
      id: `DEL-${Date.now()}`,
      name: formData.name,
      mobile: formData.mobile,
      password: formData.password,
      isAvailable: true,
    };

    console.log('=== Creating Delivery Partner ===');
    console.log('Partner Data:', newPartner);
    console.log('Password:', newPartner.password);
    console.log('Submitting to sheet: DeliveryPartners');

    await submitToSheet('DeliveryPartners', newPartner);
    setPartners(prev => [...prev, newPartner]);
    
    // Show success with password
    toast.success(`Partner added! Password: ${formData.password}`, {
      duration: 10000,
    });
    
    console.log('✅ Partner added successfully');
    console.log('⚠️ Check Google Sheets to verify password was stored in column D');
    
    setFormData({ name: '', mobile: '', password: '' });
    setOpen(false);
  };

  const toggleAvailability = async (partnerId: string) => {
    const partner = partners.find(p => p.id === partnerId);
    if (!partner) return;
    
    const updatedPartner = { ...partner, isAvailable: !partner.isAvailable };
    
    console.log('🔄 Toggling availability for:', partner.name);
    console.log('  Current status:', partner.isAvailable);
    console.log('  New status:', updatedPartner.isAvailable);
    
    // Update local state immediately for UI responsiveness
    setPartners(prev =>
      prev.map(p =>
        p.id === partnerId ? updatedPartner : p
      )
    );
    
    // Save to Google Sheets
    const success = await submitToSheet('DeliveryPartners', updatedPartner);
    
    if (success) {
      toast.success(`Partner marked as ${updatedPartner.isAvailable ? 'Available' : 'Unavailable'}`);
      console.log('✅ Availability updated in Google Sheets');
    } else {
      // Revert on failure
      setPartners(prev =>
        prev.map(p =>
          p.id === partnerId ? partner : p
        )
      );
      toast.error('Failed to update availability');
      console.error('❌ Failed to update availability in Google Sheets');
    }
  };

  const togglePasswordVisibility = (partnerId: string) => {
    setShowPassword(prev => prev === partnerId ? null : partnerId);
  };

  const copyPassword = async (password: string) => {
    try {
      // Try modern clipboard API
      await navigator.clipboard.writeText(password);
      toast.success('Password copied to clipboard!');
    } catch (err) {
      // Fallback for browsers without clipboard API or HTTPS
      try {
        const textArea = document.createElement('textarea');
        textArea.value = password;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        toast.success('Password copied to clipboard!');
      } catch (fallbackErr) {
        // If all else fails, show password in a toast
        toast.success(`Password: ${password}`, {
          duration: 10000,
        });
      }
    }
  };

  const handleDelete = async (partnerId: string, partnerName: string) => {
    if (!confirm(`Are you sure you want to delete delivery partner "${partnerName}"? This action cannot be undone.`)) {
      return;
    }

    // Remove from local state
    setPartners(prev => prev.filter(p => p.id !== partnerId));
    toast.success('Delivery partner deleted successfully');
    
    console.log('⚠️ Note: Partner removed from display. Consider implementing backend deletion if needed.');
    
    // Delete from Google Sheets
    await deleteFromSheet('DeliveryPartners', partnerId);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Delivery Partners</CardTitle>
              <CardDescription>Manage delivery partners and their availability</CardDescription>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Partner
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Delivery Partner</DialogTitle>
                  <DialogDescription>
                    Add a new delivery partner to the system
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
                      placeholder="Enter partner name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number *</Label>
                    <Input
                      id="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      placeholder="10-digit mobile number"
                      maxLength={10}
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
                      placeholder="Enter password (minimum 6 characters)"
                      minLength={6}
                    />
                    <p className="text-xs text-muted-foreground">
                      Create a secure password for the delivery partner to login with their mobile number.
                    </p>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add Partner</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-8">Loading...</p>
          ) : partners.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No delivery partners added yet</p>
              <Button onClick={() => setOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Partner
              </Button>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Password</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partners.map((partner) => (
                    <TableRow key={partner.id}>
                      <TableCell className="text-sm">{partner.id}</TableCell>
                      <TableCell className="text-sm">{partner.name}</TableCell>
                      <TableCell className="text-sm">{partner.mobile}</TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-mono">
                            {showPassword === partner.id ? partner.password : '••••••'}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => togglePasswordVisibility(partner.id)}
                          >
                            {showPassword === partner.id ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => copyPassword(partner.password)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                            partner.isAvailable
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {partner.isAvailable ? (
                            <>
                              <UserCheck className="h-3 w-3" />
                              Available
                            </>
                          ) : (
                            <>
                              <UserX className="h-3 w-3" />
                              Unavailable
                            </>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleAvailability(partner.id)}
                          >
                            {partner.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(partner.id, partner.name)}
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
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
          <CardTitle className="text-blue-900">🔒 Security Information</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-blue-800 space-y-3">
          <div>
            <p className="mb-2"><strong>Delivery Partner Login:</strong></p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Mobile Number:</strong> Their registered mobile number</li>
              <li><strong>Password:</strong> Admin-created password (see table above)</li>
            </ul>
          </div>
          <div className="pt-2 border-t border-blue-300">
            <p className="text-xs">
              ⚠️ <strong>Admin Only:</strong> Passwords are visible only to admins. 
              Delivery partners cannot see passwords in their panel. 
              Use the <Eye className="h-3 w-3 inline" /> and <Copy className="h-3 w-3 inline" /> buttons to view/copy passwords.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}