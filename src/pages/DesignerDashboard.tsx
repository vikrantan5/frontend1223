import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  LayoutDashboard, 
  Users, 
  Palette, 
  Network, 
  User, 
  Settings,
  Sparkles,
  TrendingUp,
  MessageSquare,
  Award,
  ChevronRight,
  Star,
  Phone,
  Mail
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
import designerImage from "@/assets/designer-1.jpg";

const DesignerDashboard = () => {
  const [networkingSearch, setNetworkingSearch] = useState("");
  const location = useLocation();

  const menuItems = [
    { title: "Dashboard", url: "/dashboard/designer", icon: LayoutDashboard },
    { title: "Mentor Directory", url: "/dashboard/designer/mentors", icon: Users },
    { title: "Text-to-Design", url: "/dashboard/designer/ai-design", icon: Palette },
    { title: "Networking", url: "/dashboard/designer/networking", icon: Network },
    { title: "Profile", url: "/dashboard/designer/profile", icon: User },
    { title: "Settings", url: "/dashboard/designer/settings", icon: Settings },
  ];

  const mentors = [
    {
      name: "Sarah Chen",
      specialty: "Sustainable Fashion",
      experience: "15+ years",
      rating: 4.9,
      image: designerImage,
      expertise: ["Eco-friendly Design", "Textile Innovation", "Brand Strategy"]
    },
    {
      name: "Marcus Thompson",
      specialty: "Luxury Couture",
      experience: "20+ years",
      rating: 5.0,
      image: designerImage,
      expertise: ["High Fashion", "Couture Techniques", "Fashion Week"]
    },
    {
      name: "Isabella Rodriguez",
      specialty: "Streetwear & Urban",
      experience: "8+ years",
      rating: 4.8,
      image: designerImage,
      expertise: ["Street Fashion", "Youth Culture", "Brand Building"]
    }
  ];

  const buddingDesigners = [
    {
      name: "Emma Wilson",
      location: "New York",
      specialization: "Evening Wear",
      portfolio: "12 designs",
      image: designerImage,
      skills: ["Sketching", "Draping", "CAD Design"]
    },
    {
      name: "David Kim",
      location: "Los Angeles",
      specialization: "Menswear",
      portfolio: "8 designs",
      image: designerImage,
      skills: ["Tailoring", "Pattern Making", "Illustration"]
    },
    {
      name: "Sophia Martinez",
      location: "Miami",
      specialization: "Swimwear",
      portfolio: "15 designs",
      image: designerImage,
      skills: ["Technical Design", "Fit", "Trend Analysis"]
    }
  ];

  const AppSidebar = () => {
    const currentPath = location.pathname;

    const isActive = (path: string) => currentPath === path;
    const getNavCls = (path: string) =>
      isActive(path) ? "bg-luxury-gold/20 text-earth-brown border-r-2 border-earth-brown" : "hover:bg-muted/50";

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
            <SidebarGroupLabel className="text-earth-brown font-playfair">Designer Studio</SidebarGroupLabel>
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
                <h1 className="text-2xl font-playfair font-bold text-primary">Designer Studio</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="bg-luxury-gold/10 text-earth-brown border-luxury-gold">
                  Pro Designer
                </Badge>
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
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">7</div>
                  <p className="text-xs text-muted-foreground">+2 this week</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Designs Created</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">34</div>
                  <p className="text-xs text-muted-foreground">+5 this month</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Connections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">89</div>
                  <p className="text-xs text-muted-foreground">+12 this week</p>
                </CardContent>
              </Card>
              
              <Card className="card-luxury">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Portfolio Views</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-playfair font-bold text-primary">1.2k</div>
                  <p className="text-xs text-muted-foreground">+200 this week</p>
                </CardContent>
              </Card>
            </div>

            {/* Mentor Directory */}
            <Card className="card-luxury">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="w-6 h-6 mr-2 text-earth-brown" />
                    Top Mentors Available
                  </div>
                  <Button variant="ghost" size="sm">
                    View All
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </CardTitle>
                <CardDescription>
                  Connect with industry experts and elevate your design skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {mentors.map((mentor, index) => (
                    <div key={index} className="group">
                      <Card className="card-luxury hover-lift">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 mb-4">
                            <img
                              src={mentor.image}
                              alt={mentor.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-playfair font-semibold text-lg text-primary">{mentor.name}</h3>
                              <p className="text-sm text-muted-foreground">{mentor.specialty}</p>
                              <div className="flex items-center mt-1">
                                <Star className="w-4 h-4 fill-luxury-gold text-luxury-gold mr-1" />
                                <span className="text-sm text-earth-brown font-medium">{mentor.rating}</span>
                                <span className="text-sm text-muted-foreground ml-1">({mentor.experience})</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <p className="text-sm font-medium text-primary">Expertise:</p>
                            <div className="flex flex-wrap gap-1">
                              {mentor.expertise.map((skill, skillIndex) => (
                                <Badge key={skillIndex} variant="secondary" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <Button size="sm" className="btn-luxury flex-1">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Connect
                            </Button>
                            <Button size="sm" variant="outline">
                              <Mail className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Text-to-Design Assistant */}
            <Card className="card-luxury">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center">
                  <Palette className="w-6 h-6 mr-2 text-earth-brown" />
                  AI Design Assistant
                </CardTitle>
                <CardDescription>
                  Get prompts and inspiration for your next design creation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium text-primary">Design Prompts</h3>
                    <div className="space-y-2">
                      <div className="p-3 rounded-lg bg-sage/10 border border-sage/20">
                        <p className="text-sm">"Create a minimalist evening gown inspired by Japanese aesthetics"</p>
                      </div>
                      <div className="p-3 rounded-lg bg-luxury-gold/10 border border-luxury-gold/20">
                        <p className="text-sm">"Design a sustainable streetwear collection using recycled materials"</p>
                      </div>
                      <div className="p-3 rounded-lg bg-earth-brown/10 border border-earth-brown/20">
                        <p className="text-sm">"Develop a bohemian-inspired accessories line for spring"</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium text-primary">Trending Styles</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 rounded border">
                        <span className="text-sm">Sustainable Fashion</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="flex items-center justify-between p-2 rounded border">
                        <span className="text-sm">Vintage Revival</span>
                        <TrendingUp className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="flex items-center justify-between p-2 rounded border">
                        <span className="text-sm">Tech-Wear</span>
                        <TrendingUp className="w-4 h-4 text-purple-500" />
                      </div>
                    </div>
                    <Button className="btn-gold w-full">
                      Generate New Prompt
                      <Sparkles className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Designer Networking */}
            <Card className="card-luxury">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center justify-between">
                  <div className="flex items-center">
                    <Network className="w-6 h-6 mr-2 text-earth-brown" />
                    Connect with Budding Designers
                  </div>
                  <Input
                    placeholder="Search designers..."
                    value={networkingSearch}
                    onChange={(e) => setNetworkingSearch(e.target.value)}
                    className="w-64"
                  />
                </CardTitle>
                <CardDescription>
                  Build your network and collaborate with emerging talent
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {buddingDesigners.map((designer, index) => (
                    <Card key={index} className="designer-card hover-lift">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4 mb-4">
                          <img
                            src={designer.image}
                            alt={designer.name}
                            className="w-14 h-14 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-playfair font-semibold text-primary">{designer.name}</h3>
                            <p className="text-sm text-muted-foreground">{designer.location}</p>
                            <p className="text-sm text-earth-brown font-medium">{designer.specialization}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Portfolio:</span>
                            <span className="text-primary font-medium">{designer.portfolio}</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {designer.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button className="btn-luxury w-full">
                          Connect
                          <Network className="ml-2 w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default DesignerDashboard;