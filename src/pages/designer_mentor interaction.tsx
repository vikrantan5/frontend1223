import { useState, useRef } from "react";
import { Send, Upload, Video, VideoOff, Shield, AlertTriangle, CheckCircle, Clock, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";


interface Message {
  id: string;
  sender: 'Designer' | 'Mentor' | 'Supervisor';
  content: string;
  timestamp: string;
}

interface DesignFile {
  id: string;
  name: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  uploadedBy: string;
  timestamp: string;
}

interface MentorGalleryItem {
  id: string;
  title: string;
  category: string;
  status: 'Approved' | 'Pending';
  image: string;
}

const DesignerMentorPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'Mentor', content: 'Welcome! I\'m excited to review your designs today.', timestamp: '10:30 AM' },
    { id: '2', sender: 'Designer', content: 'Thank you! I\'ve uploaded my latest collection sketches.', timestamp: '10:32 AM' },
    { id: '3', sender: 'Supervisor', content: 'Session is now being monitored for compliance.', timestamp: '10:33 AM' }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [videoTime, setVideoTime] = useState('00:15:30');
  
  const designFiles: DesignFile[] = [
    { id: '1', name: 'AutumnCollection_Sketches.pdf', status: 'Approved', uploadedBy: 'Designer', timestamp: '2 hours ago' },
    { id: '2', name: 'Fabric_Palette_Inspirations.jpg', status: 'Pending', uploadedBy: 'Designer', timestamp: '1 hour ago' },
    { id: '3', name: 'WinterCollection_Moodboard.png', status: 'Rejected', uploadedBy: 'Designer', timestamp: '30 min ago' }
  ];

  const mentorGallery: MentorGalleryItem[] = [
  { id: '1', title: 'Avant Garde Silhouettes', category: 'Modern', status: 'Approved', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=300&q=80' },
  { id: '2', title: 'Eco-Chic Design Principles', category: 'Search', status: 'Approved', image: 'https://images.unsplash.com/photo-1469398715555-76331f5c1c86?auto=format&fit=crop&w=300&q=80' },
  { id: '3', title: 'Streetwear Manufacturing', category: 'Luxury', status: 'Pending', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=300&q=80' },
  { id: '4', title: 'Digital Print Innovation', category: 'Sustainable', status: 'Approved', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80' }
  ];

  const policyViolations = [
    { id: '1', message: 'Personal contact information detected in chat', severity: 'high' },
  ];

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        sender: 'Designer',
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'Pending': return <Clock className="h-4 w-4 text-warning" />;
      case 'Rejected': return <X className="h-4 w-4 text-destructive" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-success text-success-foreground';
      case 'Pending': return 'bg-warning text-warning-foreground';
      case 'Rejected': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Designer': return 'bg-primary text-primary-foreground';
      case 'Mentor': return 'bg-secondary text-secondary-foreground';
      case 'Supervisor': return 'bg-tertiary text-tertiary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen relative font-[\'Playfair Display\',serif] bg-background">
      {/* Blurred Unsplash background */}
      <div className="absolute inset-0 -z-10">
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80" alt="Fashion BG" className="w-full h-full object-cover blur-2xl brightness-90" />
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
        {/* Left Panel - Real-time Chat */}
        <div className="col-span-4">
          <Card className="h-full flex flex-col shadow-medium border-border">
            <CardHeader className="bg-gradient-elegant rounded-t-lg">
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Real-time Chat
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
              <div className="p-4 border-t border-border">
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

        {/* Middle Panel - Design Assets & Gallery */}
        <div className="col-span-4 space-y-6">
          {/* Recent File Uploads */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Recent File Uploads
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {designFiles.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-accent/30 rounded-lg border border-border/50">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.uploadedBy} • {file.timestamp}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(file.status)}
                      <Badge className={`text-xs ${getStatusColor(file.status)}`}>
                        {file.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-gradient-secondary" variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Upload New Design
              </Button>
            </CardContent>
          </Card>

          {/* Mentor Gallery */}
          <Card className="shadow-medium border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Mentor Gallery</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {mentorGallery.map((item) => (
                  <div key={item.id} className="bg-accent/30 rounded-lg p-3 border border-border/50 hover:shadow-soft transition-all">
                    <div className="aspect-video bg-muted rounded-md mb-2"></div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-foreground truncate">{item.title}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{item.category}</span>
                        <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Collaboration & Oversight */}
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
                  {policyViolations.map((violation) => (
                    <div key={violation.id} className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <p className="text-sm text-destructive">{violation.message}</p>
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

export default DesignerMentorPage;