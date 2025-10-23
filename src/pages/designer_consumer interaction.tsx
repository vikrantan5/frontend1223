import { useState, useRef } from "react";
import { Send, Upload, Video, VideoOff, Shield, AlertTriangle, CheckCircle, Clock, X, Filter, Search, ShoppingBag, Star, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


interface Message {
  id: string;
  sender: 'Designer' | 'Customer' | 'Supervisor';
  content: string;
  timestamp: string;
}

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  fabric: string;
  style: string;
  rating: number;
  image: string;
  designer: string;
}

interface OrderStatus {
  id: string;
  status: 'Draft Approved' | 'In Production' | 'Shipped';
  description: string;
  timestamp: string;
}

const DesignerConsumerPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'Customer', content: 'Hi! I\'m looking for a custom evening dress for my wedding.', timestamp: '2:30 PM' },
    { id: '2', sender: 'Designer', content: 'Congratulations! I\'d love to help create your dream wedding dress. What style are you envisioning?', timestamp: '2:32 PM' },
    { id: '3', sender: 'Supervisor', content: 'Session monitoring active. Please keep all communications professional.', timestamp: '2:33 PM' }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isVideoActive, setIsVideoActive] = useState(true);
  const [videoTime, setVideoTime] = useState('00:25:15');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  
  const products: Product[] = [
    { id: '1', name: 'Elegant Evening Gown', category: 'evening', price: 450, fabric: 'Silk', style: 'Classic', rating: 4.8, image: '/api/placeholder/200/250', designer: 'Designer' },
    { id: '2', name: 'Modern Cocktail Dress', category: 'cocktail', price: 280, fabric: 'Chiffon', style: 'Modern', rating: 4.6, image: '/api/placeholder/200/250', designer: 'Designer' },
    { id: '3', name: 'Bohemian Summer Dress', category: 'casual', price: 180, fabric: 'Cotton', style: 'Bohemian', rating: 4.9, image: '/api/placeholder/200/250', designer: 'Designer' },
    { id: '4', name: 'Professional Blazer Set', category: 'business', price: 320, fabric: 'Wool', style: 'Professional', rating: 4.7, image: '/api/placeholder/200/250', designer: 'Designer' },
    { id: '5', name: 'Vintage Wedding Dress', category: 'wedding', price: 850, fabric: 'Lace', style: 'Vintage', rating: 5.0, image: '/api/placeholder/200/250', designer: 'Designer' },
    { id: '6', name: 'Casual Street Wear', category: 'casual', price: 120, fabric: 'Denim', style: 'Streetwear', rating: 4.4, image: '/api/placeholder/200/250', designer: 'Designer' }
  ];

  const orderStatuses: OrderStatus[] = [
    { id: '1', status: 'Draft Approved', description: 'Initial design concept approved by customer', timestamp: '2 hours ago' },
    { id: '2', status: 'In Production', description: 'Garment is being crafted by our artisans', timestamp: '1 day ago' },
    { id: '3', status: 'Shipped', description: 'Package sent via express delivery', timestamp: '3 days ago' }
  ];

  const policyViolations = [];

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: 'Customer',
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Draft Approved': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'In Production': return <Clock className="h-4 w-4 text-warning" />;
      case 'Shipped': return <CheckCircle className="h-4 w-4 text-success" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft Approved': return 'bg-success text-success-foreground';
      case 'In Production': return 'bg-warning text-warning-foreground';
      case 'Shipped': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Designer': return 'bg-primary text-primary-foreground';
      case 'Customer': return 'bg-secondary text-secondary-foreground';
      case 'Supervisor': return 'bg-tertiary text-tertiary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const priceMatch = priceFilter === 'all' || 
      (priceFilter === 'under200' && product.price < 200) ||
      (priceFilter === '200to500' && product.price >= 200 && product.price <= 500) ||
      (priceFilter === 'over500' && product.price > 500);
    return categoryMatch && priceMatch;
  });

  return (
    <div className="min-h-screen relative font-[\'Playfair Display\',serif] bg-background">
      {/* Blurred Unsplash background */}
      <div className="absolute inset-0 -z-10">
        <img src="https://images.unsplash.com/photo-1469398715555-76331f5c1c86?auto=format&fit=crop&w=1600&q=80" alt="Fashion BG" className="w-full h-full object-cover blur-2xl brightness-90" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f5ecd7]/80 via-[#b8c6b8]/60 to-[#7c5c3e]/60" />
      </div>
      {/* Transparent Navbar */}
      <nav className="w-full px-8 py-4 flex items-center justify-between fixed top-0 left-0 z-20 bg-transparent backdrop-blur-md">
        <span className="text-3xl font-extrabold tracking-wide text-[#7c5c3e] font-[\'Playfair Display\',serif] drop-shadow-lg select-none">FashionMall</span>
        <div className="relative">
          <button className="rounded-full p-2 bg-[#f5ecd7]/80 hover:bg-[#b8c6b8]/60 transition-all" id="profile-btn">
            <User className="h-7 w-7 text-[#7c5c3e]" />
          </button>
          {/* Profile Dropdown */}
          <AnimatePresence>
            {/* Dropdown logic */}
            {/* ...existing code... */}
          </AnimatePresence>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto pt-24 p-6 grid grid-cols-12 gap-6 h-[calc(100vh-88px)]">
        {/* Left Panel - Designer Catalog */}
        <div className="col-span-4 space-y-6">
          {/* Filters */}
          <Card className="shadow-medium border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Filter className="h-4 w-4 text-primary" />
                Filter Products
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="evening">Evening Wear</SelectItem>
                    <SelectItem value="cocktail">Cocktail Dresses</SelectItem>
                    <SelectItem value="casual">Casual Wear</SelectItem>
                    <SelectItem value="business">Business Attire</SelectItem>
                    <SelectItem value="wedding">Wedding Dresses</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Price Range</label>
                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under200">Under $200</SelectItem>
                    <SelectItem value="200to500">$200 - $500</SelectItem>
                    <SelectItem value="over500">Over $500</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-gradient-primary" size="sm">
                <Search className="h-4 w-4 mr-2" />
                Request Custom Design
              </Button>
            </CardContent>
          </Card>

          {/* Product Catalog */}
          <Card className="flex-1 shadow-medium border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Designer Catalog
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px] p-4">
                <div className="grid grid-cols-2 gap-3">
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-accent/30 rounded-lg border border-border/50 overflow-hidden hover:shadow-soft transition-all">
                      <div className="aspect-[4/5] bg-muted"></div>
                      <div className="p-3 space-y-2">
                        <h3 className="text-sm font-medium text-foreground truncate">{product.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-warning text-warning" />
                          <span className="text-xs text-muted-foreground">{product.rating}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-primary">${product.price}</span>
                          <Badge variant="outline" className="text-xs">{product.fabric}</Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Middle Panel - Chat Conversation */}
        <div className="col-span-4">
          <Card className="h-full flex flex-col shadow-medium border-border">
            <CardHeader className="bg-gradient-elegant rounded-t-lg">
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Chat Conversation
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className="flex flex-col space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs ${getRoleColor(message.sender)}`}>
                          {message.sender}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                      <div className="bg-accent/50 rounded-lg p-3 ml-4">
                        <p className="text-sm text-foreground">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 space-y-3 border-t border-border">
                <Button variant="outline" className="w-full" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Inspiration Images
                </Button>
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} size="sm" className="bg-gradient-primary">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Communication Hub */}
        <div className="col-span-4 space-y-6">
          {/* Video Call Status */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isVideoActive ? <Video className="h-5 w-5 text-success" /> : <VideoOff className="h-5 w-5 text-muted-foreground" />}
                Video Call Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <Badge className={isVideoActive ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'}>
                    {isVideoActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                {isVideoActive && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Duration:</span>
                    <span className="text-sm font-mono text-foreground">{videoTime}</span>
                  </div>
                )}
                <Button 
                  onClick={() => setIsVideoActive(!isVideoActive)}
                  className={isVideoActive ? 'w-full bg-destructive hover:bg-destructive/90' : 'w-full bg-gradient-secondary'}
                >
                  {isVideoActive ? 'End Call' : 'Start Video Call'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Designer Order Status */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-secondary" />
                Order Status Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {orderStatuses.map((order) => (
                  <div key={order.id} className="flex items-start gap-3 p-3 bg-accent/30 rounded-lg border border-border/50">
                    {getStatusIcon(order.status)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                          {order.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{order.timestamp}</span>
                      </div>
                      <p className="text-sm text-foreground">{order.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Supervisor Controls */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-tertiary" />
                Supervisor Controls
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="destructive" className="w-full">
                  End Active Call
                </Button>
                <Button variant="outline" className="w-full border-destructive text-destructive">
                  Blacklist Participant
                </Button>
                <Button variant="outline" className="w-full">
                  Review Policy Alerts
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Policy Violations */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Active Policy Violations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {policyViolations.length > 0 ? (
                <div className="space-y-3">
                  {policyViolations.map((violation, index) => (
                    <div key={index} className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <p className="text-sm text-destructive">{violation}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No policy violations detected</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DesignerConsumerPage;