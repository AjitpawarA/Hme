import { useState } from 'react';
import { Product } from '../../lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Switch } from '../ui/switch';
import { Plus, Package, Trash2, RefreshCw } from 'lucide-react';
import { submitToSheet, deleteFromSheet } from '../../lib/googleSheets';
import { GOOGLE_APPS_SCRIPT_URL } from '../../lib/constants';
import { toast } from 'sonner@2.0.3';

interface ProductsManagerProps {
  products: Product[];
  onRefresh: () => void;
  onProductsChange: (products: Product[]) => void;
}

export function ProductsManager({ products, onRefresh, onProductsChange }: ProductsManagerProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    purchasePrice: '',
    sellingPrice: '',
    imageUrl: '',
    category: '',
    quantity: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Backend expects: Product ID, Name, Price, Unit, Category, Image, Stock, Active
    const product = {
      id: `PROD-${Date.now()}`,
      name: formData.name,
      price: parseFloat(formData.sellingPrice), // Backend uses 'price' not 'sellingPrice'
      unit: formData.category, // Use category as unit for now
      category: formData.category,
      image: formData.imageUrl, // Backend uses 'image' not 'imageUrl'
      stock: parseInt(formData.quantity), // Backend uses 'stock' not 'quantity'
    };

    console.log('📦 Submitting product to backend:', product);
    
    try {
      // Use the backend's addProduct action instead of generic 'add'
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'addProduct',
          ...product
        }),
      });
      
      console.log('✅ Product submission request sent');
      toast.success('Product added successfully! Refreshing in 2 seconds...');
      setOpen(false);
      setFormData({
        name: '',
        description: '',
        purchasePrice: '',
        sellingPrice: '',
        imageUrl: '',
        category: '',
        quantity: '',
      });
      
      // Refresh products after a short delay to allow backend to process
      setTimeout(() => {
        console.log('🔄 Refreshing products list...');
        onRefresh();
      }, 2000);
    } catch (error) {
      console.error('❌ Error adding product:', error);
      toast.error('Failed to add product. Please try again.');
    }
  };

  const handleDelete = async (productId: string, productName: string) => {
    if (!confirm(`Are you sure you want to delete "${productName}"? This will permanently delete the product from Google Sheets. This action cannot be undone.`)) {
      return;
    }

    console.log('🗑️ Deleting product:', productId, '-', productName);
    
    try {
      // Delete from Google Sheets
      const deleteSuccess = await deleteFromSheet('Products', productId);
      
      if (deleteSuccess) {
        // Remove from local state immediately for instant UI feedback
        const updatedProducts = products.filter(product => product.id !== productId);
        onProductsChange(updatedProducts);
        
        toast.success(`"${productName}" deleted successfully! Refreshing in 2 seconds...`);
        
        // Refresh from backend to confirm deletion
        setTimeout(() => {
          console.log('🔄 Refreshing products list after deletion...');
          onRefresh();
        }, 2000);
      } else {
        toast.error('Failed to delete product. Please try again.');
      }
    } catch (error) {
      console.error('❌ Error deleting product:', error);
      toast.error('Failed to delete product. Please try again.');
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Products Management</CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  console.log('🔄 Manual refresh triggered');
                  toast.info('Refreshing products...');
                  onRefresh();
                }}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>
                      Create a new product listing for your store
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Product Name *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="category">Category *</Label>
                        <Input
                          id="category"
                          required
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          placeholder="e.g., Berries, Citrus"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        required
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="purchasePrice">Purchase Price (₹) *</Label>
                        <Input
                          id="purchasePrice"
                          type="number"
                          step="0.01"
                          required
                          value={formData.purchasePrice}
                          onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sellingPrice">Selling Price (₹) *</Label>
                        <Input
                          id="sellingPrice"
                          type="number"
                          step="0.01"
                          required
                          value={formData.sellingPrice}
                          onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="imageUrl">Image URL *</Label>
                      <Input
                        id="imageUrl"
                        type="url"
                        required
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity *</Label>
                      <Input
                        id="quantity"
                        type="number"
                        required
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      Add Product
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">No products found</p>
              <p className="text-sm text-muted-foreground mb-4">
                Add your first product to get started
              </p>
              <Button onClick={() => setOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Product
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product) => (
                <Card key={product.id}>
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h4 className="text-sm mb-1">{product.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Cost: ₹{product.purchasePrice}</span>
                      <span className="text-primary">Price: ₹{product.sellingPrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Stock: {product.quantity} units</span>
                      {product.quantity > 0 ? (
                        <span className="text-xs text-green-600">In Stock</span>
                      ) : (
                        <span className="text-xs text-red-600">Out of Stock</span>
                      )}
                    </div>
                    <Button
                      className="mt-2"
                      variant="destructive"
                      onClick={() => handleDelete(product.id, product.name)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}