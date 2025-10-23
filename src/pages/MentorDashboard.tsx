import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  TrendingUp,
  BookOpen,
  Radio,
  BarChart3,
  MessageSquare,
  Calendar,
  Bell,
  Settings,
  Sparkles,
  PanelLeftClose,
  PanelLeft,
  ChevronRight,
  Clock,
  Video,
  Lightbulb,
} from 'lucide-react';

// Mock data for upcoming sessions
const UPCOMING_SESSIONS = [
  {
    id: 1,
    title: 'UX Flow Review for Mobile App',
    designer: 'Sarah Mitchell',
    date: 'Tomorrow, 10:00 AM - 11:00 AM PDT',
    status: 'Scheduled',
    initials: 'SM',
    color: 'bg-blue-500',
  },
  {
    id: 2,
    title: 'Brand Identity Feedback Session',
    designer: 'James Chen',
    date: 'Today, 02:00 PM - 03:00 PM PDT',
    status: 'Scheduled',
    initials: 'JC',
    color: 'bg-purple-500',
  },
  {
    id: 3,
    title: 'Portfolio Critique & Career Advice',
    designer: 'Emma Rodriguez',
    date: 'Tomorrow, 04:00 PM - 05:00 PM PDT',
    status: 'Scheduled',
    initials: 'ER',
    color: 'bg-green-500',
  },
  {
    id: 4,
    title: 'Design System Alignment for New Project',
    designer: 'Michael Park',
    date: 'Friday, 11:00 AM - 12:00 PM PDT',
    status: 'Scheduled',
    initials: 'MP',
    color: 'bg-orange-500',
  },
  {
    id: 5,
    title: 'User Research Insights on Feature X',
    designer: 'Olivia Thompson',
    date: 'Monday, 09:00 AM - 10:00 AM PDT',
    status: 'Scheduled',
    initials: 'OT',
    color: 'bg-pink-500',
  },
];

const MentorDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationCount] = useState(5);

  const sidebarItems = [
    { icon: Users, label: 'Overview', link: '/mentor/overview' },
    { icon: Calendar, label: 'Mentor-Designer Sessions', link: '/mentor/sessions' },
    { icon: Radio, label: 'AI Runway Show', link: '/mentor/ai-runway' },
    { icon: BarChart3, label: 'AI Trend Reports', link: '/mentor/trend-reports' },
    { icon: BookOpen, label: 'Blogs', link: '/mentor/blogs' },
    { icon: Video, label: 'Live Streams', link: '/mentor/live-streams' },
    { icon: MessageSquare, label: 'Messages', link: '/mentor/messages' },
  ];

  const aiTools = [
    {
      title: 'AI Runway Show',
      description: 'Discover trending designs with AI-powered analysis.',
      icon: Radio,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      link: '/mentor/ai-runway',
    },
    {
      title: 'AI-Generated Trend Report',
      description: 'Access in-depth reports on emerging design trends.',
      icon: BarChart3,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      link: '/mentor/trend-reports',
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#faf8f5]">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-16'
        } bg-white border-r border-[#e8e3da] fixed h-full transition-all duration-300 ease-in-out z-20 flex flex-col shadow-sm`}
      >
        {/* Logo Section with Toggle */}
        <div className="p-4 border-b border-[#e8e3da]">
          <div className="flex items-center justify-between">
            {sidebarOpen ? (
              <>
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-6 h-6 text-[#c9a96e] flex-shrink-0" />
                  <div className="whitespace-nowrap">
                    <span className="text-lg font-bold text-gray-900">
                      FashionForge
                    </span>
                    <p className="text-xs text-gray-500">Mentor Portal</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                  aria-label="Collapse sidebar"
                >
                  <PanelLeftClose className="w-5 h-5 text-gray-600" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors mx-auto"
                aria-label="Expand sidebar"
              >
                <PanelLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          <div className="space-y-1">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  to={item.link}
                  className="flex items-center space-x-3 px-3 py-2.5 text-gray-700 hover:bg-[#f5f1eb] rounded-lg transition-all group relative"
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-5 h-5 text-gray-500 group-hover:text-[#c9a96e] flex-shrink-0" />
                  {sidebarOpen && (
                    <span className="text-sm font-medium truncate">{item.label}</span>
                  )}

                  {/* Tooltip for collapsed state */}
                  {!sidebarOpen && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                      {item.label}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Profile Section at Bottom */}
        <div className="p-4 border-t border-[#e8e3da]">
          {sidebarOpen ? (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
                  alt="Dr. Ava Sterling"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900 truncate">Dr. Ava Sterling</p>
                <p className="text-sm text-gray-600">Mentor</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
                  alt="Dr. Ava Sterling"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 ease-in-out`}>
        {/* Top Header */}
        <header className="bg-white border-b border-[#e8e3da] sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            {/* Left side - Navigation tabs */}
            <div className="flex items-center space-x-6">
              <Link to="/mentor/blog" className="text-sm font-medium text-gray-900 hover:text-[#c9a96e] transition-colors">
                Blog
              </Link>
              <Link to="/mentor/sessions" className="text-sm font-medium text-gray-900 hover:text-[#c9a96e] transition-colors">
                Meetings
              </Link>
              <Link to="/mentor/reports" className="text-sm font-medium text-gray-900 hover:text-[#c9a96e] transition-colors">
                Reports
              </Link>
            </div>

            {/* Right side - Actions */}
            <div className="flex items-center space-x-6">
              <button
                type="button"
                className="relative flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="View notifications"
              >
                <Bell className="w-5 h-5" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
                <span className="text-sm font-medium hidden md:inline">Notifications</span>
              </button>
              <button
                type="button"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Open settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
                  alt="Dr. Ava Sterling"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6 max-w-7xl mx-auto">
          {/* Welcome Banner */}
          <div className="relative bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl overflow-hidden mb-6 border border-[#e8e3da]">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a96e] rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
            </div>
            <div className="relative p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back,</h1>
              <p className="text-lg text-gray-600">
                Your expertise shapes the future, Dr. Ava Sterling.
              </p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Section - Upcoming Sessions */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-[#e8e3da] p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Upcoming Mentor-Designer Meetings
                </h2>

                <div className="space-y-4">
                  {UPCOMING_SESSIONS.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 border border-[#e8e3da] rounded-lg hover:border-[#c9a96e] hover:bg-[#faf8f5] transition-all group"
                    >
                      <div className="flex items-center space-x-4 flex-1">
                        {/* Designer Initials Circle */}
                        <div className={`w-12 h-12 rounded-full ${session.color} flex items-center justify-center text-white font-bold flex-shrink-0`}>
                          {session.initials}
                        </div>

                        {/* Session Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {session.title}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>{session.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-3 ml-4">
                        <span className="px-3 py-1 bg-[#f5f1eb] text-[#c9a96e] text-xs font-semibold rounded-full">
                          {session.status}
                        </span>
                        <button
                          type="button"
                          className="px-4 py-2 bg-[#c9a96e] text-white text-sm font-semibold rounded-lg hover:bg-[#b8956a] transition-colors"
                        >
                          Join
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explore Latest Blogs Section */}
              <div className="bg-white rounded-xl border border-[#e8e3da] p-6 mt-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Explore Latest Blogs
                </h2>
                <p className="text-gray-600 mb-6">
                  Dive into articles on mentorship, design innovation, and AI's impact on creativity.
                </p>
                <Link
                  to="/mentor/blogs"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-white border-2 border-[#e8e3da] text-gray-700 font-semibold rounded-lg hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Read Blogs</span>
                </Link>
              </div>
            </div>

            {/* Right Section - AI Tools */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-[#e8e3da] p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">AI Tools</h2>

                <div className="space-y-4">
                  {aiTools.map((tool, index) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={index}
                        to={tool.link}
                        className="block p-4 border border-[#e8e3da] rounded-lg hover:border-[#c9a96e] hover:bg-[#faf8f5] transition-all group"
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-10 h-10 ${tool.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`w-5 h-5 ${tool.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900">
                                {tool.title}
                              </h3>
                              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#c9a96e] transition-colors" />
                            </div>
                            <p className="text-sm text-gray-600">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Featured Live Stream Banner */}
                <div className="mt-6 p-4 bg-gradient-to-br from-[#d4a574] to-[#c9a96e] rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-md">
                      Upcoming
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Mastering AI in Design
                  </h3>
                  <p className="text-white/90 text-sm mb-4">
                    Join our next live session with industry leaders on integrating AI into creative workflows.
                  </p>
                  <button
                    type="button"
                    className="w-full px-4 py-2 bg-white text-[#c9a96e] font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Join Live Stream
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MentorDashboard;
