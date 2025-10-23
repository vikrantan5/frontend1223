import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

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

interface OutfitSliderProps {
  onOutfitSelect: (outfit: Outfit) => void;
  selectedOutfit?: Outfit;
}

const OutfitSlider = ({ onOutfitSelect, selectedOutfit }: OutfitSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mock outfit data
  const outfits: Outfit[] = [
    {
      id: '1',
      name: 'Elegant Pleated Midi Dress',
      image: '/api/placeholder/300/400',
      price: 89.99,
      colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      material: 'Silk Blend',
      description: 'A flowy midi dress with delicate pleated details, perfect for a sophisticated look. Designed for comfort and style.'
    },
    {
      id: '2',
      name: 'Classic Blazer Set',
      image: '/api/placeholder/300/400',
      price: 149.99,
      colors: ['#2C3E50', '#34495E', '#7F8C8D', '#BDC3C7'],
      sizes: ['S', 'M', 'L', 'XL'],
      material: 'Wool Blend',
      description: 'Professional blazer and trouser set that combines elegance with modern tailoring.'
    },
    {
      id: '3',
      name: 'Bohemian Maxi Dress',
      image: '/api/placeholder/300/400',
      price: 79.99,
      colors: ['#E67E22', '#F39C12', '#D35400', '#E74C3C'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      material: 'Cotton',
      description: 'Free-spirited maxi dress with flowing fabric and intricate patterns.'
    },
    {
      id: '4',
      name: 'Casual Summer Top',
      image: '/api/placeholder/300/400',
      price: 39.99,
      colors: ['#3498DB', '#E74C3C', '#2ECC71', '#F1C40F'],
      sizes: ['S', 'M', 'L', 'XL'],
      material: 'Cotton',
      description: 'Light and breezy summer top perfect for casual outings.'
    },
    {
      id: '5',
      name: 'Evening Gown',
      image: '/api/placeholder/300/400',
      price: 199.99,
      colors: ['#8E44AD', '#2C3E50', '#C0392B', '#16A085'],
      sizes: ['S', 'M', 'L', 'XL'],
      material: 'Satin',
      description: 'Luxurious evening gown for special occasions.'
    }
  ];

  const nextOutfit = () => {
    const newIndex = currentIndex < outfits.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    onOutfitSelect(outfits[newIndex]);
  };

  const prevOutfit = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : outfits.length - 1;
    setCurrentIndex(newIndex);
    onOutfitSelect(outfits[newIndex]);
  };

  const selectOutfit = (outfit: Outfit, index: number) => {
    setCurrentIndex(index);
    onOutfitSelect(outfit);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-card-foreground">Choose Your Outfit</h3>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={prevOutfit}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={nextOutfit}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main outfit display */}
      <div className="relative">
        <div className="overflow-hidden rounded-lg">
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {outfits.map((outfit, index) => (
              <div key={outfit.id} className="w-full flex-shrink-0">
                <div 
                  className="aspect-[3/4] bg-muted rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
                  style={{ 
                    background: `linear-gradient(135deg, ${outfit.colors[0]}20, ${outfit.colors[1] || outfit.colors[0]}20)`,
                  }}
                  onClick={() => selectOutfit(outfit, index)}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-20 bg-card rounded-lg mx-auto mb-2 shadow-sm" />
                      <p className="text-sm font-medium text-card-foreground">{outfit.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Thumbnail slider */}
      <div className="outfit-slider scrollbar-hide py-2">
        {outfits.map((outfit, index) => (
          <div 
            key={outfit.id}
            className={`outfit-card cursor-pointer ${
              index === currentIndex 
                ? 'ring-2 ring-primary ring-offset-2' 
                : 'opacity-60 hover:opacity-80'
            }`}
            onClick={() => selectOutfit(outfit, index)}
            style={{ 
              background: `linear-gradient(135deg, ${outfit.colors[0]}, ${outfit.colors[1] || outfit.colors[0]})`,
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-10 bg-white/20 rounded-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OutfitSlider;