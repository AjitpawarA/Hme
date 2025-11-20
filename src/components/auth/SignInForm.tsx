import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { Customer } from '../../lib/types';

interface SignInFormProps {
  onSignIn: (customer: Customer) => void;
  onSwitchToSignUp: () => void;
  onForgotPassword: () => void;
  customers: Customer[];
}

export function SignInForm({ onSignIn, onSwitchToSignUp, onForgotPassword, customers }: SignInFormProps) {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Find customer by mobile
    const customer = customers.find(c => c.mobile === mobile);

    if (!customer) {
      toast.error('Mobile number not registered. Please sign up first.');
      setLoading(false);
      return;
    }

    if (customer.password !== password) {
      toast.error('Invalid password. Please try again.');
      setLoading(false);
      return;
    }

    toast.success('Login successful!');
    onSignIn(customer);
    setLoading(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Welcome Back!</CardTitle>
        <CardDescription>Sign in to your account</CardDescription>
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

          <div className="flex justify-end">
            <Button
              type="button"
              variant="link"
              onClick={onForgotPassword}
              className="text-sm px-0"
            >
              Forgot Password?
            </Button>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">Don't have an account? </span>
            <Button
              type="button"
              variant="link"
              onClick={onSwitchToSignUp}
              className="px-0"
            >
              Sign Up
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
