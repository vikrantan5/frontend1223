import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Upload, User, Settings, LogOut, Play, Square, Check, X, Eye, Users, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";


const Index = () => {
  const { toast } = useToast();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [requestStatus, setRequestStatus] = useState("Pending Review");
  const [showProfile, setShowProfile] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  // API base URL
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  // Form state
  const [streamTitle, setStreamTitle] = useState("");
  const [purpose, setPurpose] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("");

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setSelectedFiles(prev => [...prev, ...files].slice(0, 3));
  };

    const handleSubmitRequest = async () => {
        // Prevent multiple submissions
        if (isSubmitting) return;

        try {
            // Set loading state
            setIsSubmitting(true);

            // Basic validation
            if (!streamTitle || !purpose || !description || !date || !time || !duration) {
                toast({
                    title: "Missing information",
                    description: "Please fill in all fields before submitting.",
                    variant: "destructive",
                });
                return;
            }

            const formData = new FormData();
            formData.append('streamTitle', streamTitle);
            formData.append('purpose', purpose);
            formData.append('description', description);
            formData.append('date', date);
            formData.append('time', time);
            formData.append('duration', duration);

            selectedFiles.forEach((file) => {
                formData.append('files', file);
            });

            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('You are not logged in. Please log in to submit a request.');
            }

            const response = await fetch(`${baseUrl}/api/designer-request`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Cache-Control': 'no-cache',
                    Pragma: 'no-cache',
                },
                body: formData,
            });

            if (!response.ok) {
                const errorText = await response.text().catch(() => '');
                throw new Error(errorText || `Request failed with status ${response.status}`);
            }

            toast({
                title: "Request Submitted",
                description: "Your live stream participation request has been submitted for review.",
            });

            setRequestStatus("Submitted");
            // Reset form
            setStreamTitle("");
            setPurpose("");
            setDescription("");
            setDate("");
            setTime("");
            setDuration("");
            setSelectedFiles([]);

        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : "An error occurred while submitting your request.";
            toast({
                title: "Submission failed",
                description: errorMessage,
                variant: "destructive",
            });
        } finally {
            // Always reset loading state
            setIsSubmitting(false);
        }
    };
  const handleApproveRequest = (requestId: string) => {
    toast({
      title: "Request Approved",
      description: `Stream request ${requestId} has been approved.`,
    });
  };

  return (
    <div className="min-h-screen relative">
      {/* Blurred Fashion BG */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80&fit=crop"
          alt="Blurred fashion background"
          className="w-full h-full object-cover blur-sm brightness-100 opacity-90"
        />
        <div className="absolute inset-0 bg-[#f5ecd7]/50 backdrop-blur-sm" />
      </div>
      {/* Navigation Bar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-[#f5ecd7]/80 backdrop-blur-md border-b border-[#a68b6b]/40 sticky top-0 z-20">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#a68b6b] rounded-full flex items-center justify-center">
            <Star className="w-4 h-4 text-white" />
          </div>
          <h1 className="heading-fashion text-2xl font-bold text-[#4b3f2a]">Prestige Mentor</h1>
        </div>
        <div className="relative" ref={profileRef}>
          <Button
            variant="ghost"
            className="w-10 h-10 rounded-full bg-[#a68b6b]/80 hover:bg-[#a68b6b] text-white font-bold transition flex items-center justify-center"
            onClick={() => setShowProfile(!showProfile)}
            style={{zIndex: 30}}
          >
            <User className="w-5 h-5" />
          </Button>
          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 bg-[#f5ecd7] border border-[#a68b6b]/40 rounded-xl shadow-lg z-50">
              <div className="flex flex-col py-2">
                <div className="flex items-center gap-2 px-4 py-2">
                  <Settings className="h-4 w-4 text-[#a68b6b]" />
                  <span className="font-bold text-[#a68b6b]">Profile</span>
                </div>
                <button className="px-4 py-2 text-left text-[#a68b6b] hover:bg-[#e5d3b3]/40 hover:text-[#4b3f2a] font-bold transition rounded-b-xl" onClick={() => { setShowProfile(false); navigate('/login'); }}>
                  <LogOut className="h-4 w-4 inline mr-2" />Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="container mx-auto px-8 py-12 space-y-12">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="heading-fashion text-5xl lg:text-6xl leading-tight text-[#4b3f2a] font-bold">
              Elevate Your Vision:<br />
              <span className="text-[#228b22]">Request Live Stream</span><br />
              Participation
            </h1>
            <p className="text-fashion text-lg text-[#4b3f2a] max-w-lg">
              Connect with a global audience. Submit your request for live stream collaboration to showcase your latest collections, share brand insights, and engage with fashion enthusiasts.
            </p>
          </div>
          
          <div className="relative">
            <div className="card-fashion p-2 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&crop=center"
                alt="Fashion mentor teaching design techniques"
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Designer's Request Form */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="card-fashion">
              <CardHeader>
                <CardTitle className="heading-fashion text-2xl text-[#4b3f2a]">Designer's Request Form</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#4b3f2a]">Stream Title</label>
                    <Input 
                      placeholder="e.g., Spring/Summer 2025 Collection Launch"
                      className="bg-input/50 border-border/70"
                      value={streamTitle}
                      onChange={(e) => setStreamTitle(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#4b3f2a]">Purpose</label>
                    <Select value={purpose} onValueChange={setPurpose}>
                      <SelectTrigger className="bg-input/50 border-border/70">
                        <SelectValue placeholder="Select purpose" />
                      </SelectTrigger>
                      <SelectContent className="card-fashion">
                        <SelectItem value="Ramp-walk Showcase">Ramp-walk Showcase</SelectItem>
                        <SelectItem value="Product Launch">Product Launch</SelectItem>
                        <SelectItem value="Styling Tips">Styling Tips</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#4b3f2a]">Description</label>
                  <Textarea 
                    placeholder="Provide a detailed overview of your live stream's content and objectives..."
                    className="bg-input/50 border-border/70 min-h-32"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#4b3f2a]">Date (IST)</label>
                    <div className="relative">
                      <Input 
                        type="date"
                        className="bg-input/50 border-border/70"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                      <Calendar className="absolute right-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#4b3f2a]">Time (IST)</label>
                    <div className="relative">
                      <Input 
                        type="time"
                        className="bg-input/50 border-border/70"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                      />
                      <Clock className="absolute right-3 top-3 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#4b3f2a]">Duration (minutes)</label>
                    <Input 
                      type="number"
                      placeholder="60"
                      className="bg-input/50 border-border/70"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-[#4b3f2a]">Upload Supporting Materials (Max 3)</label>
                  <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center bg-input/20">
                    <Upload className="mx-auto w-12 h-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-2">Drag & drop files here, or click to upload</p>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="hidden" 
                      id="file-upload"
                    />
                    <Button 
                      variant="outline" 
                      onClick={() => document.getElementById('file-upload')?.click()}
                      className="btn-fashion-outline"
                    >
                      Browse Files
                    </Button>
                  </div>
                  {selectedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedFiles.map((file, index) => (
                        <Badge key={index} variant="secondary" className="bg-secondary text-secondary-foreground">
                          {file.name}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tagged Products */}
                <div className="space-y-4">
                  <label className="text-sm font-medium text-[#4b3f2a]">Tagged Products</label>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="card-fashion p-2">
                      <img 
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop&crop=center"
                        alt="Fashion mentor with luxury accessories"
                        className="w-full h-24 object-cover rounded"
                      />
                    </div>
                    <div className="card-fashion p-2">
                      <img 
                        src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=200&h=200&fit=crop&crop=center"
                        alt="Fashion design mentorship session"
                        className="w-full h-24 object-cover rounded"
                      />
                    </div>
                    <div className="card-fashion p-2">
                      <img 
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop&crop=center"
                        alt="Fashion mentor reviewing collections"
                        className="w-full h-24 object-cover rounded"
                      />
                    </div>
                  </div>
                </div>

                  <Button
                      onClick={handleSubmitRequest}
                      disabled={isSubmitting}
                      className="w-full py-6 text-lg rounded-full font-bold bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                      {isSubmitting ? (
                          <>
                              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                              Submitting Request...
                          </>
                      ) : (
                          "Submit Request for Review"
                      )}
                  </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Side Panels */}
          <div className="space-y-6">
            {/* Admin Panel */}
            <Card className="card-fashion">
              <CardHeader>
                <CardTitle className="heading-fashion text-lg text-[#4b3f2a] flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Admin Panel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium text-sm">Designer</p>
                      <p className="text-xs text-muted-foreground">Summer Collection</p>
                      <p className="text-xs text-accent">Aug 15, 2024</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleApproveRequest('REQ001')} className="bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] rounded-full font-bold transition">
                        <Check className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="destructive" className="rounded-full font-bold">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium text-sm">Marcus</p>
                      <p className="text-xs text-muted-foreground">Autumn Line Debut</p>
                      <p className="text-xs text-accent">Aug 20, 2024</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleApproveRequest('REQ002')} className="bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] rounded-full font-bold transition">
                        <Check className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="destructive" className="rounded-full font-bold">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Supervisor Panel */}
            <Card className="card-fashion">
              <CardHeader>
                <CardTitle className="heading-fashion text-lg text-[#4b3f2a] flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Supervisor Panel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-4 bg-gradient-primary rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-medium text-[#4b3f2a]">Winter Gala</p>
                        <p className="text-sm opacity-90 text-[#4b3f2a]">Sneak Peek</p>
                        <p className="text-xs opacity-75 text-[#4b3f2a]">Jul 30, 2024 at 14:00 IST</p>
                      </div>
                      <Button size="sm" className="bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] rounded-full font-bold transition">
                        Join Stream
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-primary rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-[#4b3f2a]">Avant-Garde</p>
                        <p className="text-sm opacity-90 text-[#4b3f2a]">Collection Talk</p>
                        <p className="text-xs opacity-75 text-[#4b3f2a]">Jul 25, 2024 at 16:00 IST</p>
                      </div>
                      <Button size="sm" className="bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] rounded-full font-bold transition">
                        End Stream
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Status & Dashboard Cards */}
        <section className="grid md:grid-cols-3 gap-6">
          <Card className="card-fashion">
            <CardHeader className="pb-3">
              <CardTitle className="heading-fashion text-lg text-[#4b3f2a]">Your Request Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Request ID:</span>
                <span className="text-sm font-medium">REQ-2024-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge className="bg-[#228b22]/80 text-white font-bold rounded-full">{requestStatus}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Submitted on:</span>
                <span className="text-sm font-medium">July 18, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Expected Approval:</span>
                <span className="text-sm font-medium">Within 3 business days</span>
              </div>
            </CardContent>
          </Card>

          <Card className="card-fashion">
            <CardHeader className="pb-3">
              <CardTitle className="heading-fashion text-lg text-[#4b3f2a] flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Admin Dashboard Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Pending Requests:</span>
                <span className="text-lg font-bold text-[#228b22]">7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Upcoming Streams (7 days):</span>
                <span className="text-lg font-bold text-[#228b22]">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Approval Rate (30 days):</span>
                <span className="text-lg font-bold text-[#228b22]">85%</span>
              </div>
              <Button variant="outline" className="w-full mt-4 rounded-full font-bold border-[#228b22] text-[#228b22] bg-[#f5ecd7] hover:bg-[#228b22] hover:text-white transition">
                View All Stats
              </Button>
            </CardContent>
          </Card>

          <Card className="card-fashion">
            <CardHeader className="pb-3">
              <CardTitle className="heading-fashion text-lg text-[#4b3f2a] flex items-center gap-2">
                <Users className="w-5 h-5" />
                Supervisor Quick Access
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Assigned Streams Today:</span>
                <span className="text-lg font-bold text-[#228b22]">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Current Active Stream:</span>
                <span className="text-sm font-medium">Summer Fashion Talk</span>
              </div>
              <Button className="w-full mt-4 flex items-center gap-2 rounded-full font-bold bg-[#228b22] text-white hover:bg-[#4b3f2a] hover:text-[#f5ecd7] transition">
                <Play className="w-4 h-4" />
                Join Active Stream
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="mt-16 py-8 bg-[#f5ecd7]/80 backdrop-blur-md rounded-lg border border-[#a68b6b]/40">
          <div className="flex justify-between items-center px-8">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-[#a68b6b] rounded-full flex items-center justify-center">
                <Star className="w-3 h-3 text-white" />
              </div>
              <span className="heading-fashion text-lg text-[#4b3f2a] font-bold">Prestige Mentor</span>
            </div>
            
            <div className="flex space-x-6 text-sm text-[#4b3f2a]">
              <a href="#" className="hover:text-[#228b22] transition-colors">Platform</a>
              <a href="#" className="hover:text-[#228b22] transition-colors">Resources</a>
              <a href="#" className="hover:text-[#228b22] transition-colors">Legal</a>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="text-[#4b3f2a] hover:text-[#228b22] transition-colors">
                <Users className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#4b3f2a] hover:text-[#228b22] transition-colors">
                <TrendingUp className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#4b3f2a] hover:text-[#228b22] transition-colors">
                <Play className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;