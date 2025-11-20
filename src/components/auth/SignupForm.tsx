import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { MapPin } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Customer } from '../../lib/types';

interface SignupFormProps {
  onComplete: (customer: Customer) => void;
  onSwitchToSignIn: () => void;
  customers: Customer[];
}

export function SignupForm({ onComplete, onSwitchToSignIn, customers }: SignupFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    mail: '',
    password: '',
    confirmPassword: '',
    doorNo: '',
    building: '',
    areaStreet: '',
    city: '',
    pincode: '',
    landmark: '',
  });
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleGetLocation = () => {
    setLoadingLocation(true);
    
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser. Please use a modern browser.');
      setLoadingLocation(false);
      return;
    }
    
    console.log('📍 Requesting location permission...');
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        console.log('✅ Location captured:', position.coords.latitude, position.coords.longitude);
        toast.success('Location captured successfully! ✓');
        setLoadingLocation(false);
      },
      (error) => {
        console.error('❌ Location error:', error);
        setLoadingLocation(false);
        
        // Provide specific error messages based on error code
        switch (error.code) {
          case error.PERMISSION_DENIED:
            toast.error('Location access denied. Please allow location in your browser settings.');
            break;
          case error.POSITION_UNAVAILABLE:
            toast.error('Location information unavailable. Please check your device settings.');
            break;
          case error.TIMEOUT:
            toast.error('Location request timed out. Please try again.');
            break;
          default:
            toast.error('Unable to get location. Please enable location services and try again.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (formData.mobile.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    // Check if mobile already exists
    if (customers.some(c => c.mobile === formData.mobile)) {
      toast.error('Mobile number already registered. Please sign in.');
      return;
    }

    // Check if email already exists
    if (customers.some(c => c.mail.toLowerCase() === formData.mail.toLowerCase())) {
      toast.error('Email already registered. Please sign in.');
      return;
    }

    // Location is now OPTIONAL - use default if not provided
    const finalLocation = location || { lat: 0, lng: 0 };
    
    if (!location) {
      console.log('⚠️ Location not provided, using default coordinates');
    }

    const customer: Customer = {
      id: `CUST-${Date.now()}`,
      name: formData.name,
      mobile: formData.mobile,
      mail: formData.mail,
      password: formData.password,
      doorNo: formData.doorNo,
      building: formData.building,
      areaStreet: formData.areaStreet,
      city: formData.city,
      pincode: formData.pincode,
      landmark: formData.landmark,
      latitude: finalLocation.lat.toString(),
      longitude: finalLocation.lng.toString(),
      createdAt: new Date().toISOString(),
    };

    onComplete(customer);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Create Your Account</CardTitle>
        <CardDescription>
          Join HME's Berrysland for fresh fruit delivery
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.mail}
              onChange={(e) => setFormData({ ...formData, mail: e.target.value })}
              placeholder="your.email@example.com"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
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
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <Input
                id="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
              />
            </div>
          </div>

          <div className="border-t pt-4 mt-6">
            <h4 className="text-sm mb-3">Delivery Address</h4>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doorNo">Door Number *</Label>
                <Input
                  id="doorNo"
                  required
                  value={formData.doorNo}
                  onChange={(e) => setFormData({ ...formData, doorNo: e.target.value })}
                  placeholder="e.g., 123"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="buildingName">Building Name *</Label>
                <Input
                  id="buildingName"
                  required
                  value={formData.building}
                  onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                  placeholder="e.g., Sunshine Apartments"
                />
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <Label htmlFor="areaStreet">Area / Street *</Label>
              <Input
                id="areaStreet"
                required
                value={formData.areaStreet}
                onChange={(e) => setFormData({ ...formData, areaStreet: e.target.value })}
                placeholder="e.g., MG Road"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., Bangalore"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pincode">Pincode *</Label>
                <Input
                  id="pincode"
                  required
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                  placeholder="e.g., 560001"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <Label htmlFor="landmark">Landmark</Label>
              <Input
                id="landmark"
                value={formData.landmark}
                onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                placeholder="e.g., Near City Mall"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location (Optional - for delivery tracking)</Label>
            <Button
              type="button"
              variant={location ? 'secondary' : 'outline'}
              onClick={handleGetLocation}
              disabled={loadingLocation}
              className="w-full"
            >
              <MapPin className="mr-2 h-4 w-4" />
              {location ? 'Location Captured ✓' : 'Allow Location Access (Optional)'}
            </Button>
            {location && (
              <p className="text-xs text-muted-foreground text-center">
                Location: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </p>
            )}
            {!location && (
              <p className="text-xs text-muted-foreground text-center">
                You can skip this if your browser doesn't allow location access
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" size="lg">
            Create Account
          </Button>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Button
              type="button"
              variant="link"
              onClick={onSwitchToSignIn}
              className="px-0"
            >
              Sign In
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}