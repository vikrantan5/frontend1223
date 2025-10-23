import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, Star, Upload, Video, MessageCircle, User, LogOut, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

const MentorMeeting = () => {
  const [selectedMentor, setSelectedMentor] = useState(0);
  const [meetingType, setMeetingType] = useState('video');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  const mentors = [
    {
      id: 1,
      name: "Elara Vance",
      specialization: "Haute Couture Design",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop&crop=face",
      selected: true
    },
    {
      id: 2,
      name: "Julian Thorne",
      specialization: "Sustainable Fashion Innovation",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Seraphina Bleu",
      specialization: "Luxury Brand Strategy",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Marcus Aurelius",
      specialization: "Digital Fashion & 3D Design",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    }
  ];

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
  ];

  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen relative">
      {/* Blurred Fashion BG */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80&fit=crop"
          alt="Blurred fashion background"
          className="w-full h-full object-cover blur-md brightness-95 opacity-80"
        />
        <div className="absolute inset-0 bg-[#f5ecd7]/60 backdrop-blur-sm" />
      </div>
      {/* Navigation */}
  <nav className="bg-[#f5ecd7]/80 backdrop-blur-md border-b border-[#a68b6b]/40 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-serif text-2xl font-bold text-[#4b3f2a]">
              ✧ Prestige Mentor
            </div>
            <div className="relative" ref={profileRef}>
              <Button
                variant="ghost"
                className="flex items-center gap-2 rounded-full px-2 py-1 bg-[#a68b6b]/80 hover:bg-[#a68b6b] text-white font-bold transition"
                onClick={() => setShowProfile(!showProfile)}
                style={{zIndex: 30}}
              >
                <User className="h-5 w-5" />
                <ChevronDown className="h-4 w-4" />
              </Button>
              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-[#f5ecd7] border border-[#a68b6b]/40 rounded-xl shadow-lg z-50">
                  <div className="flex flex-col py-2">
                    <div className="flex items-center gap-2 px-4 py-2">
                      <User className="h-4 w-4 text-[#a68b6b]" />
                      <span className="font-bold text-[#a68b6b]">Your Profile</span>
                    </div>
                    <button className="px-4 py-2 text-left text-[#a68b6b] hover:bg-[#c7e5c1]/40 hover:text-[#228b22] font-bold transition rounded-b-xl" onClick={() => { setShowProfile(false); navigate('/login'); }}>
                      <LogOut className="h-4 w-4 inline mr-2" />Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
  <section className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-[#4b3f2a] leading-tight drop-shadow-lg">
                Elevate Your Vision: Connect with Elite Fashion Mentors
              </h1>
              <p className="text-lg text-[#4b3f2a] leading-relaxed drop-shadow">
                Access unparalleled guidance from industry leaders. Our platform seamlessly connects designers with top fashion experts for personalized consultation and career advancement.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop"
                alt="Fashion mentor in modern office"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </section>

        {/* Select Your Mentor */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-[#4b3f2a] mb-8 drop-shadow">Select Your Mentor</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mentors.map((mentor, index) => (
              <Card
                key={mentor.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-elegant ${
                  selectedMentor === index ? 'ring-2 ring-[#a68b6b] bg-[#f5ecd7]' : ''
                } drop-shadow-lg`}
                onClick={() => setSelectedMentor(index)}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="relative">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#4b3f2a] drop-shadow">{mentor.name}</h3>
                    <p className="text-sm text-[#4b3f2a] mb-2 drop-shadow">{mentor.specialization}</p>
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <span className="text-sm font-medium">{mentor.rating}</span>
                    </div>
                  </div>
                    <Button
                      className={`w-full rounded-full font-bold ${selectedMentor === index ? 'bg-[#a68b6b] text-white drop-shadow-lg' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow'}`}
                      variant={selectedMentor === index ? 'default' : 'outline'}
                    >
                      {selectedMentor === index ? 'Selected' : 'Select Mentor'}
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Meeting Setup */}
            <section>
              <h2 className="font-serif text-2xl font-bold text-[#4b3f2a] mb-6 drop-shadow">Meeting Setup</h2>
              
              {/* Meeting Type */}
              <Card className="mb-6 bg-[#f5ecd7]/90 backdrop-blur-md border-0">
                <CardHeader>
                  <CardTitle className="text-lg text-[#4b3f2a] drop-shadow">Meeting Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant={meetingType === 'chat' ? 'default' : 'outline'}
                      className={`h-20 flex-col gap-2 rounded-full font-bold ${meetingType === 'chat' ? 'bg-[#a68b6b] text-white drop-shadow-lg' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow'}`}
                      onClick={() => setMeetingType('chat')}
                    >
                      <MessageCircle className="h-6 w-6" />
                      <div className="text-center">
                        <div className="font-medium">Chat Consultation</div>
                        <div className="text-xs opacity-75">AI monitored</div>
                      </div>
                    </Button>
                    <Button
                      variant={meetingType === 'video' ? 'default' : 'outline'}
                      className={`h-20 flex-col gap-2 rounded-full font-bold ${meetingType === 'video' ? 'bg-[#a68b6b] text-white drop-shadow-lg' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow'}`}
                      onClick={() => setMeetingType('video')}
                    >
                      <Video className="h-6 w-6" />
                      <div className="text-center">
                        <div className="font-medium">Video Consultation</div>
                        <div className="text-xs opacity-75">Supervisor monitored</div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Availability Calendar */}
              <Card className="bg-[#f5ecd7]/90 backdrop-blur-md border-0">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-[#4b3f2a] drop-shadow">
                    <CalendarDays className="h-5 w-5 text-[#4b3f2a] drop-shadow" />
                    Availability (IST)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Calendar */}
                    <div>
                      <h4 className="font-medium mb-3 text-[#4b3f2a] drop-shadow">September 2025</h4>
                      <div className="grid grid-cols-7 gap-2 text-center text-sm">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                          <div key={day} className="font-medium text-muted-foreground p-2">
                            {day}
                          </div>
                        ))}
                        {calendarDays.map(day => (
                          <Button
                            key={day}
                            variant={selectedDate === day.toString() ? 'default' : 'ghost'}
                            className={`h-10 w-10 p-0 rounded-full font-bold ${selectedDate === day.toString() ? 'bg-[#a68b6b] text-white drop-shadow-lg' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow'}`}
                            onClick={() => setSelectedDate(day.toString())}
                          >
                            {day}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2 text-[#4b3f2a] drop-shadow">
                        <Clock className="h-4 w-4 text-[#4b3f2a] drop-shadow" />
                        Select a Time Slot
                      </h4>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map(time => (
                          <Button
                            key={time}
                            variant={selectedTime === time ? 'default' : 'outline'}
                            size="sm"
                            className={`rounded-full font-bold ${selectedTime === time ? 'bg-[#a68b6b] text-white drop-shadow-lg' : 'border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow'}`}
                            onClick={() => setSelectedTime(time)}
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Upload Materials */}
            <section>
              <Card className="bg-[#f5ecd7]/90 backdrop-blur-md border-0">
                <CardHeader>
                  <CardTitle className="text-lg text-[#4b3f2a] drop-shadow">Upload Materials (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-[#a68b6b] rounded-lg p-8 text-center hover:border-[#a68b6b]/80 transition-colors drop-shadow">
                    <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag & drop files here or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Max 10MB • JPG, PNG, PDF
                    </p>
                  </div>
                  
                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div className="bg-[#e5d3b3]/50 rounded-lg p-4 text-center drop-shadow">
                        <img
                          src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200&h=150&fit=crop"
                          alt="Mood board"
                          className="w-full h-20 object-cover rounded mb-2"
                        />
                        <p className="text-xs text-muted-foreground">Mood board.jpg</p>
                      </div>
                      <div className="bg-[#e5d3b3]/50 rounded-lg p-4 text-center drop-shadow">
                        <img
                          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=150&fit=crop"
                          alt="Sketches"
                          className="w-full h-20 object-cover rounded mb-2"
                        />
                        <p className="text-xs text-muted-foreground">Sketches.pdf</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="h-fit bg-[#f5ecd7]/90 backdrop-blur-md border-0">
              <CardHeader>
                <CardTitle className="text-lg text-[#4b3f2a] drop-shadow">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Mentor:</span>
                    <span className="text-sm font-medium">{mentors[selectedMentor]?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Meeting Type:</span>
                    <span className="text-sm font-medium capitalize">{meetingType} Consultation</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Date & Time:</span>
                    <span className="text-sm font-medium">
                      {selectedDate ? `Sep ${selectedDate}, 2025` : 'Not selected'}
                      {selectedTime && ` at ${selectedTime}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Uploaded Materials:</span>
                    <span className="text-sm font-medium">{uploadedFiles.length} file(s)</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-medium text-[#4b3f2a]">Your Request Status</span>
                    <Badge variant="secondary" className="bg-[#a68b6b]/10 text-[#a68b6b] font-bold drop-shadow">
                      Pending
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button variant="outline" className="w-full rounded-full font-bold border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow" disabled>
                    Join Meeting
                  </Button>
                  <Button className="w-full rounded-full font-bold bg-[#a68b6b] text-white hover:bg-[#e5d3b3] hover:text-[#a68b6b] drop-shadow-lg">
                    Confirm & Pay
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Supervisor Panel */}
            <Card className="mt-6 border-dashed bg-[#f5ecd7]/90 backdrop-blur-md border-0">
              <CardHeader>
                <CardTitle className="text-sm text-[#4b3f2a] drop-shadow">Supervisor Dashboard</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs text-muted-foreground space-y-2">
                  <div>• Live Sessions: 3 active</div>
                  <div>• Pending Approvals: 5</div>
                </div>
                <Button variant="outline" size="sm" className="w-full text-xs rounded-full font-bold border-[#a68b6b] text-[#a68b6b] bg-[#f5ecd7] hover:bg-[#a68b6b] hover:text-white drop-shadow">
                  Monitor Sessions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
  <footer className="bg-[#a68b6b]/20 backdrop-blur-md border-t border-[#a68b6b]/40 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="font-serif text-xl font-bold text-[#4b3f2a] mb-4 md:mb-0">
              ✧ Prestige Mentor
            </div>
            <div className="flex items-center gap-6 text-sm text-[#4b3f2a]">
              <a href="#" className="hover:text-[#a68b6b]">Platform</a>
              <a href="#" className="hover:text-[#a68b6b]">Resources</a>
              <a href="#" className="hover:text-[#a68b6b]">Legal</a>
            </div>
          </div>
          <div className="border-t border-border mt-6 pt-6 text-center">
            <p className="text-xs text-[#4b3f2a]">
              © 2024 Prestige Mentor. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MentorMeeting;