import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, Sparkles, Heart, ShoppingBag } from "lucide-react";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const trendingDesigns = [
    {
      id: 1,
      name: "Elegant Evening Gown",
      price: "$299",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop",
      likes: 234
    },
    {
      id: 2,
      name: "Casual Summer Dress",
      price: "$129",
      image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=600&fit=crop",
      likes: 187
    },
    {
      id: 3,
      name: "Business Suit Set",
      price: "$449",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop",
      likes: 156
    },
    {
      id: 4,
      name: "Bohemian Maxi Dress",
      price: "$199",
      image: "https://images.unsplash.com/photo-1571030225438-8c8c424f5d64?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      likes: 298
    },
    {
      id: 5,
      name: "Cocktail Party Dress",
      price: "$249",
      image: "https://images.unsplash.com/photo-1579828576445-a02d2ae74dbf?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      likes: 267
    },
    {
      id: 6,
      name: "Winter Coat Collection",
      price: "$399",
      image: "https://images.unsplash.com/photo-1484610521293-09126439f43f?q=80&w=1072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      likes: 145
    }
  ];

  type SearchResult = {
    id: number;
    name: string;
    type: string;
    image: string;
  };
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Simulate search results with materials
      const mockResults = [
        { id: 1, name: "Silk Fabric", type: "Material", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop" },
        { id: 2, name: "Cotton Blend", type: "Material", image: "https://images.unsplash.com/photo-1586295166737-5b8c62ea5eb8?w=300&h=300&fit=crop" },
        { id: 3, name: "Lace Detail", type: "Material", image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=300&h=300&fit=crop" },
        { id: 4, name: "Velvet Texture", type: "Material", image: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=300&h=300&fit=crop" }
      ];
      setSearchResults(mockResults);
      setShowResults(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-luxury-gradient relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1920&h=1080&fit=crop')"
        }}
      />
      {/* Header */}
      <header className="container mx-auto px-6 py-8 relative z-10">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <span className="text-2xl font-serif font-bold text-foreground">FashionForge</span>
          </div>
          
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center relative z-10">
        <h1 className="text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
          What's fashion on your mind today?
        </h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-body">
          Describe your dream outfit and let our AI create stunning fashion designs tailored just for you
        </p>

        {/* Search Box */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative">
            <Input
              type="text"
              placeholder="Describe your dream outfit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="input-luxury text-lg h-16 pr-20 shadow-lg"
            />
            <Button
              onClick={handleSearch}
              className="btn-luxury absolute right-2 top-2 h-12"
            >
              <SearchIcon className="h-5 w-5 mr-2" />
              Search Design
            </Button>
          </div>
        </div>

        {/* Search Results */}
        {showResults && (
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-2xl font-serif font-semibold text-foreground mb-6 text-center">
              Related Materials Found
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {searchResults.map((result) => (
                <div key={result.id} className="fashion-card text-center">
                  <img
                    src={result.image}
                    alt={result.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h4 className="font-medium text-foreground">{result.name}</h4>
                  <p className="text-sm text-muted-foreground">{result.type}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Button
                onClick={() => navigate('/generator')}
                className="btn-luxury text-lg px-8 py-3"
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Make Your Own Outfit
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Trending Designs */}
      <section className="container mx-auto px-6 py-16 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-semibold text-foreground mb-4">
            Trending Fashion Designs
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover the most loved designs by our community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {trendingDesigns.map((design) => (
            <div key={design.id} className="product-card group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={design.image}
                  alt={design.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-full p-2">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-sm font-medium">{design.likes} likes</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                  {design.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{design.price}</span>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      View
                    </Button>
                    <Button size="sm" className="btn-outline-luxury">
                      <ShoppingBag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Outfit CTA */}
        <div className="text-center">
          <div className="fashion-card max-w-2xl mx-auto">
            <h3 className="text-3xl font-serif font-semibold text-foreground mb-4">
              Not satisfied? Make your own custom outfit!
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Use our AI-powered design generator to create unique fashion pieces tailored to your style
            </p>
            <Button
              onClick={() => navigate('/generator')}
              className="btn-luxury text-lg px-12 py-4"
            >
              <Sparkles className="h-5 w-5 mr-2" />
              Create My Outfit
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Search;