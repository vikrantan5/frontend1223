import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Upload, Sparkles, MessageCircle, Calendar, Star, Heart, ShoppingBag, Eye, CreditCard, Filter, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const FashionMatcher = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [savedItems, setSavedItems] = useState<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();

  // Mock data for garments with numeric prices for filtering
  const garmentMatches = [
    {
      id: 1,
      title: "Elegant Wool Coat",
      price: "$299",
      numericPrice: 299,
      rating: 4.8,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop",
      category: "Outerwear"
    },
    {
      id: 2,
      title: "Silk Blouse",
      price: "$129",
      numericPrice: 129,
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop",
      category: "Tops"
    },
    {
      id: 3,
      title: "Designer Handbag",
      price: "$459",
      numericPrice: 459,
      rating: 4.9,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
      category: "Accessories"
    },
    {
      id: 4,
      title: "Tailored Blazer",
      price: "$199",
      numericPrice: 199,
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
      category: "Outerwear"
    },
    {
      id: 5,
      title: "Cashmere Sweater",
      price: "$189",
      numericPrice: 189,
      rating: 4.8,
      reviews: 92,
      image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=500&fit=crop",
      category: "Knitwear"
    },
    {
      id: 6,
      title: "Leather Ankle Boots",
      price: "$249",
      numericPrice: 249,
      rating: 4.6,
      reviews: 178,
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop",
      category: "Shoes"
    },
    {
      id: 7,
      title: "Midi Dress",
      price: "$159",
      numericPrice: 159,
      rating: 4.7,
      reviews: 134,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
      category: "Dresses"
    },
    {
      id: 8,
      title: "Statement Necklace",
      price: "$89",
      numericPrice: 89,
      rating: 4.5,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop",
      category: "Jewelry"
    },
    {
      id: 9,
      title: "Trench Coat",
      price: "$349",
      numericPrice: 349,
      rating: 4.9,
      reviews: 245,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=500&fit=crop",
      category: "Outerwear"
    },
    {
      id: 10,
      title: "Designer Scarf",
      price: "$79",
      numericPrice: 79,
      rating: 4.4,
      reviews: 54,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop",
      category: "Accessories"
    },
    {
      id: 11,
      title: "High-Waist Jeans",
      price: "$139",
      numericPrice: 139,
      rating: 4.6,
      reviews: 198,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
      category: "Bottoms"
    },
    {
      id: 12,
      title: "Evening Gown",
      price: "$599",
      numericPrice: 599,
      rating: 4.8,
      reviews: 87,
      image: "https://images.unsplash.com/photo-1566479179817-c0e2cf1ad16e?w=400&h=500&fit=crop",
      category: "Formal"
    }
  ];

  const designers = [
    {
      id: 1,
      name: "Jane Doe",
      rating: 5.0,
      reviews: 120,
      specialty: "Evening Wear",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9d926b5?w=100&h=100&fit=crop&crop=face",
      price: "$75/hour"
    },
    {
      id: 2,
      name: "Michael Olsen",
      rating: 4.9,
      reviews: 95,
      specialty: "Business Casual",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      price: "$65/hour"
    },
    {
      id: 3,
      name: "Alia Rivera",
      rating: 4.8,
      reviews: 80,
      specialty: "Street Fashion",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      price: "$70/hour"
    }
  ];

  // Filter functions
  const filteredGarments = garmentMatches.filter((item) => {
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
    const priceMatch = item.numericPrice >= priceRange[0] && item.numericPrice <= priceRange[1];
    const ratingMatch = item.rating >= minRating;
    return categoryMatch && priceMatch && ratingMatch;
  });

  const categories = ["all", ...Array.from(new Set(garmentMatches.map(item => item.category)))];

  const toggleWishlist = (itemId: number) => {
    setSavedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
    
    toast({
      title: savedItems.includes(itemId) ? "Removed from wishlist" : "Added to wishlist",
      description: savedItems.includes(itemId) ? "Item removed from your saved items" : "Item saved to your wishlist"
    });
  };

  const handleTryOn = (itemTitle: string) => {
    toast({
      title: "Try On Feature",
      description: `Opening virtual try-on for ${itemTitle}`
    });
  };

  const handleBuyNow = (itemTitle: string) => {
    toast({
      title: "Buy Now",
      description: `Adding ${itemTitle} to cart`
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateMatches = async () => {
    if (!uploadedImage) {
      toast({
        title: "No image uploaded",
        description: "Please upload an image first to generate matches.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    setShowResults(true);
    
    toast({
      title: "Matches Generated!",
      description: "AI has found perfect matches for your style."
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: 'linear-gradient(135deg, #b7a97a 0%, #2e4d32 100%)', // deeper beige and dark green
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      {/* Blurred Fashion Background Image - more visible */}
      <img
        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80&auto=format&fit=crop"
        alt="Fashion BG"
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 blur-sm pointer-events-none select-none"
        style={{ top: 0, left: 0 }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#b7a97a]/80 via-[#b7a97a]/60 to-[#2e4d32]/60 z-0" />
      <div className="relative z-10">
      {/* Profile Header */}
      {/* Top Bar: Platform name left, profile right, no navbar */}
      <div className="border-0 sticky top-0 z-50 bg-transparent backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Platform Name Left - more left, dark color */}
          <div className="flex items-center flex-shrink-0" style={{ minWidth: '220px' }}>
            <h1 className="text-4xl font-display font-extrabold text-[#14351c] drop-shadow-lg tracking-wide" style={{letterSpacing: '0.05em'}}>
              FASHION FORGE
            </h1>
          </div>
          {/* Profile section right */}
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12 ring-2 ring-[#14351c]/40 bg-[#b7a97a]">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback className="bg-[#14351c] text-beige-100 font-semibold">JD</AvatarFallback>
            </Avatar>
            <div className="text-right">
              <h2 className="font-display font-semibold text-[#14351c]">John Doe</h2>
              <p className="text-sm text-[#14351c] font-body">Fashion Enthusiast</p>
            </div>
            <Button
              variant="outline"
              className="border-[#14351c]/40 hover:bg-[#14351c]/10 text-[#14351c] font-body shadow-none"
              onClick={() => navigate("/login")}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

  <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Upload Section */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-display font-bold mb-3 bg-gradient-to-r from-[#b7c9a7] via-[#e9e5d6] to-[#c7e5c1] bg-clip-text text-transparent drop-shadow-lg">
            AI Fashion Matcher
          </h1>
          <p className="text-xl text-green-700 max-w-2xl mx-auto font-body leading-relaxed">
            Upload your outfit and discover perfectly matched garments and accessories powered by AI
          </p>
        </div>

        {/* Upload Area */}
  <Card className="max-w-2xl mx-auto mb-8 glass-card shadow-lg border-0 bg-gradient-to-br from-[#f8f4e3]/90 via-[#e9e5d6]/80 to-[#c7e5c1]/80">
          <CardContent className="p-8">
            <div
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                uploadedImage 
                  ? 'border-green-400/40 bg-green-50/40' 
                  : 'border-beige-300/30 hover:border-green-400/60 hover:bg-green-50/30'
              }`}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {uploadedImage ? (
                <div className="space-y-4">
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded outfit" 
                    className="max-h-64 mx-auto rounded-xl shadow-lg"
                  />
                  <p className="text-sm text-muted-foreground font-body">Image uploaded successfully!</p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="outline"
                    size="sm"
                    className="font-body border-green-400/40 text-green-700 hover:bg-green-100/60"
                  >
                    Change Image
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-16 h-16 text-fashion-charcoal mx-auto" />
                  <div>
                    <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                      Upload Your Outfit
                    </h3>
                    <p className="text-muted-foreground mb-4 font-body">
                      Drag and drop an image here, or click to browse
                    </p>
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-green-600 hover:bg-green-700 text-white font-body shadow-md"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Image
                    </Button>
                  </div>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </CardContent>
        </Card>

        {/* Generate Button */}
        <div className="text-center mb-12">
          <Button
            onClick={handleGenerateMatches}
            disabled={!uploadedImage || isGenerating}
            size="lg"
            className="bg-gradient-to-r from-[#b7c9a7] via-[#e9e5d6] to-[#c7e5c1] text-green-900 text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 font-body border-0"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {isGenerating ? "Generating Matches..." : "Generate AI Matches"}
          </Button>
        </div>

        {/* Results Section */}
        {showResults && (
          <div className="animate-slide-up space-y-12">
            {/* Matched Garments */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-[#b7c9a7] via-[#e9e5d6] to-[#c7e5c1] bg-clip-text text-transparent drop-shadow-lg">
                    Perfect Matches
                  </h2>
                  <p className="text-[#14351c] font-body">
                    AI-curated garments that complement your style
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary" className="bg-[#e0e8dd] text-[#14351c] font-body border-0 shadow-md">
                    {filteredGarments.length} items found
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="font-body border-[#14351c]/40 text-[#14351c] hover:bg-[#e0e8dd] shadow-none"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </div>
              </div>

              {/* Filter Panel */}
              {showFilters && (
                <Card className="glass-card mb-6 animate-slide-up border-0 bg-gradient-to-br from-[#e0e8dd]/90 via-[#b7a97a]/80 to-[#14351c]/80 shadow-md">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div>
                        <label className="text-sm font-display font-medium text-[#14351c] mb-3 block">Category</label>
                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="All Categories" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category === "all" ? "All Categories" : category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-display font-medium text-[#14351c] mb-3 block">Price Range</label>
                        <div className="px-3">
                          <Slider
                            value={priceRange}
                            onValueChange={setPriceRange}
                            max={1000}
                            min={0}
                            step={10}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground mt-2 font-body">
                            <span>${priceRange[0]}</span>
                            <span>${priceRange[1]}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-sm font-display font-medium text-[#14351c] mb-3 block">Minimum Rating</label>
                        <Select value={minRating.toString()} onValueChange={(value) => setMinRating(Number(value))}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Any Rating" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">Any Rating</SelectItem>
                            <SelectItem value="3">3+ Stars</SelectItem>
                            <SelectItem value="4">4+ Stars</SelectItem>
                            <SelectItem value="4.5">4.5+ Stars</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="flex items-end">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedCategory("all");
                            setPriceRange([0, 1000]);
                            setMinRating(0);
                          }}
                          className="w-full font-body border-[#14351c]/40 text-[#14351c] hover:bg-[#e0e8dd] shadow-none"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Clear Filters
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-8">
                {/* Garments Grid */}
                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredGarments.map((item, index) => (
                      <Card 
                        key={item.id} 
                        className="group glass-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-scale-in border-0 bg-gradient-to-br from-[#e0e8dd]/90 via-[#b7a97a]/80 to-[#14351c]/80"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardContent className="p-0">
                          <div className="relative overflow-hidden rounded-t-lg">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <Button
                              size="icon"
                              variant="secondary"
                              onClick={() => toggleWishlist(item.id)}
                              className={`absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                                savedItems.includes(item.id) 
                                  ? 'bg-fashion-rose text-red-600' 
                                  : 'bg-white/90 hover:bg-white text-gray-600'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${savedItems.includes(item.id) ? 'fill-current' : ''}`} />
                            </Button>
                            <Badge className="absolute top-3 left-3 bg-[#14351c] text-white font-body border-0 shadow-md">
                              {item.category}
                            </Badge>
                          </div>
                          <div className="p-4">
                            <h3 className="font-display font-semibold text-foreground mb-2 line-clamp-2">
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-1 mb-3">
                              {renderStars(Math.floor(item.rating))}
                              <span className="text-sm text-muted-foreground ml-1 font-body">
                                ({item.reviews})
                              </span>
                            </div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xl font-display font-bold text-fashion-charcoal">
                                {item.price}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleTryOn(item.title)}
                                className="flex-1 font-body text-xs border-[#14351c]/40 text-[#14351c] hover:bg-[#e0e8dd] shadow-none"
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                Try On
                              </Button>
                              <Button 
                                size="sm" 
                                onClick={() => handleBuyNow(item.title)}
                                className="flex-1 bg-gradient-to-r from-[#b7a97a] via-[#e0e8dd] to-[#14351c] text-[#14351c] font-body text-xs shadow-md border-0"
                              >
                                <CreditCard className="w-3 h-3 mr-1" />
                                Buy
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* AI Suggestions Sidebar */}
                <div className="w-80">
                  <Card className="glass-card border-0 sticky top-24 bg-gradient-to-br from-[#e0e8dd]/90 via-[#b7a97a]/80 to-[#14351c]/80 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-fashion-charcoal" />
                        <h3 className="text-lg font-display font-semibold text-[#14351c]">
                          AI Suggested Styles
                        </h3>
                      </div>
                      <div className="space-y-4">
                        <div className="bg-[#e0e8dd]/80 rounded-lg p-4 border border-[#14351c]/10">
                          <h4 className="font-display font-medium text-[#14351c] mb-2">
                            Complete the Look
                          </h4>
                          <p className="text-sm text-muted-foreground mb-3 font-body">
                            Add a statement belt and gold jewelry to elevate your outfit for evening events.
                          </p>
                          <Badge variant="outline" className="text-xs font-body border-[#14351c]/40 text-[#14351c]">
                            Evening Ready
                          </Badge>
                        </div>
                        <div className="bg-[#b7a97a]/80 rounded-lg p-4 border border-[#14351c]/10">
                          <h4 className="font-display font-medium text-[#14351c] mb-2">
                            Color Harmony
                          </h4>
                          <p className="text-sm text-muted-foreground mb-3 font-body">
                            Earth tones and neutrals create a sophisticated palette perfect for business settings.
                          </p>
                          <Badge variant="outline" className="text-xs font-body border-[#14351c]/40 text-[#14351c]">
                            Professional
                          </Badge>
                        </div>
                        <div className="bg-[#b7a97a]/80 rounded-lg p-4 border border-[#14351c]/10">
                          <h4 className="font-display font-medium text-[#14351c] mb-2">
                            Seasonal Trends
                          </h4>
                          <p className="text-sm text-muted-foreground mb-3 font-body">
                            Layer with a cozy cardigan and ankle boots for the perfect autumn transition.
                          </p>
                          <Badge variant="outline" className="text-xs font-body border-[#14351c]/40 text-[#14351c]">
                            Autumn Vibes
                          </Badge>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full mt-4 font-body border-[#14351c]/40 text-[#14351c] hover:bg-[#e0e8dd] shadow-none">
                        View More Suggestions
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Designer Connect Section */}
            <section>
              <div className="text-center mb-8">
                <h2 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-[#14351c] via-[#b7a97a] to-[#14351c] bg-clip-text text-transparent drop-shadow-lg">
                  Connect with Style Designers
                </h2>
                <p className="text-[#14351c] max-w-2xl mx-auto font-body leading-relaxed">
                  Get personalized styling advice from our expert fashion consultants
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {designers.map((designer, index) => (
                  <Card 
                    key={designer.id}
                    className="glass-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-scale-in border-0 bg-gradient-to-br from-[#e0e8dd]/90 via-[#b7a97a]/80 to-[#14351c]/80"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardContent className="p-6 text-center">
                      <Avatar className="w-20 h-20 mx-auto mb-4 ring-4 ring-[#14351c]/40 bg-[#e0e8dd]">
                        <AvatarImage src={designer.image} />
                        <AvatarFallback className="bg-[#14351c] text-beige-100 font-display font-semibold">
                          {designer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="text-xl font-display font-semibold text-[#14351c] mb-1">
                        {designer.name}
                      </h3>
                      <p className="text-sm text-[#14351c] mb-3 font-body">
                        {designer.specialty}
                      </p>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {renderStars(Math.floor(designer.rating))}
                        <span className="text-sm font-medium ml-2 font-body text-[#14351c]">
                          {designer.rating}
                        </span>
                      </div>
                      <p className="text-xs text-[#14351c] mb-4 font-body">
                        {designer.reviews} reviews • {designer.price}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 font-body border-[#14351c]/40 text-[#14351c] hover:bg-[#e0e8dd] shadow-none">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Chat
                        </Button>
                        <Button size="sm" className="flex-1 bg-gradient-to-r from-[#b7a97a] via-[#e0e8dd] to-[#14351c] text-[#14351c] font-body shadow-md border-0">
                          <Calendar className="w-3 h-3 mr-1" />
                          Book
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default FashionMatcher;