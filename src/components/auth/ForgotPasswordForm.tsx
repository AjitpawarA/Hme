import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { Customer } from '../../lib/types';
import { sendPasswordEmail } from '../../lib/email';
import { ArrowLeft } from 'lucide-react';

interface ForgotPasswordFormProps {
  onBack: () => void;
  customers: Customer[];
}

export function ForgotPasswordForm({ onBack, customers }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Find customer by email
    const customer = customers.find(c => c.email.toLowerCase() === email.toLowerCase());

    if (!customer) {
      toast.error('Email not found. Please check and try again.');
      setLoading(false);
      return;
    }

    // Send password to email
    const success = await sendPasswordEmail(customer.email, customer.password);

    if (success) {
      toast.success(`Password sent to ${customer.email}! Please check your inbox.`);
      // In demo, show the password
      toast.info(`Demo Mode: Your password is "${customer.password}"`, {
        duration: 8000,
      });
    } else {
      toast.error('Failed to send email. Please try again later.');
    }

    setLoading(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Forgot Password?</CardTitle>
        <CardDescription>
          Enter your email address and we'll send you your password
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Sending...' : 'Send Password'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={onBack}
            className="w-full"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Sign In
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
