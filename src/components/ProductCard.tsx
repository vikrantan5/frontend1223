import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: string;
  name: string;
  designer: string;
  price: number;
  image: string;
  category: string;
  isLiked?: boolean;
}

const ProductCard = ({ name, designer, price, image, category, isLiked = false }: ProductCardProps) => {
  return (
    <div className="product-card group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="product-image"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-2">
            <Button size="icon" className="bg-white/90 text-primary hover:bg-white">
              <Eye className="w-4 h-4" />
            </Button>
            <Button size="icon" className="bg-white/90 text-primary hover:bg-white">
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 text-primary px-2 py-1 rounded-full text-xs font-medium">
            {category}
          </span>
        </div>

        {/* Like Button */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-primary'}`} />
        </Button>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <h3 className="font-playfair font-semibold text-lg text-primary mb-1 group-hover:text-earth-brown transition-colors">
            {name}
          </h3>
          <p className="text-muted-foreground text-sm">by {designer}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">${price}</span>
          <Button className="btn-luxury text-sm px-4 py-2">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;