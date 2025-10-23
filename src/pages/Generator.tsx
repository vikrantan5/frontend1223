import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, Sparkles, Download, Share2, RotateCcw, Eye, EyeOff, ShoppingBag, Palette } from "lucide-react";

const Generator = () => {
  const [designPrompt, setDesignPrompt] = useState("");
  const [occasion, setOccasion] = useState("");
  const [festival, setFestival] = useState("");
  const [tourType, setTourType] = useState("");
  const [season, setSeason] = useState("");
  const [fabricType, setFabricType] = useState("");
  const [style, setStyle] = useState("");
  const [colorPalette, setColorPalette] = useState([50]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesign, setGeneratedDesign] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"front" | "back">("front");
  const [showSimilarProducts, setShowSimilarProducts] = useState(false);
  const [requestDesigner, setRequestDesigner] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('query');
    if (query) {
      setDesignPrompt(query);
    }
  }, [location]);

  const handleGenerate = async () => {
    if (!designPrompt.trim()) return;
    setIsGenerating(true);
    setShowSimilarProducts(false);
    setTimeout(() => {
      setGeneratedDesign("https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop");
      setIsGenerating(false);
      setShowSimilarProducts(true);
    }, 3000);
  };

  const colorOptions = [
    { name: "Cool Tones", value: 0, colors: ["#E8F4FD", "#B8E6FF", "#7DD3FC"] },
    { name: "Warm Tones", value: 25, colors: ["#FEF3E2", "#FED7AA", "#FB923C"] },
    { name: "Neutral", value: 50, colors: ["#F5F5F4", "#D6D3D1", "#A8A29E"] },
    { name: "Earth Tones", value: 75, colors: ["#F3E8FF", "#DDD6FE", "#C4B5FD"] },
    { name: "Vibrant", value: 100, colors: ["#ECFDF5", "#BBF7D0", "#86EFAC"] }
  ];

  const similarProducts = [
    { id: 1, name: "Similar Dress A", price: "$189", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop" },
    { id: 2, name: "Similar Dress B", price: "$229", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&h=400&fit=crop" },
    { id: 3, name: "Similar Dress C", price: "$199", image: "https://images.unsplash.com/photo-1652060232745-68be102f1cd7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
  ];

  const matchingSuggestions = [
    {
      id: 1,
      name: "Silk Fabric Sample",
      image: "https://images.unsplash.com/photo-1558882268-a2bb2b4ea622?w=200&h=200&fit=crop",
      type: "Fabric"
    },
    {
      id: 2,
      name: "Pearl Necklace",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop",
      type: "Accessory"
    },
    {
      id: 3,
      name: "Evening Clutch",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop",
      type: "Accessory"
    },
    {
      id: 4,
      name: "Similar Style",
      image: "https://images.unsplash.com/photo-1566479179817-c26b0ec2be01?w=200&h=200&fit=crop",
      type: "Outfit"
    }
  ];

  return (
    <div className="min-h-screen bg-luxury-gradient relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop')"
        }}
      />
      {/* Header */}
      <header className="container mx-auto px-6 py-6 relative z-10">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/search')}
            className="hover:bg-accent/50"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Search
          </Button>
          <div className="flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-xl font-serif font-bold">Custom Outfit Generator</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Panel - Input Form */}
          <div className="space-y-8">
            <div className="fashion-card">
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-serif font-semibold">Design Input</h2>
              </div>

              {/* Main Design Prompt */}
              <div className="space-y-4 mb-6">
                <label className="text-sm font-medium text-foreground">Design Description</label>
                <Textarea
                  placeholder="Describe your desired fashion design (e.g., 'A flowing, floor-length evening gown with intricate lace details, suitable for a gala event')."
                  value={designPrompt}
                  onChange={(e) => setDesignPrompt(e.target.value)}
                  className="input-luxury min-h-[120px] resize-none"
                />
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Occasion</label>
                  <Select value={occasion} onValueChange={setOccasion}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select an occasion" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                      <SelectItem value="party">Party</SelectItem>
                      <SelectItem value="vacation">Vacation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Festival</label>
                  <Select value={festival} onValueChange={setFestival}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select a festival" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="coachella">Coachella</SelectItem>
                      <SelectItem value="met-gala">Met Gala</SelectItem>
                      <SelectItem value="cannes">Cannes</SelectItem>
                      <SelectItem value="fashion-week">Fashion Week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Tour Type</label>
                  <Select value={tourType} onValueChange={setTourType}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select a tour type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="city">City Tour</SelectItem>
                      <SelectItem value="beach">Beach</SelectItem>
                      <SelectItem value="mountain">Mountain</SelectItem>
                      <SelectItem value="cultural">Cultural</SelectItem>
                      <SelectItem value="adventure">Adventure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Season</label>
                  <Select value={season} onValueChange={setSeason}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select a season" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spring">Spring</SelectItem>
                      <SelectItem value="summer">Summer</SelectItem>
                      <SelectItem value="autumn">Autumn</SelectItem>
                      <SelectItem value="winter">Winter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Fabric Type</label>
                  <Select value={fabricType} onValueChange={setFabricType}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select a fabric" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="silk">Silk</SelectItem>
                      <SelectItem value="cotton">Cotton</SelectItem>
                      <SelectItem value="linen">Linen</SelectItem>
                      <SelectItem value="wool">Wool</SelectItem>
                      <SelectItem value="chiffon">Chiffon</SelectItem>
                      <SelectItem value="velvet">Velvet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Style</label>
                  <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger className="input-luxury">
                      <SelectValue placeholder="Select a style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                      <SelectItem value="vintage">Vintage</SelectItem>
                      <SelectItem value="bohemian">Bohemian</SelectItem>
                      <SelectItem value="classic">Classic</SelectItem>
                      <SelectItem value="modern">Modern</SelectItem>
                      <SelectItem value="gothic">Gothic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Color Palette */}
              <div className="space-y-4 mb-8">
                <label className="text-sm font-medium text-foreground">Color Palette</label>
                <div className="space-y-4">
                  <Slider
                    value={colorPalette}
                    onValueChange={setColorPalette}
                    max={100}
                    step={25}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Cool Tones</span>
                    <span>Warm Tones</span>
                  </div>
                  <div className="flex space-x-2">
                    {colorOptions.find(option => option.value === colorPalette[0])?.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-border"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !designPrompt.trim()}
                className="btn-luxury w-full text-lg py-4"
              >
                {isGenerating ? (
                  <>
                    <RotateCcw className="h-5 w-5 mr-2 animate-spin" />
                    Generating Design...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Generate Design
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right Panel - Design Preview */}
          <div className="space-y-8">
            <div className="fashion-card">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Eye className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-serif font-semibold">AI-Generated Design Preview</h2>
                </div>
                {generatedDesign && (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewMode(viewMode === "front" ? "back" : "front")}
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {viewMode === "front" ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
                      {viewMode === "front" ? "Back View" : "Front View"}
                    </Button>
                  </div>
                )}
              </div>

              {/* Design Preview Area */}
              <div className="relative">
                {!generatedDesign ? (
                  <div className="aspect-[3/4] border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted/30">
                    <div className="text-center">
                      <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg text-muted-foreground">
                        Your generated design will appear here
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Fill in the design parameters and click generate
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={generatedDesign}
                      alt="Generated fashion design"
                      className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg"
                    />
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-sm font-medium capitalize">{viewMode} View</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              {generatedDesign && (
                <div className="flex space-x-4 mt-6">
                  <Button className="btn-luxury flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button className="btn-outline-luxury flex-1">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button
                    onClick={() => navigate('/design', { state: { design: generatedDesign } })}
                    className="btn-luxury flex-1"
                  >
                    View Details
                  </Button>
                </div>
              )}

              {/* Similar Products Section */}
              {generatedDesign && showSimilarProducts && (
                <div className="mt-8">
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-4">
                    Similar Items from Our Closet
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {similarProducts.map((product) => (
                      <div key={product.id} className="fashion-card">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg mb-3"
                        />
                        <h4 className="font-medium text-foreground mb-1">{product.name}</h4>
                        <p className="text-lg font-bold text-primary mb-3">{product.price}</p>
                        <div className="flex gap-2">
                          <Button size="sm" className="btn-luxury flex-1">
                            <ShoppingBag className="h-4 w-4 mr-1" />
                            Add to Cart
                          </Button>
                          <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <p className="text-muted-foreground mb-4">Can't find what you're looking for?</p>
                    <Button
                      onClick={() => setRequestDesigner(true)}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Palette className="h-4 w-4 mr-2" />
                      Request a Designer
                    </Button>
                  </div>
                </div>
              )}

              {/* Designer Request Modal */}
              {requestDesigner && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                  <div className="fashion-card max-w-lg w-full">
                    <h3 className="text-2xl font-serif font-semibold text-foreground mb-4">
                      Request a Designer
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Design Requirements
                        </label>
                        <Textarea
                          placeholder="Describe your vision in detail..."
                          className="input-luxury w-full h-32 resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Budget Range
                        </label>
                        <Select>
                          <SelectTrigger className="input-luxury w-full">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="100-300">$100 - $300</SelectItem>
                            <SelectItem value="300-500">$300 - $500</SelectItem>
                            <SelectItem value="500-1000">$500 - $1000</SelectItem>
                            <SelectItem value="1000+">$1000+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-3">
                        <Button className="btn-luxury flex-1">
                          Submit Request
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setRequestDesigner(false)}
                          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Matching Suggestions */}
          {generatedDesign && (
            <div className="fashion-card">
              <h3 className="text-xl font-serif font-semibold mb-6">Matching Suggestions</h3>
              <div className="grid grid-cols-2 gap-4">
                {matchingSuggestions.map((item) => (
                  <div key={item.id} className="product-card group cursor-pointer">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="p-3">
                      <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Generator;
