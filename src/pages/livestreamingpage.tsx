import { useState, useEffect } from 'react';
import { Heart, Users, Share2, Send, ShoppingBag, Play, Eye, Star, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
const runwayShow = "https://images.picxy.com/cache/2020/6/3/4dad6936a1d26bf33c232272b59d49b5.jpg"; // Rampwalk model Unsplash
const fashionProducts = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80";

interface StreamMetrics {
  viewers: number;
  likes: number;
  shares: number;
  sales: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  featured?: boolean;
}

interface ChatMessage {
  id: string;
  user: string;
  message: string;
  timestamp: Date;
  reaction?: string;
  vip?: boolean;
}

const LiveStreamingPage = () => {
  const [metrics, setMetrics] = useState<StreamMetrics>({
    viewers: 2847,
    likes: 1205,
    shares: 89,
    sales: 15640
  });

  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', user: 'Sophie', message: 'This collection is absolutely stunning! 🔥', timestamp: new Date(), reaction: '❤️', vip: true },
    { id: '2', user: 'Marcus', message: 'The craftsmanship is incredible', timestamp: new Date() },
    { id: '3', user: 'Isabella', message: 'Already ordering three pieces!', timestamp: new Date(), reaction: '✨', vip: true },
    { id: '4', user: 'Chen', message: 'Best runway show this season', timestamp: new Date(), reaction: '👑' },
  ]);

  const products = [
    { id: '1', name: 'Midnight Silk Blazer', price: 1299, image: fashionProducts, featured: true },
    { id: '2', name: 'Golden Chain Clutch', price: 899, image: fashionProducts, featured: true },
    { id: '3', name: 'Obsidian Statement Ring', price: 449, image: fashionProducts },
    { id: '4', name: 'Exclusive Gold Earrings', price: 799, image: fashionProducts, featured: true },
    { id: '5', name: 'Leather Court Shoes', price: 649, image: fashionProducts },
  ];

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        user: 'You',
        message: chatMessage,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, newMessage]);
      setChatMessage('');
    }
  };

  useEffect(() => {
    // Simulate live metrics updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        viewers: prev.viewers + Math.floor(Math.random() * 15 - 5),
        likes: prev.likes + Math.floor(Math.random() * 5),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
  <div className="min-h-screen pt-16 bg-black">
      {/* Exclusive Background Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-yellow-700/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #FFD70033 0%, transparent 50%)`,
        }} />
      </div>
      
  <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* Exclusive Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-700 mb-4 shadow-lg">
            <Crown className="h-5 w-5 text-black" />
            <span className="text-black font-bold tracking-wide">EXCLUSIVE LIVE PREMIERE</span>
            <Crown className="h-5 w-5 text-black" />
          </div>
          <h1 className="font-serif text-5xl font-extrabold mb-2 bg-gradient-to-r from-yellow-400 via-yellow-700 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
            Eclipse Collection 2024
          </h1>
          <p className="text-yellow-200 font-medium text-lg">Presented by Aria Chen</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Video Section */}
          <div className="lg:col-span-3 space-y-6">
            {/* Video Player */}
            <Card className="relative overflow-hidden shadow-lg bg-black border-2 border-yellow-700">
              <div className="aspect-video bg-black relative group">
                <img 
                  src={runwayShow} 
                  alt="Exclusive Fashion Show"
                  className="w-full h-full object-cover brightness-90"
                  style={{ border: '4px solid #FFD700', boxShadow: '0 0 40px #FFD70055' }}
                />
                
                {/* Exclusive Live Badge */}
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-700 text-black font-bold animate-pulse border-0 px-4 py-1 shadow-lg">
                    ● LIVE
                  </Badge>
                  <div className="bg-yellow-700/80 rounded-lg px-3 py-1 shadow-md">
                    <span className="text-yellow-200 text-sm font-bold tracking-wide">VIP ACCESS</span>
                  </div>
                </div>

                {/* Floating Metrics */}
                <div className="absolute top-6 right-6 flex flex-col gap-2">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-700 rounded-xl p-3 text-black flex items-center gap-2 animate-fade-in shadow-md">
                    <Heart className="h-5 w-5 text-red-500" />
                    <span className="font-extrabold">{metrics.likes.toLocaleString()}</span>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-700 rounded-xl p-3 text-black flex items-center gap-2 animate-fade-in shadow-md">
                    <Users className="h-5 w-5" />
                    <span className="font-extrabold">{metrics.viewers.toLocaleString()}</span>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-700 rounded-xl p-3 text-black flex items-center gap-2 animate-fade-in shadow-md">
                    <Share2 className="h-5 w-5" />
                    <span className="font-extrabold">{metrics.shares}</span>
                  </div>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-500">
                  <Button 
                    size="lg" 
                    className="rounded-full h-20 w-20 bg-gradient-to-r from-yellow-400 to-yellow-700 hover:from-yellow-700 hover:to-yellow-400 border-4 border-yellow-400 shadow-lg animate-pulse"
                  >
                    <Play className="h-10 w-10 text-black ml-1" />
                  </Button>
                </div>

                {/* Bottom Gradient Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-yellow-700/80 to-transparent" />
              </div>
            </Card>

            {/* Exclusive Live Chat */}
            <Card className="bg-black shadow-lg border-2 border-yellow-700">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif font-semibold text-2xl text-yellow-400 flex items-center gap-3">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                    VIP Live Chat
                    <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30 font-bold">
                      {messages.length} Active
                    </Badge>
                  </h3>
                  <div className="text-sm text-yellow-200">
                    Sales: <span className="text-yellow-400 font-extrabold">${metrics.sales.toLocaleString()}</span>
                  </div>
                </div>
                
                <ScrollArea className="h-52 mb-4">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-3 animate-fade-in">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                          msg.vip 
                            ? 'bg-gradient-to-r from-yellow-400 to-yellow-700 text-black border-2 border-yellow-400' 
                            : 'bg-black text-yellow-200 border border-yellow-700'
                        }`}>
                          {msg.vip ? <Crown className="h-4 w-4" /> : msg.user[0]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`font-bold text-lg ${msg.vip ? 'text-yellow-400' : 'text-yellow-200'}`}>
                              {msg.user}
                              {msg.vip && <Star className="h-3 w-3 text-yellow-400 inline ml-1" />}
                            </span>
                            <span className="text-xs text-yellow-200/70">
                              {msg.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-base text-yellow-100 flex items-center gap-2">
                            {msg.message}
                            {msg.reaction && <span className="text-lg">{msg.reaction}</span>}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Share your thoughts on this exclusive collection..."
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1 bg-black border-yellow-700 text-yellow-200 placeholder:text-yellow-400 focus:border-yellow-400"
                    />
                    <Button 
                      onClick={handleSendMessage} 
                      className="bg-gradient-to-r from-yellow-400 to-yellow-700 text-black font-bold hover:from-yellow-700 hover:to-yellow-400 transition-all duration-300 border-2 border-yellow-400"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex gap-2">
                    {['❤️', '🔥', '✨', '👑', '💎', '🖤'].map((emoji) => (
                      <Button
                        key={emoji}
                        variant="ghost"
                        size="sm"
                        className="text-xl hover:scale-125 transition-all duration-300 hover:bg-yellow-400/20 border border-yellow-400/20 text-yellow-400"
                      >
                        {emoji}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Exclusive Shop Section */}
          <div className="space-y-6">
            <Card className="bg-black shadow-lg border-2 border-yellow-700">
              <div className="p-6">
                <h3 className="font-serif font-extrabold text-2xl mb-6 text-yellow-400 flex items-center gap-3">
                  <ShoppingBag className="h-6 w-6 text-yellow-400" />
                  Exclusive Collection
                </h3>
                
                <div className="space-y-4">
                  {products.map((product) => (
                    <div 
                      key={product.id} 
                      className={`group relative p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                        product.featured 
                          ? 'bg-gradient-to-r from-yellow-400/10 to-black border-yellow-400' 
                          : 'bg-black border-yellow-700 hover:border-yellow-400'
                      }`}
                    >
                      {product.featured && (
                        <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-black font-extrabold shadow-md">
                          FEATURED
                        </Badge>
                      )}
                      
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-yellow-400">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-yellow-200 mb-1">{product.name}</h4>
                          <p className="text-yellow-400 font-extrabold text-lg">${product.price.toLocaleString()}</p>
                          <Button 
                            size="sm" 
                            className={`mt-3 w-full transition-all duration-300 font-bold ${
                              product.featured
                                ? 'bg-gradient-to-r from-yellow-400 to-yellow-700 text-black hover:scale-105 border-2 border-yellow-400'
                                : 'bg-black border-2 border-yellow-700 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                            }`}
                          >
                            {product.featured ? 'Order Now' : 'Add to Cart'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Purchase Feed */}
                <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-yellow-400/5 to-black/50 border-2 border-yellow-700">
                  <h4 className="font-extrabold text-yellow-400 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                    Live Purchases
                  </h4>
                  <div className="space-y-2 text-base">
                    <div className="flex items-center gap-2 text-yellow-200">
                      <Crown className="h-3 w-3 text-yellow-400" />
                      <strong className="text-yellow-400">Sophia</strong> purchased Midnight Silk Blazer
                    </div>
                    <div className="flex items-center gap-2 text-yellow-200">
                      <Star className="h-3 w-3 text-yellow-400" />
                      <strong className="text-yellow-400">Marcus</strong> added Golden Chain Clutch
                    </div>
                    <div className="flex items-center gap-2 text-yellow-200">
                      <Crown className="h-3 w-3 text-yellow-400" />
                      <strong className="text-yellow-400">Isabella</strong> ordered Exclusive Gold Earrings
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamingPage;