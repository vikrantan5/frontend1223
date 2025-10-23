import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  MessageCircle, 
  Star, 
  Eye, 
  Send,
  ThumbsUp,
  Users,
  Play,
  Pause
} from "lucide-react";

const LiveRampwalkSection = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [viewers, setViewers] = useState(1247);
  const [likes, setLikes] = useState(892);
  const [comments, setComments] = useState<string[]>([
    "Absolutely stunning! 💫",
    "Love the autumn collection!",
    "Where can I buy this dress?",
    "Amazing designer! 🔥"
  ]);
  const [newComment, setNewComment] = useState("");
  const [userVotes, setUserVotes] = useState<{[key: string]: number}>({});
  const [hasLiked, setHasLiked] = useState(false);

  const models = [
    {
      id: "1",
      name: "Isabella Chen",
      outfit: "Autumn Elegance Dress",
      designer: "Marco Rosetti",
      votes: 245,
      rating: 4.8
    },
    {
      id: "2", 
      name: "Sophie Williams",
      outfit: "Sage Evening Gown",
      designer: "Elena Martinez",
      votes: 198,
      rating: 4.6
    },
    {
      id: "3",
      name: "Aria Thompson",
      outfit: "Gold Silk Ensemble",
      designer: "Antonio Verde",
      votes: 312,
      rating: 4.9
    }
  ];

  // Simulate live viewer count updates
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 10) - 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleVote = (modelId: string, rating: number) => {
    setUserVotes(prev => ({
      ...prev,
      [modelId]: rating
    }));
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    }
  };

  const handleComment = () => {
    if (newComment.trim()) {
      setComments(prev => [...prev, newComment]);
      setNewComment("");
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
  <section className="py-16 bg-[#f8f5f0]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <Badge className="bg-red-500 text-white">LIVE</Badge>
          </div>
          <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
            Live Fashion Rampwalk
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience fashion shows in real-time. Vote for your favorites, comment, 
            and interact with designers and fellow fashion enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-2">
            <Card className="bg-card overflow-hidden border-2 border-[#bfa16a] shadow-xl">
              {/* Video Player with Unsplash rampwalk image */}
              <div className="relative aspect-video bg-[#f8f5f0] flex items-center justify-center overflow-hidden">
                <img 
                  src='https://images.unsplash.com/photo-1575194182736-bcf391d67a68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' 
                  alt='Live Rampwalk' 
                  className="absolute inset-0 w-full h-full object-cover opacity-85" 
                  style={{zIndex: 0}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#bfa16a]/70 via-transparent to-[#f8f5f0]/70 z-10" />
                <div className="relative z-20 text-center">
                  <div className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg border-4 border-[#e7dbc7]">
                    {isPlaying ? (
                      <Pause className="w-12 h-12 text-white" />
                    ) : (
                      <Play className="w-12 h-12 text-white" />
                    )}
                  </div>
                  <p className="text-white text-lg font-semibold drop-shadow">Milan Fashion Week 2024</p>
                  <p className="text-white/90 drop-shadow">Autumn Collection Showcase</p>
                </div>
                {/* Video Controls */}
                <Button 
                  onClick={togglePlay}
                  className="absolute bottom-4 left-4 bg-black/60 text-white hover:bg-black/80 z-30 shadow-md"
                  size="sm"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                {/* Live Stats */}
                <div className="absolute top-4 left-4 flex gap-2 z-30">
                  <Badge className="bg-black/60 text-white shadow">
                    <Eye className="w-3 h-3 mr-1" />
                    {viewers.toLocaleString()}
                  </Badge>
                  <Badge className="bg-black/60 text-white shadow">
                    <Heart className="w-3 h-3 mr-1" />
                    {likes}
                  </Badge>
                </div>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold mb-2 text-foreground">
                  Autumn Elegance Collection 2024
                </h3>
                <p className="text-muted-foreground mb-4">
                  Featuring exclusive designs from renowned fashion houses. Experience the latest 
                  trends in sustainable luxury fashion.
                </p>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    onClick={handleLike}
                    className={`flex items-center gap-2 ${
                      hasLiked 
                        ? "bg-red-500 hover:bg-red-600 text-white" 
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    {hasLiked ? "Liked" : "Like"}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Follow Show
                  </Button>
                </div>
              </div>
            </Card>

            {/* Model Voting Section */}
            <Card className="bg-card p-6 mt-6 border-2 border-[#bfa16a] shadow-lg">
              <h4 className="font-display text-xl font-bold mb-4 text-foreground">
                Vote for Your Favorite Look
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {models.map((model, idx) => (
                  <div key={model.id} className="bg-gradient-to-br from-[#e8f8f2] to-[#e7dbc7] p-4 rounded-xl border border-[#bfa16a] shadow">
                    <div className="aspect-square bg-gradient-to-br from-[#e7dbc7]/60 to-[#bfa16a]/30 rounded-lg mb-3 flex items-center justify-center border border-[#e7dbc7] overflow-hidden">
                      <img
                        src={[
                          'https://plus.unsplash.com/premium_photo-1715876267901-617fcb78efa1?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                          'https://images.unsplash.com/photo-1586938834219-df6d88d20dd0?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                          'https://images.unsplash.com/photo-1569741264021-310a5f4bab93?q=80&w=707&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                        ][idx % 3]}
                        alt={model.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <h5 className="font-medium text-foreground mb-1">{model.name}</h5>
                    <p className="text-sm text-muted-foreground mb-1">{model.outfit}</p>
                    <p className="text-xs text-fashion-gold mb-3">by {model.designer}</p>
                    
                    {/* Star Rating */}
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 cursor-pointer ${
                            (userVotes[model.id] || 0) >= star
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                          onClick={() => handleVote(model.id, star)}
                        />
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{model.votes} votes</span>
                      <span className="text-muted-foreground">⭐ {model.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Live Chat Section */}
          <div className="lg:col-span-1">
            <Card className="bg-card h-full flex flex-col border-2 border-[#bfa16a] shadow-lg">
              <div className="p-4 border-b border-border">
                <h4 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Live Chat
                  <Badge className="bg-green-500 text-white text-xs">
                    {viewers > 1000 ? "1k+" : viewers} watching
                  </Badge>
                </h4>
              </div>
              
              {/* Comments */}
              <div className="flex-1 p-4 overflow-y-auto max-h-96">
                {comments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground gap-4">
                    <div className="text-lg font-semibold text-[#a67c52]">Welcome to the Live Chat!</div>
                    <div className="italic">“Fashion is the armor to survive the reality of everyday life.”</div>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      <span className="bg-[#e7dbc7] text-[#388e6c] px-3 py-1 rounded-full text-xs font-medium">#Runway</span>
                      <span className="bg-[#e7dbc7] text-[#a67c52] px-3 py-1 rounded-full text-xs font-medium">#FashionWeek</span>
                      <span className="bg-[#e7dbc7] text-[#bfa16a] px-3 py-1 rounded-full text-xs font-medium">#Trending</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {comments.map((comment, index) => (
                      <div key={index} className="flex gap-2">
                        <div className="w-8 h-8 bg-fashion-gold/20 rounded-full flex items-center justify-center">
                          <span className="text-xs text-fashion-charcoal">U</span>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">{comment}</p>
                          <span className="text-xs text-muted-foreground">just now</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Comment Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Say something..."
                    onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleComment}
                    size="sm"
                    className="bg-fashion-gold text-fashion-charcoal hover:bg-fashion-gold/90"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Upcoming Shows */}
        <Card className="bg-card p-6 mt-8">
          <h4 className="font-display text-xl font-bold mb-4 text-foreground">
            Upcoming Live Shows
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-[#e8f8f2] to-[#e7dbc7] p-4 rounded-xl border border-[#bfa16a] shadow">
              <h5 className="font-medium text-foreground mb-2">Winter Collection Preview</h5>
              <p className="text-sm text-muted-foreground mb-2">Tomorrow at 3:00 PM EST</p>
              <Button variant="outline" size="sm">Set Reminder</Button>
            </div>
            <div className="bg-gradient-to-br from-[#e8f8f2] to-[#e7dbc7] p-4 rounded-xl border border-[#bfa16a] shadow">
              <h5 className="font-medium text-foreground mb-2">Designer Spotlight: Elena Martinez</h5>
              <p className="text-sm text-muted-foreground mb-2">Friday at 7:00 PM EST</p>
              <Button variant="outline" size="sm">Set Reminder</Button>
            </div>
            <div className="bg-gradient-to-br from-[#e8f8f2] to-[#e7dbc7] p-4 rounded-xl border border-[#bfa16a] shadow">
              <h5 className="font-medium text-foreground mb-2">Paris Fashion Week Live</h5>
              <p className="text-sm text-muted-foreground mb-2">Next Week</p>
              <Button variant="outline" size="sm">Set Reminder</Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default LiveRampwalkSection;