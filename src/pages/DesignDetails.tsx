import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Download, Share2, ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Package, Truck, Shield } from "lucide-react";

const DesignDetails = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showDesignerForm, setShowDesignerForm] = useState(false);
  const [designerRequest, setDesignerRequest] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get design from navigation state or use default
  const designImage = location.state?.design || "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop";

  const matchingItems = [
    {
      id: 1,
      name: "Premium Silk Fabric",
      image: "https://images.unsplash.com/photo-1518893063132-36e46dbe2428?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "$89",
      type: "Fabric",
      description: "Luxurious silk with natural sheen"
    },
    {
      id: 2,
      name: "Pearl Statement Necklace",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      price: "$299",
      type: "Jewelry",
      description: "Elegant pearls with gold accents"
    },
    {
      id: 3,
      name: "Designer Evening Clutch",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      price: "$179",
      type: "Bag",
      description: "Metallic finish with chain strap"
    },
    {
      id: 4,
      name: "Satin Heels",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
      price: "$249",
      type: "Shoes",
      description: "Comfortable stiletto heels"
    },
    {
      id: 5,
      name: "Matching Shawl",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
      price: "$159",
      type: "Accessory",
      description: "Lightweight cashmere blend"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % matchingItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + matchingItems.length) % matchingItems.length);
  };

  const handleDesignerRequest = () => {
    // Simulate submitting designer request
    alert("Your designer request has been submitted! We'll contact you within 24 hours.");
    setShowDesignerForm(false);
    setDesignerRequest("");
    setCustomerName("");
    setCustomerEmail("");
  };

  return (
    <div className="min-h-screen bg-luxury-gradient relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop')"
        }}
      />
      {/* Header */}
      <header className="container mx-auto px-6 py-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/generator')}
              className="hover:bg-accent/50"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Generator
            </Button>
            <span className="text-xl font-serif font-bold">Design Details</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Heart className="h-4 w-4 mr-1" />
              Save
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-12 relative z-10">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Design Image */}
          <div className="space-y-6">
            <div className="fashion-card">
              <img
                src={designImage}
                alt="Generated fashion design"
                className="w-full aspect-[3/4] object-cover rounded-lg"
              />
              <div className="flex space-x-4 mt-6">
                <Button className="btn-luxury flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download HD
                </Button>
                <Button className="btn-outline-luxury flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Design
                </Button>
              </div>
            </div>
          </div>

          {/* Design Info & Purchase */}
          <div className="space-y-6">
            <div className="fashion-card">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold text-foreground mb-2">
                    Custom Evening Gown
                  </h1>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">(4.9/5 from 234 reviews)</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">$599</div>
                  <div className="text-sm text-muted-foreground line-through">$799</div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-serif font-semibold">Design Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>AI-generated unique design</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Premium fabric construction</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Custom sizing available</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Hand-finished details</span>
                  </li>
                </ul>
              </div>

              {/* Purchase Options */}
              <div className="space-y-4">
                <Button className="btn-luxury w-full text-lg py-4">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button className="btn-outline-luxury w-full text-lg py-4">
                  Buy Now - Express Checkout
                </Button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                <div className="text-center">
                  <Package className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Free Returns</div>
                  <div className="text-xs text-muted-foreground">30 days</div>
                </div>
                <div className="text-center">
                  <Truck className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Fast Delivery</div>
                  <div className="text-xs text-muted-foreground">2-3 weeks</div>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium">Quality Guarantee</div>
                  <div className="text-xs text-muted-foreground">Certified</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Matching Items Carousel */}
        <section className="mb-16">
          <div className="fashion-card">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-serif font-semibold text-foreground">
                Complete Your Look
              </h2>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevSlide}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextSlide}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingItems.slice(currentSlide, currentSlide + 3).map((item) => (
                <div key={item.id} className="product-card group cursor-pointer">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm rounded-full p-2">
                      <Heart className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        {item.type}
                      </span>
                      <span className="text-lg font-bold text-primary">{item.price}</span>
                    </div>
                    <h3 className="font-serif font-semibold text-foreground mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <Button size="sm" className="btn-luxury w-full">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Designer Request Section */}
        <section>
          <div className="fashion-card max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-4">
              Want Something Even More Special?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Connect with our expert designers for a truly personalized fashion experience
            </p>

            {!showDesignerForm ? (
              <Button
                onClick={() => setShowDesignerForm(true)}
                className="btn-luxury text-lg px-12 py-4"
              >
                Request a Designer
              </Button>
            ) : (
              <div className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                    <Input
                      placeholder="Enter your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="input-luxury"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Describe Your Vision
                  </label>
                  <Textarea
                    placeholder="Tell us about your dream outfit, special requirements, or modifications to this design..."
                    value={designerRequest}
                    onChange={(e) => setDesignerRequest(e.target.value)}
                    className="input-luxury min-h-[120px]"
                  />
                </div>
                <div className="flex space-x-4">
                  <Button
                    onClick={handleDesignerRequest}
                    className="btn-luxury flex-1"
                    disabled={!customerName || !customerEmail || !designerRequest}
                  >
                    Submit Request
                  </Button>
                  <Button
                    onClick={() => setShowDesignerForm(false)}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DesignDetails;