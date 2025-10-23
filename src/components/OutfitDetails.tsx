import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, Heart } from 'lucide-react';

interface Outfit {
  id: string;
  name: string;
  image: string;
  price: number;
  colors: string[];
  sizes: string[];
  material: string;
  description: string;
}

interface OutfitDetailsProps {
  outfit: Outfit | null;
  onColorSelect: (color: string) => void;
  onSizeSelect: (size: string) => void;
  selectedColor: string;
  selectedSize: string;
}

const OutfitDetails = ({ 
  outfit, 
  onColorSelect, 
  onSizeSelect, 
  selectedColor, 
  selectedSize 
}: OutfitDetailsProps) => {
  const [isFavorited, setIsFavorited] = useState(false);

  if (!outfit) {
    return (
      <div className="fashion-card p-6">
        <div className="text-center text-muted-foreground">
          <p>Select an outfit to see details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fashion-card p-6 space-y-6">
      {/* Outfit Info */}
      <div>
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-card-foreground">{outfit.name}</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsFavorited(!isFavorited)}
            className={isFavorited ? 'text-red-500' : 'text-muted-foreground'}
          >
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{outfit.description}</p>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary">{outfit.material}</Badge>
          <span className="text-2xl font-bold text-primary">${outfit.price}</span>
        </div>
      </div>

      {/* Color Selection */}
      <div>
        <h4 className="text-sm font-medium text-card-foreground mb-3">Colors</h4>
        <div className="flex gap-3">
          {outfit.colors.map((color) => (
            <button
              key={color}
              onClick={() => onColorSelect(color)}
              className={`color-swatch ${
                selectedColor === color 
                  ? 'ring-2 ring-primary ring-offset-2' 
                  : ''
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <h4 className="text-sm font-medium text-card-foreground mb-3">Size</h4>
        <div className="flex gap-2">
          {outfit.sizes.map((size) => (
            <Button
              key={size}
              variant={selectedSize === size ? "default" : "outline"}
              size="sm"
              onClick={() => onSizeSelect(size)}
              className={selectedSize === size ? 'bg-primary text-primary-foreground' : ''}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Add to Cart */}
      <Button className="fashion-button-primary w-full text-lg py-3">
        <ShoppingCart className="w-5 h-5 mr-2" />
        Proceed to Checkout
      </Button>
    </div>
  );
};

export default OutfitDetails;