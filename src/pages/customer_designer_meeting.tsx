import React, { useState } from 'react';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Clock, MapPin, User, Video, MessageCircle, Check, X, Clock3, MoreHorizontal, Instagram, Twitter, Linkedin, Dribbble } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(15);
  const [meetingType, setMeetingType] = useState('');
  const [currentView, setCurrentView] = useState<'customer' | 'designer' | 'supervisor'>('customer');
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  const meetings = [
    { name: 'Isabella Rossi', type: 'Video Consultation', time: '10:00 AM IST', image: 'https://source.unsplash.com/400x400/?fashion,designer,woman' },
    { name: 'Liam Chen', type: 'Chat Consultation', time: '2:00 PM IST', image: 'https://source.unsplash.com/400x400/?fashion,designer,man' },
    { name: 'Sophia Rodriguez', type: 'Video Consultation', time: '4:30 PM IST', image: 'https://source.unsplash.com/400x400/?fashion,designer,latina' },
    { name: 'Noah Kim', type: 'In-person Fitting', time: '6:00 PM IST', image: 'https://source.unsplash.com/400x400/?fashion,designer,asian' },
  ];

  const bookingRequests = [
    { 
      name: 'Ava Sharma', 
      type: 'Video consultation', 
      status: 'pending', 
      note: 'Seeking advice on bridal wear trends and fabric selection for a modern ceremony.',
      image: 'https://source.unsplash.com/400x400/?fashion,model,indian'
    },
    { 
      name: 'Ethan Davis', 
      type: 'Chat consultation', 
      status: 'pending', 
      note: 'Interested in bespoke suit design for a gala event. Focusing on sustainable fabrics.',
      image: 'https://source.unsplash.com/400x400/?fashion,model,man'
    },
    { 
      name: 'Mia Wong', 
      type: 'In-person consultation', 
      status: 'accepted', 
      note: 'Finalizing details for a custom evening dress. Interested in unique textures.',
      image: 'https://source.unsplash.com/400x400/?fashion,model,asian'
    },
    { 
      name: 'Oliver Bell', 
      type: 'Video consultation', 
      status: 'declined', 
      note: 'Initial discussion about a capsule collection focused on minimalist designs.',
      image: 'https://source.unsplash.com/400x400/?fashion,model,british'
    },
    { 
      name: 'Chloe Green', 
      type: 'Chat consultation', 
      status: 'pending', 
      note: 'Passionate about eco-friendly fashion. Seeking consultation regarding modular designs.',
      image: 'https://source.unsplash.com/400x400/?fashion,model,eco'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <Check className="w-4 h-4 text-success" />;
      case 'declined': return <X className="w-4 h-4 text-destructive" />;
      case 'pending': return <Clock3 className="w-4 h-4 text-warning" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      accepted: 'bg-success/10 text-success hover:bg-success/20',
      declined: 'bg-destructive/10 text-destructive hover:bg-destructive/20',
      pending: 'bg-warning/10 text-warning hover:bg-warning/20'
    };
    
    return (
      <Badge className={`${variants[status as keyof typeof variants]} border-0 font-medium`}>
        {getStatusIcon(status)}
        <span className="ml-1 capitalize">{status}</span>
      </Badge>
    );
  };

  return (
  <div className="min-h-screen relative overflow-hidden">
    {/* Blurred Fashion Background */}
    <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80" alt="Fashion runway background" className="absolute inset-0 w-full h-full object-cover opacity-50 blur-lg z-0" />
    <div className="absolute inset-0 bg-gradient-to-br from-[#f5ecd7cc] via-[#e5d3b3cc] to-[#a68b6bcc] mix-blend-multiply z-0" />
      {/* Header */}
  <header className="bg-[#f5ecd7]/80 backdrop-blur-sm border-b border-[#a68b6b]/40 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-[#a68b6b]">VastraVerse Consult</h1>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Button 
                variant={currentView === 'customer' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setCurrentView('customer')}
                className={`rounded-full font-bold ${currentView === 'customer' ? 'bg-[#a68b6b] text-white' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7]'}`}
              >
                Customer
              </Button>
              <Button 
                variant={currentView === 'designer' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setCurrentView('designer')}
                className={`rounded-full font-bold ${currentView === 'designer' ? 'bg-[#a68b6b] text-white' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7]'}`}
              >
                Designer
              </Button>
              <Button 
                variant={currentView === 'supervisor' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setCurrentView('supervisor')}
                className={`rounded-full font-bold ${currentView === 'supervisor' ? 'bg-[#a68b6b] text-white' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7]'}`}
              >
                Supervisor
              </Button>
            </div>
            <div className="relative" ref={profileRef}>
              <button className="flex items-center gap-2 rounded-full px-2 py-1 bg-[#a68b6b]/80 hover:bg-[#a68b6b] text-white font-bold transition" onClick={() => setProfileOpen((open) => !open)}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=400&q=80" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <ChevronDown className="w-4 h-4" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#f5ecd7] border border-[#a68b6b]/40 rounded-xl shadow-lg z-50">
                  <div className="flex flex-col py-2">
                    <div className="flex items-center gap-2 px-4 py-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=400&q=80" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <span className="font-bold text-[#a68b6b]">John Doe</span>
                    </div>
                    <button className="px-4 py-2 text-left text-[#a68b6b] hover:bg-[#c7e5c1]/40 hover:text-[#228b22] font-bold transition rounded-b-xl" onClick={() => { setProfileOpen(false); navigate('/login'); }}>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Customer View */}
        {currentView === 'customer' && (
          <>
            {/* Book a Consultation Section */}
            <section className="mb-12">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-serif font-bold text-primary mb-4">Book a Consultation</h2>
                <p className="text-muted-foreground text-lg">Welcome back, Customer ID: <span className="font-medium text-primary">HS-CUST-12345</span></p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  {/* Designer Profile */}
                  <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="relative">
                          <img 
                            src="https://source.unsplash.com/400x400/?fashion,designer,woman,portrait" 
                            alt="Isabelle Dubois"
                            className="w-24 h-24 rounded-xl object-cover shadow-soft"
                          />
                          <div className="absolute -bottom-2 -right-2 bg-success rounded-full p-1">
                            <div className="w-3 h-3 bg-card rounded-full"></div>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-serif font-semibold text-[#a68b6b] mb-1">Isabelle Dubois</h3>
                          <p className="text-[#a68b6b] font-medium mb-2">Haute Couture Gowns</p>
                          <div className="flex mb-3">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="w-4 h-4 bg-[#a68b6b] rounded-sm mr-1"></div>
                            ))}
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            "Isabelle Dubois is renowned for her ethereal designs and impeccable craftsmanship. Her studio blends traditional artistry 
                            with modern silhouettes, creating timeless pieces that capture the essence of individual elegance."
                          </p>
                          <Button variant="outline" size="sm" className="mt-4 rounded-full font-bold border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Meeting Selection */}
                  <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="font-serif text-xl text-primary">Select Meeting Type</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Select value={meetingType} onValueChange={setMeetingType}>
                        <SelectTrigger className="rounded-xl border-[#a68b6b]/50">
                          <SelectValue placeholder="Choose consultation type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="chat">
                            <div className="flex items-center gap-2">
                              <MessageCircle className="w-4 h-4" />
                              Chat Consultation
                            </div>
                          </SelectItem>
                          <SelectItem value="video">
                            <div className="flex items-center gap-2">
                              <Video className="w-4 h-4" />
                              Video Consultation
                            </div>
                          </SelectItem>
                          <SelectItem value="person">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              In-Person Meeting
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>

                  {/* Calendar */}
                  <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="font-serif text-xl text-primary">Select Date and Time (IST)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium text-[#a68b6b]">October 2024</h4>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" className="rounded-full">
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="rounded-full">
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 gap-2 text-center">
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <div key={day} className="text-sm font-medium text-muted-foreground py-2">{day}</div>
                          ))}
                          {Array.from({ length: 31 }, (_, i) => i + 1).map(date => (
                            <button 
                              key={date}
                              onClick={() => setSelectedDate(date)}
                              className={`p-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                selectedDate === date 
                                  ? 'bg-[#a68b6b] text-white shadow-soft' 
                                  : 'hover:bg-[#c7e5c1]/60 text-[#a68b6b]'
                              }`}
                            >
                              {date}
                            </button>
                          ))}
                        </div>
                        <div className="mt-4">
                          <p className="text-sm text-muted-foreground mb-2">Available Time Slots</p>
                          <div className="grid grid-cols-3 gap-2">
                            {['10:00 AM', '2:00 PM', '4:30 PM', '6:00 PM'].map(time => (
                              <Button key={time} variant="outline" size="sm" className="rounded-xl border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white font-bold">
                                <Clock className="w-3 h-3 mr-1" />
                                {time}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Booking Summary */}
                <div className="space-y-6">
                  <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="font-serif text-xl text-primary">Booking Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Designer</span>
                          <span className="font-medium">Isabelle Dubois</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Meeting Type</span>
                          <span className="font-medium">{meetingType || 'Not selected'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date & Time</span>
                          <span className="font-medium">Oct {selectedDate}, 2024</span>
                        </div>
                        <div className="border-t pt-3">
                          <div className="flex justify-between text-lg font-semibold">
                            <span>Fee</span>
                            <span className="text-primary">$50.00</span>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full rounded-xl bg-[#a68b6b] text-white font-bold py-3 shadow-soft hover:bg-[#228b22] hover:text-white transition-all duration-300">
                        Confirm & Pay
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="font-serif text-lg text-primary">Request Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-[#c7e5c1]/30 rounded-xl">
                          <Clock3 className="w-5 h-5 text-[#228b22]" />
                          <span className="font-medium text-[#228b22]">Pending</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-[#a68b6b]/10 rounded-xl">
                          <Clock3 className="w-5 h-5 text-[#a68b6b]" />
                          <span className="text-[#a68b6b]">Waiting for Approval</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* Upcoming Meetings */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-serif font-bold text-primary">Upcoming Meetings</h2>
                <p className="text-muted-foreground">October 2024</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {meetings.map((meeting, index) => (
                  <Card key={index} className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm hover:shadow-soft transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="text-center space-y-4">
                        <div className="relative mx-auto w-16 h-16">
                          <img 
                            src={meeting.image} 
                            alt={meeting.name}
                            className="w-full h-full rounded-full object-cover shadow-soft group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div>
                          <h3 className="font-serif font-semibold text-[#a68b6b] mb-1">{meeting.name}</h3>
                          <p className="text-sm text-[#a68b6b] mb-2">{meeting.type}</p>
                          <p className="text-sm font-medium text-[#a68b6b]">{meeting.time}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1 rounded-full bg-[#a68b6b] text-white font-bold hover:bg-[#e5d3b3] hover:text-[#a68b6b]">
                            Join
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 rounded-full border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#e5d3b3] hover:text-[#a68b6b] font-bold">
                            Complete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Designer View */}
        {currentView === 'designer' && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">Booking Requests</h2>
            
            <div className="space-y-4">
              {bookingRequests.map((request, index) => (
                <Card key={index} className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <img 
                        src={request.image} 
                        alt={request.name}
                        className="w-20 h-20 rounded-xl object-cover shadow-soft"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-serif font-semibold text-[#a68b6b] mb-1">{request.name}</h3>
                            <p className="text-[#a68b6b] capitalize">{request.type}</p>
                          </div>
                          {getStatusBadge(request.status)}
                        </div>
                        <p className="text-muted-foreground mb-4 leading-relaxed">{request.note}</p>
                        <div className="flex gap-2">
                          {request.status === 'pending' && (
                            <>
                              <Button size="sm" className="rounded-full bg-[#a68b6b] text-white font-bold hover:bg-[#e5d3b3] hover:text-[#a68b6b]">
                                <Check className="w-4 h-4 mr-1" />
                                Accept
                              </Button>
                              <Button size="sm" variant="destructive" className="rounded-full font-bold">
                                <X className="w-4 h-4 mr-1" />
                                Decline
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-full border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#e5d3b3] hover:text-[#a68b6b] font-bold">
                                <Clock className="w-4 h-4 mr-1" />
                                Suggest Time
                              </Button>
                            </>
                          )}
                          <Button size="sm" variant="ghost" className="rounded-full ml-auto font-bold text-[#a68b6b]">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Supervisor View */}
        {currentView === 'supervisor' && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">Supervisor Panel</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-primary">Scheduled Sessions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {meetings.slice(0, 3).map((meeting, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-[#c7e5c1]/30 rounded-xl">
                      <div>
                        <p className="font-medium text-primary">{meeting.name}</p>
                        <p className="text-sm text-muted-foreground">{meeting.time}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="rounded-full border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#e5d3b3] hover:text-[#a68b6b] font-bold">
                          Join
                        </Button>
                        <Button size="sm" className="rounded-full bg-[#a68b6b] text-white font-bold hover:bg-[#e5d3b3] hover:text-[#a68b6b]">
                          Monitor
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-elegant border-0 bg-[#f5ecd7]/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-primary">Pending Approvals</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {bookingRequests.filter(req => req.status === 'pending').map((request, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-[#a68b6b]/10 rounded-xl">
                      <div>
                        <p className="font-medium text-primary">{request.name}</p>
                        <p className="text-sm text-muted-foreground">{request.type}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="rounded-full bg-[#228b22] text-white font-bold hover:bg-[#a68b6b]">
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="destructive" className="rounded-full font-bold">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
  <footer className="bg-[#a68b6b]/20 backdrop-blur-sm border-t border-[#a68b6b]/40 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Resources</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Legal</a>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10">
                <Dribbble className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;