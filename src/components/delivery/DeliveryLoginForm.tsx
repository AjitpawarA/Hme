import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { Truck } from 'lucide-react';
import { fetchDeliveryPartners } from '../../lib/googleSheets';
import { DeliveryPartner } from '../../lib/types';

interface DeliveryLoginFormProps {
  onLoginSuccess: (partner: DeliveryPartner) => void;
}

export function DeliveryLoginForm({ onLoginSuccess }: DeliveryLoginFormProps) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [partners, setPartners] = useState<DeliveryPartner[]>([]);

  useEffect(() => {
    loadPartners();
  }, []);

  const loadPartners = async () => {
    const data = await fetchDeliveryPartners();
    setPartners(data);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Find delivery partner by mobile
    const partner = partners.find(p => p.mobile === mobile);

    if (!partner) {
      toast.error('Mobile number not registered as delivery partner');
      setLoading(false);
      return;
    }

    // Validate password from Google Sheets
    if (password !== partner.password) {
      toast.error('Invalid password');
      setLoading(false);
      return;
    }

    toast.success(`Welcome, ${partner.name}!`);
    onLoginSuccess(partner);
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Truck className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle>Delivery Partner Login</CardTitle>
          <CardDescription>
            Access your delivery assignments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input
                id="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                required
                maxLength={10}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading} size="lg">
              {loading ? 'Logging in...' : 'Login as Delivery Partner'}
            </Button>

            <div className="text-center text-sm text-muted-foreground pt-2">
              <p>Contact admin if you don't have your password</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}