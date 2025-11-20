import { Product } from '../../lib/types';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter } from '../ui/card';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  cartQuantity?: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity?: (productId: string, quantity: number) => void;
}

export function ProductCard({ product, cartQuantity = 0, onAddToCart, onUpdateQuantity }: ProductCardProps) {
  const discount = Math.round(((product.purchasePrice - product.sellingPrice) / product.purchasePrice) * 100);

  const handleIncrease = () => {
    if (onUpdateQuantity) {
      onUpdateQuantity(product.id, cartQuantity + 1);
    }
  };

  const handleDecrease = () => {
    if (onUpdateQuantity) {
      onUpdateQuantity(product.id, cartQuantity - 1);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square overflow-hidden bg-muted relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
        {cartQuantity > 0 && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-lg">
            {cartQuantity}
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl text-primary">₹{product.sellingPrice}</span>
          {discount > 0 && (
            <>
              <span className="text-sm line-through text-muted-foreground">
                ₹{product.purchasePrice}
              </span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                {discount}% OFF
              </span>
            </>
          )}
        </div>
        <div className="text-sm text-muted-foreground">
          {product.quantity > 0 ? (
            <span className="text-green-600">✓ {product.quantity} in stock</span>
          ) : (
            <span className="text-red-600">✗ Out of stock</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        {cartQuantity > 0 ? (
          <div className="w-full flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDecrease}
              className="h-10 w-10 shrink-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="flex-1 text-center">
              <span className="text-lg font-medium">{cartQuantity}</span>
              <span className="text-xs text-muted-foreground block">in cart</span>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleIncrease}
              disabled={cartQuantity >= product.quantity}
              className="h-10 w-10 shrink-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => onAddToCart(product)}
            className="w-full"
            disabled={product.quantity === 0}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {product.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}