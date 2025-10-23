import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import StepIndicator from '@/components/StepIndicator';
import VirtualAvatar from '@/components/VirtualAvatar';
import OutfitSlider from '@/components/OutfitSlider';
import OutfitDetails from '@/components/OutfitDetails';
import SavedSnapshots from '@/components/SavedSnapshots';
import { ArrowLeft, Download, Share, Heart } from 'lucide-react';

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

interface Snapshot {
  id: string;
  outfitName: string;
  timestamp: Date;
  imageData: string;
}

interface GeneratedDesign {
  id: string;
  name: string;
  image: string;
  description: string;
  tags: string[];
}

const DesignRoom = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [generatedDesigns, setGeneratedDesigns] = useState<GeneratedDesign[]>([]);

  const promptData = location.state;

  useEffect(() => {
    // Simulate generated designs based on the prompt
    setGeneratedDesigns([
      {
        id: '1',
        name: 'AI Generated Design 1',
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
        description: 'A flowing evening gown inspired by your prompt',
        tags: ['Elegant', 'Evening', 'Silk']
      },
      {
        id: '2',
        name: 'AI Generated Design 2',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=600&fit=crop',
        description: 'Modern minimalist interpretation',
        tags: ['Minimalist', 'Chic', 'Contemporary']
      },
      {
        id: '3',
        name: 'AI Generated Design 3',
        image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=600&fit=crop',
        description: 'Classic with modern touches',
        tags: ['Classic', 'Timeless', 'Sophisticated']
      }
    ]);
  }, []);

  const handleOutfitSelect = (outfit: Outfit) => {
    setSelectedOutfit(outfit);
    setSelectedColor(outfit.colors[0]);
  };

  const handleSaveSnapshot = () => {
    if (selectedOutfit) {
      const newSnapshot: Snapshot = {
        id: Date.now().toString(),
        outfitName: selectedOutfit.name,
        timestamp: new Date(),
        imageData: ''
      };
      setSnapshots([...snapshots, newSnapshot]);
    }
  };

  const handleDeleteSnapshot = (id: string) => {
    setSnapshots(snapshots.filter(snapshot => snapshot.id !== id));
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Design Studio & Virtual Trial Room</h1>
            <p className="text-lg text-muted-foreground">
              Step 2: Explore AI Designs & Try Them On
            </p>
            {promptData && (
              <p className="text-sm text-muted-foreground mt-1 max-w-3xl mx-auto">
                Based on: "{promptData.prompt}"
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <StepIndicator currentStep={2} />
      </div>

      {/* Generated Designs Section */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Your AI Generated Designs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generatedDesigns.map((design) => (
              <Card key={design.id} className="design-card">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-2">{design.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{design.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {design.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      Try On Avatar
                    </Button>
                    <Button size="sm" variant="outline">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Virtual Trial Room */}
        <div className="border-t border-border pt-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">3D Virtual Trial Room</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Avatar Display */}
            <div className="space-y-6">
              <div className="fashion-card p-6">
                <VirtualAvatar 
                  outfit={selectedOutfit}
                  selectedColor={selectedColor}
                  selectedSize={selectedSize}
                  onSaveSnapshot={handleSaveSnapshot}
                />
              </div>
            </div>

            {/* Right Panel - Outfit Selection */}
            <div className="space-y-6">
              {/* Outfit Slider */}
              <div className="fashion-card p-6">
                <OutfitSlider 
                  onOutfitSelect={handleOutfitSelect}
                  selectedOutfit={selectedOutfit}
                />
              </div>

              {/* Outfit Details */}
              <OutfitDetails 
                outfit={selectedOutfit}
                onColorSelect={setSelectedColor}
                onSizeSelect={setSelectedSize}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
              />
            </div>
          </div>

          {/* Bottom Section - Saved Snapshots */}
          <div className="mt-8">
            <SavedSnapshots 
              snapshots={snapshots}
              onDeleteSnapshot={handleDeleteSnapshot}
            />
          </div>

          {/* Navigation */}
          <div className="mt-8 flex justify-between">
            <Button 
              onClick={handleBack}
              variant="outline"
              className="fashion-button-outline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Design Prompt
            </Button>
            
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Designs
              </Button>
              <Button className="fashion-button-primary">
                Save & Continue
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignRoom;