import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Gift, 
  Video, 
  User, 
  Settings,
  Sparkles,
  Scan,
  Palette,
  TrendingUp,
  Heart,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import virtualTryoutImage from "@/assets/virtual-tryout.jpg";
import product1 from "@/assets/product-1.jpg";

const UserDashboard = () => {
  const [aiPrompt, setAiPrompt] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { title: "Dashboard", url: "/dashboard/user", icon: LayoutDashboard },
    { title: "Fashion Mall", url: " ", icon: ShoppingBag },
    { title: "VirtualTrialRoom", url: "/avatar-creation", icon: ShoppingBag },
    { title: "Make Your Outfit", url: "/search", icon: Gift },
    { title: "Style matching", url: "/stylematch", icon: Gift },
    { title: "Rampwalks", url: "/dashboard/user/rampwalks", icon: Video },
    { title: "Blog", url: "/blog", icon: User },
    { title: "Feedback", url: "/feedback", icon: Settings },
    { title: "Designer Consumer Interaction", url: "/designer-consumer-interaction", icon: ShoppingBag },
    { title: "Designer Mentor Interaction", url: "/designer-mentor-interaction", icon: ShoppingBag },
    { title: "Glamstream", url: "/gleamstream", icon: ShoppingBag },
    { title: "AI Runway", url: "/ai-runway", icon: ShoppingBag },
    { title: "AI Trend Report", url: "/ai-trendreport", icon: ShoppingBag },
    { title: "Gamification Hub", url: "/gamification-hub", icon: ShoppingBag },
    { title: "Livestreaming", url: "/livestreaming", icon: ShoppingBag },
    { title: "Customer Designer Meeting", url: "/customer-designer-meeting", icon: ShoppingBag },
    { title: "Mentor Meeting", url: "/mentor-meeting", icon: ShoppingBag },
    { title: "Designer Livestream Request", url: "/designer-livestream-request", icon: ShoppingBag },
  ];

  const AppSidebar = () => {
    const currentPath = location.pathname;

    const isActive = (path: string) => currentPath === path;
    const getNavCls = (path: string) =>
      isActive(path) ? "bg-sage/20 text-earth-brown border-r-2 border-earth-brown" : "hover:bg-muted/50";

    return (
      <Sidebar collapsible="icon">
        <SidebarContent className="bg-warm-beige/30">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-luxury-gold to-accent"></div>
              <span className="text-xl font-playfair font-bold text-primary">FashionForge</span>
            </Link>
          </div>

          <SidebarGroup>
            <SidebarGroupLabel className="text-earth-brown font-playfair">User Dashboard</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link to={item.url} className={`flex items-center space-x-3 ${getNavCls(item.url)}`}>
                        <item.icon className="h-5 w-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    );
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <main className="flex-1 overflow-auto">
          {/* Header */}
          <div className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-4">
                <SidebarTrigger />
                <h1 className="text-2xl font-playfair font-bold text-primary">Welcome back!</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ShoppingBag className="h-5 w-5" />
                </Button>
                <Link to="/login">
                  <Button variant="outline">Logout</Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-6 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Wishlist Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">24</div>
                  <p className="text-xs text-muted-foreground">+2 this week</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">8</div>
                  <p className="text-xs text-muted-foreground">+1 this month</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Designs Created</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">12</div>
                  <p className="text-xs text-muted-foreground">+3 this week</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Virtual Try-ons</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">45</div>
                  <p className="text-xs text-muted-foreground">+5 this week</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 3D Virtual Trial Room */}
              <Card className="card-luxury overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={virtualTryoutImage}
                    alt="Virtual Trial Room"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-sage/80 to-luxury-gold/80"></div>
                  <div className="absolute top-4 left-4">
                    <Scan className="w-8 h-8 text-white" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">3D Virtual Trial Room</CardTitle>
                  <CardDescription>
                    Try on any outfit virtually with our advanced 3D technology
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="btn-luxury w-full">
                    Start Virtual Trial
                    <Sparkles className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>

              {/* Text-to-Design AI */}
              <Card className="card-luxury">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl flex items-center">
                    <Palette className="w-6 h-6 mr-2 text-earth-brown" />
                    Text-to-Design AI
                  </CardTitle>
                  <CardDescription>
                    Describe your dream outfit and watch our AI bring it to life
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Describe your ideal outfit... e.g., 'A flowing sage green dress with golden accents for an autumn evening'"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="border-earth-brown/20 focus:border-luxury-gold"
                    rows={3}
                  />
                  <Button className="btn-gold w-full">
                    Generate Design
                    <Sparkles className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Personalized Recommendations */}
            <Card className="card-luxury">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center justify-between">
                  <div className="flex items-center">
                    <TrendingUp className="w-6 h-6 mr-2 text-earth-brown" />
                    Personalized for You
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription>
                  Curated collections based on your style preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="group cursor-pointer">
                      <div className="relative overflow-hidden rounded-lg">
                        <img
                          src={product1}
                          alt={`Recommended Item ${i}`}
                          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute top-2 right-2">
                          <Button size="icon" variant="ghost" className="bg-white/90 hover:bg-white">
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="pt-3">
                        <h4 className="font-medium text-primary">Autumn Collection Piece</h4>
                        <p className="text-sm text-muted-foreground">by Designer Name</p>
                        <p className="font-bold text-earth-brown">$299</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link to="/dashboard/user/mall">
                <Card className="card-luxury hover-lift cursor-pointer text-center p-6">
                  <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-earth-brown" />
                  <h3 className="font-medium">Browse Mall</h3>
                </Card>
              </Link>
              
              <Link to="/dashboard/user/offers">
                <Card className="card-luxury hover-lift cursor-pointer text-center p-6">
                  <Gift className="w-8 h-8 mx-auto mb-2 text-earth-brown" />
                  <h3 className="font-medium">Style Matching</h3>
                </Card>
              </Link>
              
              <Link to="/dashboard/user/rampwalks">
                <Card className="card-luxury hover-lift cursor-pointer text-center p-6">
                  <Video className="w-8 h-8 mx-auto mb-2 text-earth-brown" />
                  <h3 className="font-medium">Watch Shows</h3>
                </Card>
              </Link>
              
              <Link to="/dashboard/user/profile">
                <Card className="card-luxury hover-lift cursor-pointer text-center p-6">
                  <User className="w-8 h-8 mx-auto mb-2 text-earth-brown" />
                  <h3 className="font-medium">My Profile</h3>
                </Card>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default UserDashboard;