import { useState } from "react";
import { TrendingUp, Download, Eye, Heart, Share2, DollarSign, Users, BarChart3, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
const analyticsImage = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80";
const designUploadImage = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80";

const TrendReportPage = () => {
  const [reportType, setReportType] = useState("");

  const mockDesigns = [
    { id: 1, name: "Sustainable Summer Dress", sales: 1250, likes: 3400, image: designUploadImage },
    { id: 2, name: "Urban Streetwear Set", sales: 980, likes: 2890, image: designUploadImage },
    { id: 3, name: "Minimalist Evening Gown", sales: 750, likes: 4200, image: designUploadImage },
    { id: 4, name: "Vintage Denim Jacket", sales: 1100, likes: 2100, image: designUploadImage },
  ];

  const mockReports = [
    { id: 1, name: "Q4 Sales Trend Report", type: "Sales", status: "Published", date: "2024-01-15" },
    { id: 2, name: "Social Engagement Analysis", type: "Reaction", status: "Draft", date: "2024-01-10" },
    { id: 3, name: "Combined Fashion Insights", type: "Combined", status: "Published", date: "2024-01-05" },
  ];

  const handleGenerateReport = () => {
    console.log("Generating report:", reportType);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-fashion font-bold text-foreground mb-4 tracking-wide">
            AI Generated Trend Report
          </h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive analytics and insights for fashion trends and performance
          </p>
        </div>

        {/* Top Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="luxury-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Sales</p>
                  <p className="text-3xl font-fashion font-bold text-foreground">$1.2M</p>
                  <p className="text-sm text-accent flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +15.3% from last month
                  </p>
                </div>
                <div className="p-3 bg-accent/10 rounded-lg">
                  <DollarSign className="h-8 w-8 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="luxury-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Engagements</p>
                  <p className="text-3xl font-fashion font-bold text-foreground">850K</p>
                  <p className="text-sm text-accent flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +23.1% from last month
                  </p>
                </div>
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="luxury-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Report Count</p>
                  <p className="text-3xl font-fashion font-bold text-foreground">42</p>
                  <p className="text-sm text-accent flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +5 this month
                  </p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generate Report Section */}
        <Card className="luxury-card mb-12">
          <CardHeader>
            <CardTitle className="fashion-heading text-2xl">Generate New Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="fashion-input">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales-Based Trend Report</SelectItem>
                    <SelectItem value="reaction">Reaction-Based Trend Report</SelectItem>
                    <SelectItem value="combined">Combined Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleGenerateReport}
                className="elegant-button"
                disabled={!reportType}
              >
                <Plus className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Insights */}
          <div className="space-y-8">
            {/* Top-Selling Designs */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-xl">Top-Selling Designs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDesigns.map((design, index) => (
                    <div key={design.id} className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg">
                      <div className="text-lg font-bold text-muted-foreground">#{index + 1}</div>
                      <img
                        src={design.image}
                        alt={design.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-card-foreground">{design.name}</p>
                        <p className="text-sm text-muted-foreground">{design.sales} sales</p>
                      </div>
                      <Badge variant="secondary">${(design.sales * 89).toLocaleString()}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Most Liked Designs */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-xl">Most Liked Designs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDesigns.sort((a, b) => b.likes - a.likes).map((design, index) => (
                    <div key={design.id} className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg">
                      <div className="text-lg font-bold text-muted-foreground">#{index + 1}</div>
                      <img
                        src={design.image}
                        alt={design.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-card-foreground">{design.name}</p>
                        <p className="text-sm text-muted-foreground flex items-center">
                          <Heart className="h-3 w-3 mr-1" />
                          {design.likes.toLocaleString()} likes
                        </p>
                      </div>
                      <Progress value={(design.likes / 5000) * 100} className="w-20" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Analytics */}
          <div className="space-y-8">
            {/* Seasonal Sales Overview */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-xl">Seasonal Sales Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted/30 rounded-lg flex items-center justify-center mb-4">
                  <img
                    src={analyticsImage}
                    alt="Sales analytics"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-fashion font-bold text-foreground">Spring</p>
                    <p className="text-muted-foreground">$340K</p>
                  </div>
                  <div>
                    <p className="text-2xl font-fashion font-bold text-foreground">Summer</p>
                    <p className="text-muted-foreground">$580K</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Engagement Distribution */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="fashion-heading text-xl">Engagement Type Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center text-card-foreground">
                      <Heart className="h-4 w-4 mr-2 text-red-500" />
                      Likes
                    </span>
                    <span className="font-medium">45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="flex items-center text-card-foreground">
                      <Share2 className="h-4 w-4 mr-2 text-blue-500" />
                      Shares
                    </span>
                    <span className="font-medium">30%</span>
                  </div>
                  <Progress value={30} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="flex items-center text-card-foreground">
                      <Eye className="h-4 w-4 mr-2 text-green-500" />
                      Views
                    </span>
                    <span className="font-medium">25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Report Management */}
        <Card className="luxury-card mt-12">
          <CardHeader>
            <CardTitle className="fashion-heading text-2xl">Report Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium text-card-foreground">{report.name}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <Badge variant={report.type === "Sales" ? "default" : report.type === "Reaction" ? "secondary" : "outline"}>
                        {report.type}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{report.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={report.status === "Published" ? "default" : "secondary"}>
                      {report.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Public Trending Designs */}
        <Card className="luxury-card mt-12">
          <CardHeader>
            <CardTitle className="fashion-heading text-2xl">Public Trending Designs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockDesigns.map((design) => (
                <div key={design.id} className="group">
                  <div className="relative aspect-square bg-muted rounded-lg overflow-hidden mb-3">
                    <img
                      src={design.image}
                      alt={design.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button variant="secondary" size="sm">
                        <Share2 className="h-4 w-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                  <h3 className="font-medium text-card-foreground">{design.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center mt-1">
                    <Heart className="h-3 w-3 mr-1" />
                    {design.likes.toLocaleString()} likes
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TrendReportPage;