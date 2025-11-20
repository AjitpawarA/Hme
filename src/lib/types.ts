export interface Product {
  id: string;
  name: string;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  imageUrl: string;
  category: string;
  quantity: number; // Available stock quantity
}

export interface CartItem {
  id: string;
  name: string;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  imageUrl: string;
  category: string;
  availableQuantity: number; // Stock available
  quantity: number; // Quantity in cart
}

export interface Customer {
  id: string;
  name: string;
  mobile: string;
  mail: string;
  password: string;
  doorNo: string;
  building: string;
  areaStreet: string;
  city: string;
  pincode: string;
  landmark: string;
  latitude: string;
  longitude: string;
  createdAt: string;
}

export interface Order {
  orderId: string;
  customerId: string;
  customerName: string;
  customerMobile: string;
  deliveryAddress: string;
  items: Product[];
  total: number;
  paymentId: string;
  paymentStatus: string;
  orderStatus: 'Pending' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  deliveryPartnerId?: string;
  deliveryPartnerName?: string;
  deliveryPartnerMobile?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  mobile: string;
  password: string; // Admin-generated password
  isAvailable: boolean;
}

export interface Admin {
  id: string;
  username: string;
  password: string;
  name: string;
  email?: string;
  mobile?: string;
  createdAt: string;
}