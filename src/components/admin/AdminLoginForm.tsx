import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { ShieldCheck } from 'lucide-react';
import { fetchAdmins } from '../../lib/googleSheets';
import { Admin } from '../../lib/types';

interface AdminLoginFormProps {
  onLoginSuccess: () => void;
}

export function AdminLoginForm({ onLoginSuccess }: AdminLoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [fetchingAdmins, setFetchingAdmins] = useState(true);

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    setFetchingAdmins(true);
    const data = await fetchAdmins();
    setAdmins(data);
    setFetchingAdmins(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Verify credentials against Google Sheets data
    const admin = admins.find(
      a => a.username.toLowerCase() === username.toLowerCase() && a.password === password
    );

    if (admin) {
      toast.success(`Welcome, ${admin.name}!`);
      // Store admin info in sessionStorage for this session
      sessionStorage.setItem('adminUser', JSON.stringify(admin));
      onLoginSuccess();
    } else {
      toast.error('Invalid username or password');
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>
            Access the admin dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          {fetchingAdmins ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading...</p>
            </div>
          ) : admins.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-destructive mb-4">No admin accounts found in Google Sheets!</p>
              <p className="text-sm text-muted-foreground">
                Please add an admin account in the Google Sheets "Admins" tab
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading} size="lg">
                {loading ? 'Logging in...' : 'Login as Admin'}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}