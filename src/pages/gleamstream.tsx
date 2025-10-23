// import { useState, useRef } from "react";
// import { Heart, MessageCircle, Share2, UserPlus, Sparkles, TrendingUp, Trophy, Crown, Award, Users, CheckCircle, X, User } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
//
//
// interface FashionPost {
//   id: string;
//   user: {
//     name: string;
//     avatar: string;
//     isFollowing: boolean;
//   };
//   image: string;
//   description: string;
//   hashtags: string[];
//   likes: number;
//   comments: number;
//   shares: number;
//   fashionTag: string;
//   timestamp: string;
// }
//
// interface TrendingStyle {
//   id: string;
//   name: string;
//   trend: string;
// }
//
// interface TopUser {
//   id: string;
//   name: string;
//   avatar: string;
//   points: number;
// }
//
// interface AdminReview {
//   id: string;
//   user: string;
//   action: string;
//   status: 'approved' | 'rejected' | 'pending';
//   timestamp: string;
// }
//
// const FashionSocialFeed = () => {
//   const [posts, setPosts] = useState<FashionPost[]>([
//     {
//       id: '1',
//       user: { name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: false },
//       image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
//       description: 'Embracing the Parisian chic aesthetic with this timeless trench coat. Perfect for those autumn transitions when style meets functionality.',
//       hashtags: ['#ParisianChic', '#TrenchCoat', '#StyleInspo', '#FashionDaily'],
//       likes: 234,
//       comments: 18,
//       shares: 12,
//       fashionTag: 'Classic Beige Trench Coat',
//       timestamp: '2 hours ago'
//     },
//     {
//       id: '2',
//       user: { name: 'Lucas Rivera', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: true },
//       image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
//       description: 'Bold patterns and vibrant colors are making a statement this season. This piece perfectly captures the modern streetwear revolution.',
//       hashtags: ['#StreetStyle', '#BoldPatterns', '#ModernFashion', '#ColorPop'],
//       likes: 189,
//       comments: 25,
//       shares: 8,
//       fashionTag: 'Vibrant Pattern Streetwear',
//       timestamp: '4 hours ago'
//     },
//     {
//       id: '3',
//       user: { name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: false },
//       image: 'https://images.unsplash.com/photo-1469398715555-76331f5c1c86?auto=format&fit=crop&w=400&q=80',
//       description: 'Sustainable fashion meets bohemian elegance. This flowing dress showcases how eco-conscious choices can be absolutely stunning.',
//       hashtags: ['#SustainableFashion', '#BohoStyle', '#EcoChic', '#NaturalFabrics'],
//       likes: 312,
//       comments: 31,
//       shares: 19,
//       fashionTag: 'Bohemian Summer Dress',
//       timestamp: '6 hours ago'
//     }
//   ]);
//
//   const trendingStyles: TrendingStyle[] = [
//     { id: '1', name: 'Oversized Blazers', trend: '+15%' },
//     { id: '2', name: 'Vintage Denim', trend: '+23%' },
//     { id: '3', name: 'Statement Earrings', trend: '+8%' },
//     { id: '4', name: 'Midi Skirts', trend: '+12%' },
//     { id: '5', name: 'Chunky Sneakers', trend: '+18%' }
//   ];
//
//   const topUsers: TopUser[] = [
//     { id: '1', name: 'Fashion_Queen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=32&h=32&q=80', points: 2840 },
//     { id: '2', name: 'Style_Sensei', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=32&h=32&q=80', points: 2650 },
//     { id: '3', name: 'Trendy_Soul', avatar: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=32&h=32&q=80', points: 2400 },
//     { id: '4', name: 'Chic_Explorer', avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=32&h=32&q=80', points: 2180 }
//   ];
//
//   const adminReviews: AdminReview[] = [
//     { id: '1', user: 'Sarah_M', action: 'Posted outfit photo', status: 'approved', timestamp: '5 min ago' },
//     { id: '2', user: 'Mike_D', action: 'Shared styling tip', status: 'approved', timestamp: '12 min ago' },
//     { id: '3', user: 'Anna_K', action: 'Posted brand review', status: 'pending', timestamp: '18 min ago' },
//     { id: '4', user: 'Tom_R', action: 'Uploaded lookbook', status: 'rejected', timestamp: '25 min ago' }
//   ];
//
//   const handleLike = (postId: string) => {
//     setPosts(posts.map(post =>
//       post.id === postId
//         ? { ...post, likes: post.likes + 1 }
//         : post
//     ));
//   };
//
//   const handleFollow = (postId: string) => {
//     setPosts(posts.map(post =>
//       post.id === postId
//         ? { ...post, user: { ...post.user, isFollowing: !post.user.isFollowing } }
//         : post
//     ));
//   };
//
//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case 'approved': return <CheckCircle className="h-4 w-4 text-success" />;
//       case 'rejected': return <X className="h-4 w-4 text-destructive" />;
//       default: return <Users className="h-4 w-4 text-warning" />;
//     }
//   };
//
//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'approved': return 'bg-success text-success-foreground';
//       case 'rejected': return 'bg-destructive text-destructive-foreground';
//       default: return 'bg-warning text-warning-foreground';
//     }
//   };
//
//   return (
//     <div className="min-h-screen relative font-[\'Playfair Display\',serif] bg-background">
//       {/* Blurred Unsplash background */}
//       <div className="absolute inset-0 -z-10">
//         <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80" alt="Fashion BG" className="w-full h-full object-cover blur-2xl brightness-90" />
//         <div className="absolute inset-0 bg-gradient-to-br from-[#f5ecd7]/80 via-[#b8c6b8]/60 to-[#7c5c3e]/60" />
//       </div>
//       {/* Transparent Navbar */}
//       <nav className="w-full px-8 py-4 flex items-center justify-between fixed top-0 left-0 z-20 bg-transparent backdrop-blur-md">
//         <span className="text-3xl font-extrabold tracking-wide text-[#7c5c3e] font-[\'Playfair Display\',serif] drop-shadow-lg select-none">FashionMall</span>
//         <div className="relative">
//           <button className="rounded-full p-2 bg-[#f5ecd7]/80 hover:bg-[#b8c6b8]/60 transition-all" id="profile-btn">
//             <User className="h-7 w-7 text-[#7c5c3e]" />
//           </button>
//           {/* Profile Dropdown */}
//           <AnimatePresence>
//             {/* Dropdown logic */}
//             {/* ...existing code... */}
//           </AnimatePresence>
//         </div>
//       </nav>
//       <div className="max-w-7xl mx-auto pt-24 p-6 grid grid-cols-12 gap-8">
//         {/* Left Section - Fashion Posts Feed */}
//         <div className="col-span-8 space-y-6">
//           {posts.map((post) => (
//             <Card key={post.id} className="shadow-warm border-border bg-card hover:shadow-medium transition-all duration-300">
//               <CardHeader className="pb-4">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-3">
//                     <Avatar className="h-12 w-12 ring-2 ring-tertiary/30">
//                       <AvatarImage src={post.user.avatar} alt={post.user.name} />
//                       <AvatarFallback className="bg-gradient-earth text-primary-foreground font-accent">
//                         {post.user.name.charAt(0)}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div>
//                       <h3 className="font-heading font-semibold text-foreground">{post.user.name}</h3>
//                       <p className="text-xs text-muted-foreground font-body">{post.timestamp}</p>
//                     </div>
//                   </div>
//                   <Button
//                     variant={post.user.isFollowing ? "outline" : "default"}
//                     size="sm"
//                     onClick={() => handleFollow(post.id)}
//                     className={post.user.isFollowing ? "border-primary text-primary" : "bg-gradient-primary"}
//                   >
//                     <UserPlus className="h-4 w-4 mr-1" />
//                     {post.user.isFollowing ? 'Following' : 'Follow'}
//                   </Button>
//                 </div>
//               </CardHeader>
//
//               <CardContent className="space-y-4">
//                 {/* Fashion Image */}
//                 <div className="relative rounded-lg overflow-hidden shadow-soft">
//                   <img src={post.image} alt={post.fashionTag} className="aspect-[4/5] w-full object-cover" style={{ minHeight: 200, maxHeight: 400 }} />
//                   <Badge className="absolute top-3 left-3 bg-[#b8c6b8] text-[#7c5c3e] font-[\'Playfair Display\',serif] text-base shadow-lg">
//                     {post.fashionTag}
//                   </Badge>
//                 </div>
//
//                 {/* Post Description */}
//                 <div className="space-y-2">
//                   <p className="text-foreground font-body leading-relaxed">{post.description}</p>
//                   <div className="flex flex-wrap gap-2">
//                     {post.hashtags.map((tag, index) => (
//                       <span key={index} className="text-secondary font-body text-sm hover:text-secondary-light transition-colors cursor-pointer">
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//
//                 {/* Interaction Buttons */}
//                 <div className="flex items-center justify-between pt-2 border-t border-border">
//                   <div className="flex items-center gap-6">
//                     <Button
//                       variant="ghost"
//                       size="sm"
//                       onClick={() => handleLike(post.id)}
//                       className="text-muted-foreground hover:text-destructive transition-colors group"
//                     >
//                       <Heart className="h-5 w-5 mr-2 group-hover:fill-current" />
//                       <span className="font-body">{post.likes}</span>
//                     </Button>
//                     <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-secondary transition-colors">
//                       <MessageCircle className="h-5 w-5 mr-2" />
//                       <span className="font-body">{post.comments}</span>
//                     </Button>
//                     <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary transition-colors">
//                       <Share2 className="h-5 w-5 mr-2" />
//                       <span className="font-body">{post.shares}</span>
//                     </Button>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//
//         {/* Right Section - Sidebar Widgets */}
//         <div className="col-span-4 space-y-6">
//           {/* Trending Styles */}
//           <Card className="shadow-warm border-border">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 font-heading text-lg">
//                 <TrendingUp className="h-5 w-5 text-secondary" />
//                 Trending Styles
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 {trendingStyles.map((style) => (
//                   <div key={style.id} className="flex items-center justify-between p-2 bg-accent/50 rounded-lg border border-border/50">
//                     <span className="text-sm font-body text-foreground">{style.name}</span>
//                     <Badge className="bg-success text-success-foreground text-xs font-body">
//                       {style.trend}
//                     </Badge>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Top Users This Week */}
//           <Card className="shadow-warm border-border">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 font-heading text-lg">
//                 <Crown className="h-5 w-5 text-warning" />
//                 Top Users This Week
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 {topUsers.map((user, index) => (
//                   <div key={user.id} className="flex items-center gap-3 p-2 bg-accent/50 rounded-lg border border-border/50">
//                     <div className="flex items-center gap-2">
//                       <span className="text-sm font-bold text-primary font-body">#{index + 1}</span>
//                       <Avatar className="h-8 w-8 ring-1 ring-tertiary/30">
//                         <AvatarImage src={user.avatar} alt={user.name} />
//                         <AvatarFallback className="bg-gradient-tertiary text-tertiary-foreground font-accent text-xs">
//                           {user.name.charAt(0)}
//                         </AvatarFallback>
//                       </Avatar>
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-sm font-body text-foreground">{user.name}</p>
//                       <p className="text-xs text-muted-foreground font-body">{user.points} points</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Gamification Rewards */}
//           <Card className="shadow-warm border-border">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 font-heading text-lg">
//                 <Trophy className="h-5 w-5 text-tertiary" />
//                 Gamification Rewards
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 <div className="p-3 bg-gradient-elegant rounded-lg border border-tertiary/20">
//                   <div className="flex items-center gap-2 mb-2">
//                     <Award className="h-4 w-4 text-secondary" />
//                     <span className="text-sm font-semibold font-body text-foreground">Trendsetter Badge</span>
//                   </div>
//                   <p className="text-xs text-muted-foreground font-body">Complete 5 outfit posts this week</p>
//                   <div className="mt-2 w-full bg-muted rounded-full h-2">
//                     <div className="bg-gradient-secondary h-2 rounded-full" style={{ width: '80%' }}></div>
//                   </div>
//                 </div>
//                 <div className="p-3 bg-gradient-earth rounded-lg border border-primary/20">
//                   <div className="flex items-center gap-2 mb-2">
//                     <Sparkles className="h-4 w-4 text-primary" />
//                     <span className="text-sm font-semibold font-body text-foreground">Fashion Rewards</span>
//                   </div>
//                   <p className="text-xs text-muted-foreground font-body">Earn points for style inspiration</p>
//                   <Badge className="mt-2 bg-primary text-primary-foreground text-xs font-body">Level 12</Badge>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Unlock Your Style AI */}
//           <Card className="shadow-warm border-border bg-gradient-forest">
//             <CardContent className="p-6 text-center">
//               <div className="space-y-4">
//                 <div className="w-12 h-12 bg-secondary-foreground/20 rounded-full flex items-center justify-center mx-auto">
//                   <Sparkles className="h-6 w-6 text-secondary-foreground" />
//                 </div>
//                 <div>
//                   <h3 className="font-heading font-semibold text-secondary-foreground mb-2">Unlock Your Style AI</h3>
//                   <p className="text-sm text-secondary-foreground/80 font-body">Get personalized outfit recommendations</p>
//                 </div>
//                 <Button className="w-full bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90">
//                   Subscribe Now
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//
//           {/* Admin Review Dashboard */}
//           <Card className="shadow-warm border-border">
//             <CardHeader className="pb-3">
//               <CardTitle className="flex items-center gap-2 font-heading text-lg">
//                 <Users className="h-5 w-5 text-primary" />
//                 Admin Review Dashboard
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ScrollArea className="h-64">
//                 <div className="space-y-3">
//                   {adminReviews.map((review) => (
//                     <div key={review.id} className="flex items-start gap-3 p-3 bg-accent/50 rounded-lg border border-border/50">
//                       {getStatusIcon(review.status)}
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 mb-1">
//                           <span className="text-sm font-semibold font-body text-foreground">{review.user}</span>
//                           <Badge className={`text-xs ${getStatusColor(review.status)} font-body`}>
//                             {review.status}
//                           </Badge>
//                         </div>
//                         <p className="text-xs text-muted-foreground font-body mb-1">{review.action}</p>
//                         <p className="text-xs text-muted-foreground font-body">{review.timestamp}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </ScrollArea>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//
//       {/* Footer */}
//       <footer className="mt-16 border-t border-border bg-card">
//         <div className="max-w-7xl mx-auto px-6 py-8">
//           <div className="flex items-center justify-center gap-8">
//             <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
//               Community
//             </a>
//             <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
//               Discover
//             </a>
//             <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
//               Legal
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };
//
// export default FashionSocialFeed;
import { useState, useRef, useEffect } from "react";
import { Heart, MessageCircle, Share2, UserPlus, Sparkles, TrendingUp, Trophy, Crown, Award, Users, CheckCircle, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


interface FashionPost {
    id: string;
    user: {
        name: string;
        avatar: string;
        isFollowing: boolean;
    };
    image: string;
    description: string;
    hashtags: string[];
    likes: number;
    comments: number;
    shares: number;
    fashionTag: string;
    timestamp: string;
}

interface TrendingStyle {
    id: string;
    name: string;
    trend: string;
}

interface TopUser {
    id: string;
    name: string;
    avatar: string;
    points: number;
}

interface AdminReview {
    id: string;
    user: string;
    action: string;
    status: 'approved' | 'rejected' | 'pending';
    timestamp: string;
}

const FashionSocialFeed = () => {
    const [posts, setPosts] = useState<FashionPost[]>([
        {
            id: '1',
            user: { name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: false },
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
            description: 'Embracing the Parisian chic aesthetic with this timeless trench coat. Perfect for those autumn transitions when style meets functionality.',
            hashtags: ['#ParisianChic', '#TrenchCoat', '#StyleInspo', '#FashionDaily'],
            likes: 234,
            comments: 18,
            shares: 12,
            fashionTag: 'Classic Beige Trench Coat',
            timestamp: '2 hours ago'
        },
        {
            id: '2',
            user: { name: 'Lucas Rivera', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: true },
            image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
            description: 'Bold patterns and vibrant colors are making a statement this season. This piece perfectly captures the modern streetwear revolution.',
            hashtags: ['#StreetStyle', '#BoldPatterns', '#ModernFashion', '#ColorPop'],
            likes: 189,
            comments: 25,
            shares: 8,
            fashionTag: 'Vibrant Pattern Streetwear',
            timestamp: '4 hours ago'
        },
        {
            id: '3',
            user: { name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=40&h=40&q=80', isFollowing: false },
            image: 'https://images.unsplash.com/photo-1469398715555-76331f5c1c86?auto=format&fit=crop&w=400&q=80',
            description: 'Sustainable fashion meets bohemian elegance. This flowing dress showcases how eco-conscious choices can be absolutely stunning.',
            hashtags: ['#SustainableFashion', '#BohoStyle', '#EcoChic', '#NaturalFabrics'],
            likes: 312,
            comments: 31,
            shares: 19,
            fashionTag: 'Bohemian Summer Dress',
            timestamp: '6 hours ago'
        }
    ]);

    const trendingStyles: TrendingStyle[] = [
        { id: '1', name: 'Oversized Blazers', trend: '+15%' },
        { id: '2', name: 'Vintage Denim', trend: '+23%' },
        { id: '3', name: 'Statement Earrings', trend: '+8%' },
        { id: '4', name: 'Midi Skirts', trend: '+12%' },
        { id: '5', name: 'Chunky Sneakers', trend: '+18%' }
    ];

    const topUsers: TopUser[] = [
        { id: '1', name: 'Fashion_Queen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=32&h=32&q=80', points: 2840 },
        { id: '2', name: 'Style_Sensei', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=32&h=32&q=80', points: 2650 },
        { id: '3', name: 'Trendy_Soul', avatar: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=facearea&w=32&h=32&q=80', points: 2400 },
        { id: '4', name: 'Chic_Explorer', avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=32&h=32&q=80', points: 2180 }
    ];

    const adminReviews: AdminReview[] = [
        { id: '1', user: 'Sarah_M', action: 'Posted outfit photo', status: 'approved', timestamp: '5 min ago' },
        { id: '2', user: 'Mike_D', action: 'Shared styling tip', status: 'approved', timestamp: '12 min ago' },
        { id: '3', user: 'Anna_K', action: 'Posted brand review', status: 'pending', timestamp: '18 min ago' },
        { id: '4', user: 'Tom_R', action: 'Uploaded lookbook', status: 'rejected', timestamp: '25 min ago' }
    ];

    // Create Post form state
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newImage, setNewImage] = useState<string | null>(null);
    const [newImageFile, setNewImageFile] = useState<File | null>(null);

    // API base URL for posting
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    // Fetch posts from backend on mount and populate feed
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const token = localStorage.getItem('token');
                const resp = await fetch(`${baseUrl}/api/glamstream`, {
                    method: 'GET',
                    headers: {
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                        'Cache-Control': 'no-cache',
                        Pragma: 'no-cache',
                    },
                });
                if (!resp.ok) throw new Error(`Failed to fetch posts: ${resp.status}`);
                const payload = await resp.json();
                const items = Array.isArray(payload?.data) ? payload.data : [];
                const mapped: FashionPost[] = items.map((it: any) => ({
                    id: String(it?._id ?? Date.now()),
                    user: {
                        name: it?.postedBy || 'Unknown',
                        avatar: '',
                        isFollowing: false,
                    },
                    image: it?.picture || '',
                    description: it?.text || '',
                    hashtags: [],
                    likes: 0,
                    comments: 0,
                    shares: 0,
                    fashionTag: it?.userType || 'Gleam',
                    timestamp: it?.createdAt ? new Date(it.createdAt).toLocaleString() : 'Just now',
                }));
                if (mapped.length) {
                    setPosts(mapped);
                }
            } catch (err) {
                console.warn('Failed to load glamstream posts', err);
            }
        };

        fetchPosts();
    }, [baseUrl]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setNewImage(url);
            setNewImageFile(file);
        }
    };

    const handleCreatePost = async (e: React.FormEvent) => {
        e.preventDefault();
        const title = newTitle.trim() || 'New Fashion Post';

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('You are not logged in. Please log in to submit a request.');
            }

            const formData = new FormData();
            formData.append('text', title);
            if (newImageFile) {
                formData.append('picture', newImageFile);
            }

            const response = await fetch(`${baseUrl}/api/glamstream`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Cache-Control': 'no-cache',
                    Pragma: 'no-cache',
                },
                body: formData,
            });

            if (!response.ok) {
                const msg = await response.text();
                throw new Error(msg || 'Failed to create post');
            }

            // Optionally use server response to update UI
            let created: any = null;
            try { created = await response.json(); } catch {}

            const id = (created?.id ?? Date.now()).toString();
            const imageUrl = created?.imageUrl || newImage || 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80';

            const newPost: FashionPost = {
                id,
                user: {
                    name: 'You',
                    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=facearea&w=40&h=40&q=80',
                    isFollowing: true,
                },
                image: imageUrl,
                description: title,
                hashtags: [],
                likes: 0,
                comments: 0,
                shares: 0,
                fashionTag: title,
                timestamp: 'Just now',
            };

            setPosts([newPost, ...posts]);

            // reset and close
            setNewTitle('');
            setNewImage(null);
            setNewImageFile(null);
            setShowCreateForm(false);
        } catch (err: any) {
            console.error('Create post failed:', err);
            alert(err?.message || 'Failed to submit. Please try again.');
        }
    };

    const handleLike = (postId: string) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, likes: post.likes + 1 }
                : post
        ));
    };

    const handleFollow = (postId: string) => {
        setPosts(posts.map(post =>
            post.id === postId
                ? { ...post, user: { ...post.user, isFollowing: !post.user.isFollowing } }
                : post
        ));
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved': return <CheckCircle className="h-4 w-4 text-success" />;
            case 'rejected': return <X className="h-4 w-4 text-destructive" />;
            default: return <Users className="h-4 w-4 text-warning" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-success text-success-foreground';
            case 'rejected': return 'bg-destructive text-destructive-foreground';
            default: return 'bg-warning text-warning-foreground';
        }
    };

    return (
        <div className="min-h-screen relative font-[\'Playfair Display\',serif] bg-background">
            {/* Blurred Unsplash background */}
            <div className="absolute inset-0 -z-10">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80" alt="Fashion BG" className="w-full h-full object-cover blur-2xl brightness-90" />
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
            <div className="max-w-7xl mx-auto pt-24 p-6 grid grid-cols-12 gap-8">
                {/* Left Section - Fashion Posts Feed */}
                <div className="col-span-8 space-y-6">
                    {posts.map((post) => (
                        <Card key={post.id} className="shadow-warm border-border bg-card hover:shadow-medium transition-all duration-300">
                            <CardHeader className="pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-12 w-12 ring-2 ring-tertiary/30">
                                            <AvatarImage src={post.user.avatar} alt={post.user.name} />
                                            <AvatarFallback className="bg-gradient-earth text-primary-foreground font-accent">
                                                {post.user.name.charAt(0)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <h3 className="font-heading font-semibold text-foreground">{post.user.name}</h3>
                                            <p className="text-xs text-muted-foreground font-body">{post.timestamp}</p>
                                        </div>
                                    </div>
                                    <Button
                                        variant={post.user.isFollowing ? "outline" : "default"}
                                        size="sm"
                                        onClick={() => handleFollow(post.id)}
                                        className={post.user.isFollowing ? "border-primary text-primary" : "bg-gradient-primary"}
                                    >
                                        <UserPlus className="h-4 w-4 mr-1" />
                                        {post.user.isFollowing ? 'Following' : 'Follow'}
                                    </Button>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                {/* Fashion Image */}
                                <div className="relative rounded-lg overflow-hidden shadow-soft">
                                    <img src={post.image} alt={post.fashionTag} className="aspect-[4/5] w-full object-cover" style={{ minHeight: 200, maxHeight: 400 }} />
                                    <Badge className="absolute top-3 left-3 bg-[#b8c6b8] text-[#7c5c3e] font-[\'Playfair Display\',serif] text-base shadow-lg">
                                        {post.fashionTag}
                                    </Badge>
                                </div>

                                {/* Post Description */}
                                <div className="space-y-2">
                                    <p className="text-foreground font-body leading-relaxed">{post.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {post.hashtags.map((tag, index) => (
                                            <span key={index} className="text-secondary font-body text-sm hover:text-secondary-light transition-colors cursor-pointer">
                        {tag}
                      </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Interaction Buttons */}
                                <div className="flex items-center justify-between pt-2 border-t border-border">
                                    <div className="flex items-center gap-6">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleLike(post.id)}
                                            className="text-muted-foreground hover:text-destructive transition-colors group"
                                        >
                                            <Heart className="h-5 w-5 mr-2 group-hover:fill-current" />
                                            <span className="font-body">{post.likes}</span>
                                        </Button>
                                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-secondary transition-colors">
                                            <MessageCircle className="h-5 w-5 mr-2" />
                                            <span className="font-body">{post.comments}</span>
                                        </Button>
                                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary transition-colors">
                                            <Share2 className="h-5 w-5 mr-2" />
                                            <span className="font-body">{post.shares}</span>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Right Section - Sidebar Widgets */}
                <div className="col-span-4 space-y-6">
                    {/* Create Post Button (upper right of sidebar) */}
                    <div className="flex justify-end">
                        <Button
                            onClick={() => setShowCreateForm(true)}
                            className="bg-blue-600 text-white hover:bg-blue-700 shadow-lg"
                        >
                            + Create Post
                        </Button>

                    </div>
                    {/* Trending Styles */}
                    <Card className="shadow-warm border-border">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                <TrendingUp className="h-5 w-5 text-secondary" />
                                Trending Styles
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {trendingStyles.map((style) => (
                                    <div key={style.id} className="flex items-center justify-between p-2 bg-accent/50 rounded-lg border border-border/50">
                                        <span className="text-sm font-body text-foreground">{style.name}</span>
                                        <Badge className="bg-success text-success-foreground text-xs font-body">
                                            {style.trend}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Top Users This Week */}
                    <Card className="shadow-warm border-border">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                <Crown className="h-5 w-5 text-warning" />
                                Top Users This Week
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {topUsers.map((user, index) => (
                                    <div key={user.id} className="flex items-center gap-3 p-2 bg-accent/50 rounded-lg border border-border/50">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-primary font-body">#{index + 1}</span>
                                            <Avatar className="h-8 w-8 ring-1 ring-tertiary/30">
                                                <AvatarImage src={user.avatar} alt={user.name} />
                                                <AvatarFallback className="bg-gradient-tertiary text-tertiary-foreground font-accent text-xs">
                                                    {user.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-body text-foreground">{user.name}</p>
                                            <p className="text-xs text-muted-foreground font-body">{user.points} points</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Gamification Rewards */}
                    <Card className="shadow-warm border-border">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                <Trophy className="h-5 w-5 text-tertiary" />
                                Gamification Rewards
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="p-3 bg-gradient-elegant rounded-lg border border-tertiary/20">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Award className="h-4 w-4 text-secondary" />
                                        <span className="text-sm font-semibold font-body text-foreground">Trendsetter Badge</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground font-body">Complete 5 outfit posts this week</p>
                                    <div className="mt-2 w-full bg-muted rounded-full h-2">
                                        <div className="bg-gradient-secondary h-2 rounded-full" style={{ width: '80%' }}></div>
                                    </div>
                                </div>
                                <div className="p-3 bg-gradient-earth rounded-lg border border-primary/20">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Sparkles className="h-4 w-4 text-primary" />
                                        <span className="text-sm font-semibold font-body text-foreground">Fashion Rewards</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground font-body">Earn points for style inspiration</p>
                                    <Badge className="mt-2 bg-primary text-primary-foreground text-xs font-body">Level 12</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Unlock Your Style AI */}
                    <Card className="shadow-warm border-border bg-gradient-forest">
                        <CardContent className="p-6 text-center">
                            <div className="space-y-4">
                                <div className="w-12 h-12 bg-secondary-foreground/20 rounded-full flex items-center justify-center mx-auto">
                                    <Sparkles className="h-6 w-6 text-secondary-foreground" />
                                </div>
                                <div>
                                    <h3 className="font-heading font-semibold text-secondary-foreground mb-2">Unlock Your Style AI</h3>
                                    <p className="text-sm text-secondary-foreground/80 font-body">Get personalized outfit recommendations</p>
                                </div>
                                <Button className="w-full bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90">
                                    Subscribe Now
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Admin Review Dashboard */}
                    <Card className="shadow-warm border-border">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 font-heading text-lg">
                                <Users className="h-5 w-5 text-primary" />
                                Admin Review Dashboard
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-64">
                                <div className="space-y-3">
                                    {adminReviews.map((review) => (
                                        <div key={review.id} className="flex items-start gap-3 p-3 bg-accent/50 rounded-lg border border-border/50">
                                            {getStatusIcon(review.status)}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-sm font-semibold font-body text-foreground">{review.user}</span>
                                                    <Badge className={`text-xs ${getStatusColor(review.status)} font-body`}>
                                                        {review.status}
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-muted-foreground font-body mb-1">{review.action}</p>
                                                <p className="text-xs text-muted-foreground font-body">{review.timestamp}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Create Post Modal */}
            <AnimatePresence>
                {showCreateForm && (
                    <motion.div
                        className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            className="w-full max-w-md"
                        >
                            <Card className="border-border shadow-warm bg-card">
                                <CardHeader className="pb-2">
                                    <CardTitle className="font-heading text-lg text-foreground">Create New Post</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form className="space-y-4" onSubmit={handleCreatePost}>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground">Title</label>
                                            <input
                                                type="text"
                                                value={newTitle}
                                                onChange={(e) => setNewTitle(e.target.value)}
                                                placeholder="Add a catchy title..."
                                                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/50"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground">Picture</label>
                                            <input type="file" accept="image/*" onChange={handleImageChange} className="w-full text-sm" />
                                            {newImage && (
                                                <div className="mt-2 rounded-md overflow-hidden border border-border">
                                                    <img src={newImage} alt="Preview" className="w-full max-h-64 object-cover" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex justify-end gap-2 pt-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="border-border text-foreground"
                                                onClick={() => setShowCreateForm(false)}
                                            >
                                                Cancel
                                            </Button>
                                            <Button type="submit" className="bg-blue-400">Submit</Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="mt-16 border-t border-border bg-card">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center justify-center gap-8">
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
                            Community
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
                            Discover
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
                            Legal
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default FashionSocialFeed;
