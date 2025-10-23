import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Sparkles, Upload, Palette, ShirtIcon } from 'lucide-react';

const DesignPrompt = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [occasion, setOccasion] = useState('');
  const [fabric, setFabric] = useState('');
  const [style, setStyle] = useState('');
  const [colorPalette, setColorPalette] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      navigate('/design-room', { 
        state: { 
          prompt, 
          occasion, 
          fabric, 
          style, 
          colorPalette 
        } 
      });
    }, 3000);
  };

  const moodboardImages = [
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1544441893-675973e31985?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&h=300&fit=crop'
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShirtIcon className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Fashion AI Studio</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Home</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Collections</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Virtual Trial</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">My Designs</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            What are you looking for today?
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Describe your dream outfit and watch our AI bring it to life
          </p>

          {/* Main Prompt Input */}
          <div className="max-w-3xl mx-auto mb-8">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your desired garment, e.g. 'A flowy silk evening gown with intricate lace at the shoulders, blush color, floor-length, modern minimal silhouette'"
              className="prompt-textarea"
            />
          </div>

          {/* Quick Options */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
            <div>
              <Label htmlFor="occasion" className="text-sm font-medium text-muted-foreground mb-2 block">
                Occasion
              </Label>
              <Select value={occasion} onValueChange={setOccasion}>
                <SelectTrigger>
                  <SelectValue placeholder="Select occasion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="formal">Formal</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="evening">Evening</SelectItem>
                  <SelectItem value="wedding">Wedding</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fabric" className="text-sm font-medium text-muted-foreground mb-2 block">
                Fabric Type
              </Label>
              <Select value={fabric} onValueChange={setFabric}>
                <SelectTrigger>
                  <SelectValue placeholder="Select fabric" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="silk">Silk</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="wool">Wool</SelectItem>
                  <SelectItem value="linen">Linen</SelectItem>
                  <SelectItem value="satin">Satin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="style" className="text-sm font-medium text-muted-foreground mb-2 block">
                Style
              </Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger>
                  <SelectValue placeholder="Select style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minimalist">Minimalist</SelectItem>
                  <SelectItem value="bohemian">Bohemian</SelectItem>
                  <SelectItem value="classic">Classic</SelectItem>
                  <SelectItem value="modern">Modern</SelectItem>
                  <SelectItem value="vintage">Vintage</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="color" className="text-sm font-medium text-muted-foreground mb-2 block">
                Color Palette
              </Label>
              <Select value={colorPalette} onValueChange={setColorPalette}>
                <SelectTrigger>
                  <SelectValue placeholder="Select colors" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="neutral">Neutral Tones</SelectItem>
                  <SelectItem value="bold">Bold & Bright</SelectItem>
                  <SelectItem value="pastel">Soft Pastels</SelectItem>
                  <SelectItem value="earth">Earth Tones</SelectItem>
                  <SelectItem value="monochrome">Monochrome</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="fashion-button-primary text-lg px-12 py-4"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Generating Design...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Design
              </>
            )}
          </Button>
        </div>
      </section>

      {/* Moodboard Section */}
      <section className="py-16 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Or Get Inspired
            </h3>
            <p className="text-muted-foreground">
              Browse our curated moodboards to spark your creativity
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {moodboardImages.map((image, index) => (
              <Card key={index} className="moodboard-tile">
                <img
                  src={image}
                  alt={`Moodboard ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" className="fashion-button-outline">
              <Upload className="w-4 h-4 mr-2" />
              Upload Reference Images
            </Button>
          </div>
        </div>
      </section>

      {/* Generation Loader */}
      {isGenerating && (
        <div className="generation-loader">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Creating Your Design
            </h3>
            <p className="text-muted-foreground">
              Our AI is crafting the perfect outfit just for you...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DesignPrompt;