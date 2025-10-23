import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Search,
  BookOpen,
  MessageSquare,
  Users,
  Calendar,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Gift,
  Gamepad2,
  Video,
  ShoppingCart,
  Package,
  MapPin,
  X,
  Bell,
  Settings,
  Upload,
  Trophy,
  Shirt,
  BarChart3,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Star,
  Heart,
  ChevronRight,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react';

// Mock data
const MOCK_MEETING = {
  designerName: 'Ava Schmidt',
  date: 'October 26, 2024',
  time: '2:00 PM PST',
  status: 'Upcoming',
};

const MOCK_ORDER = {
  orderId: 'GMX789123',
  status: 'Processing',
  items: 2,
  total: '$249.99',
};

const MOCK_DELIVERY = {
  trackingId: 'DEL9876543',
  status: 'Out for Delivery',
  estimatedDelivery: 'Today by 5:00 PM',
};

const CustomerDashboard = () => {
  const [showGamificationPopup, setShowGamificationPopup] = useState(false);
  const [showLiveStreamPopup, setShowLiveStreamPopup] = useState(false);
  const [totalCoins, setTotalCoins] = useState(1250);
  const [rewardsUnlocked, setRewardsUnlocked] = useState(3);
  const [rewardProgress, setRewardProgress] = useState(75);
  const [notificationCount, setNotificationCount] = useState(3);
  const [cartCount, setCartCount] = useState(2);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Gamification popup every 30 minutes
  useEffect(() => {
    const gamificationInterval = setInterval(() => {
      setShowGamificationPopup(true);
    }, 30 * 60 * 1000);

    return () => clearInterval(gamificationInterval);
  }, []);

  // Simulate live stream notification
  useEffect(() => {
    const liveStreamTimeout = setTimeout(() => {
      setShowLiveStreamPopup(true);
    }, 15000);

    return () => clearTimeout(liveStreamTimeout);
  }, []);

  const quickAccessItems = [
    {
      title: 'Design Studio',
      subtitle: 'Create your unique outfits',
      icon: Shirt,
      link: '/customer/design-studio',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Virtual Try-On',
      subtitle: 'See designs on your avatar',
      icon: User,
      link: '/customer/virtual-try-on',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Fashion News',
      subtitle: 'Latest trends and articles',
      icon: BookOpen,
      link: '/customer/blog',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Stylist Chat',
      subtitle: 'Get personalized advice',
      icon: MessageCircle,
      link: '/customer/designer-interaction',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Saved Looks',
      subtitle: 'Manage your favorite styles',
      icon: Heart,
      link: '/customer/saved-looks',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Global Trends',
      subtitle: 'Explore international fashion',
      icon: TrendingUp,
      link: '/customer/trend-report',
      iconColor: 'text-amber-600',
    },
  ];

  const sidebarItems = [
    { icon: User, label: '3D Physique Modeling', link: '/customer/3d-modeling' },
    { icon: Search, label: 'Design Search', link: '/customer/design-search' },
    { icon: Upload, label: 'Photo Upload', link: '/customer/photo-upload' },
    { icon: BookOpen, label: 'Blog', link: '/customer/blog' },
    { icon: MessageSquare, label: 'Feedback', link: '/customer/feedback' },
    { icon: Users, label: 'GlamStream', link: '/customer/glamstream' },
    { icon: Sparkles, label: 'AI Runway Show', link: '/customer/ai-runway' },
    { icon: BarChart3, label: 'AI Trend Report', link: '/customer/trend-report' },
    { icon: Package, label: 'Orders', link: '/customer/orders' },
    { icon: MapPin, label: 'Track Delivery', link: '/customer/track-delivery' },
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
                    <p className="text-xs text-gray-500">Customer Portal</p>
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
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 ease-in-out`}>
        {/* Top Header */}
        <header className="bg-white border-b border-[#e8e3da] sticky top-0 z-10">
          <div className="px-6 py-4 flex items-center justify-between">
            {/* Left side - Dashboard Title */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">Customer Dashboard</h2>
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
                className="relative flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="View shopping cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#c9a96e] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
                <span className="text-sm font-medium hidden md:inline">Cart</span>
              </button>
              <button
                type="button"
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Open settings"
              >
                <Settings className="w-5 h-5" />
                <span className="text-sm font-medium hidden md:inline">Settings</span>
              </button>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="User profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6 max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="bg-white rounded-xl p-6 mb-6 border border-[#e8e3da]">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Hello, Jessica!</h1>
                <p className="text-gray-600">
                  Welcome to your personalized fashion dashboard. Explore new designs, track your orders, and much more.
                </p>
              </div>
            </div>
          </div>

          {/* Rewards and Upcoming Session Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Your Rewards */}
            <div className="bg-white rounded-xl border border-[#e8e3da] p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Trophy className="w-6 h-6 text-[#c9a96e]" />
                <h2 className="text-xl font-bold text-gray-900">Your Rewards</h2>
              </div>

              <div className="space-y-4">
                {/* Coins Earned */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#f5f1eb] rounded-lg flex items-center justify-center">
                      <Gift className="w-5 h-5 text-[#c9a96e]" />
                    </div>
                    <span className="text-gray-700 font-medium">Coins Earned:</span>
                  </div>
                  <span className="text-2xl font-bold text-[#c9a96e]">{totalCoins}</span>
                </div>

                {/* Rewards Unlocked */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#f5f1eb] rounded-lg flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-[#c9a96e]" />
                    </div>
                    <span className="text-gray-700 font-medium">Rewards Unlocked:</span>
                  </div>
                  <span className="text-2xl font-bold text-[#c9a96e]">{rewardsUnlocked}</span>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Progress to next reward:</span>
                    <span className="text-sm font-semibold text-gray-900">{rewardProgress}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#c9a96e] h-2 rounded-full transition-all duration-500"
                      style={{ width: `${rewardProgress}%` }}
                    ></div>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to="/customer/gamification"
                  className="block w-full bg-[#c9a96e] text-white text-center py-3 rounded-lg font-semibold hover:bg-[#b8956a] transition-colors"
                >
                  Play Game & Check Rewards
                </Link>
              </div>
            </div>

            {/* Upcoming Designer Session */}
            <div className="bg-white rounded-xl border border-[#e8e3da] p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Calendar className="w-6 h-6 text-[#c9a96e]" />
                <h2 className="text-xl font-bold text-gray-900">Upcoming Designer Session</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-lg font-semibold text-gray-900 mb-4">
                    With Designer {MOCK_MEETING.designerName}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gray-700">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span>{MOCK_MEETING.date}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-700">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{MOCK_MEETING.time}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="inline-block bg-[#f5f1eb] text-[#c9a96e] px-4 py-2 rounded-lg text-sm font-medium">
                    {MOCK_MEETING.status}
                  </span>
                </div>

                <Link
                  to="/customer/schedule-meeting"
                  className="block w-full bg-white border-2 border-[#e8e3da] text-gray-700 text-center py-3 rounded-lg font-semibold hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>

          {/* Live Stream Banner */}
          <div className="relative bg-gradient-to-r from-[#d4a574] to-[#c9a96e] rounded-xl overflow-hidden mb-6">
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-md text-xs font-bold uppercase flex items-center space-x-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              <span>Live</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              <div className="flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-2">Fall Collection Showcase</h3>
                <p className="text-white/90 mb-4">Hosted by Sarah L.</p>
                <Link
                  to="/customer/live-streaming"
                  className="inline-block bg-white text-[#c9a96e] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors w-fit"
                >
                  Join Stream
                </Link>
              </div>
              <div className="relative h-48 md:h-auto">
                <div className="absolute inset-0 bg-white/10 rounded-lg flex items-center justify-center">
                  <Video className="w-20 h-20 text-white/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Access & Engagement */}
          <div className="bg-white rounded-xl border border-[#e8e3da] p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Access & Engagement</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickAccessItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={index}
                    to={item.link}
                    className="flex flex-col items-center text-center p-6 border border-[#e8e3da] rounded-lg hover:border-[#c9a96e] hover:bg-[#faf8f5] transition-all group"
                  >
                    <div className="w-12 h-12 bg-[#f5f1eb] rounded-full flex items-center justify-center mb-3 group-hover:bg-[#c9a96e] transition-colors">
                      <Icon className={`w-6 h-6 ${item.iconColor} group-hover:text-white transition-colors`} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.subtitle}</p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Your Activity */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Activity</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Order */}
              <div className="bg-white rounded-xl border border-[#e8e3da] p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Package className="w-6 h-6 text-[#c9a96e]" />
                  <h3 className="text-lg font-bold text-gray-900">Recent Order</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order ID:</span>
                    <span className="font-semibold text-gray-900">{MOCK_ORDER.orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-[#c9a96e]">{MOCK_ORDER.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items:</span>
                    <span className="font-semibold text-gray-900">{MOCK_ORDER.items}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total:</span>
                    <span className="font-bold text-gray-900 text-lg">{MOCK_ORDER.total}</span>
                  </div>
                  <Link
                    to="/customer/orders"
                    className="block w-full bg-white border-2 border-[#e8e3da] text-gray-700 text-center py-2 rounded-lg font-semibold hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all mt-4"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              {/* Delivery Status */}
              <div className="bg-white rounded-xl border border-[#e8e3da] p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <MapPin className="w-6 h-6 text-[#c9a96e]" />
                  <h3 className="text-lg font-bold text-gray-900">Delivery Status</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tracking ID:</span>
                    <span className="font-semibold text-gray-900">{MOCK_DELIVERY.trackingId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-green-600">{MOCK_DELIVERY.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Delivery:</span>
                    <span className="font-semibold text-gray-900">{MOCK_DELIVERY.estimatedDelivery}</span>
                  </div>
                  <Link
                    to="/customer/track-delivery"
                    className="block w-full bg-white border-2 border-[#e8e3da] text-gray-700 text-center py-2 rounded-lg font-semibold hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all mt-4"
                  >
                    Track Shipment
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="border-t border-[#e8e3da] pt-6 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex space-x-6 text-sm text-gray-600">
                <a href="#company" className="hover:text-[#c9a96e] transition-colors">Company</a>
                <a href="#support" className="hover:text-[#c9a96e] transition-colors">Support</a>
                <a href="#connect" className="hover:text-[#c9a96e] transition-colors">Connect</a>
              </div>
              <div className="flex space-x-4">
                <a href="#facebook" className="text-gray-400 hover:text-[#c9a96e] transition-colors" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#twitter" className="text-gray-400 hover:text-[#c9a96e] transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#instagram" className="text-gray-400 hover:text-[#c9a96e] transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#linkedin" className="text-gray-400 hover:text-[#c9a96e] transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Gamification Popup */}
      {showGamificationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              type="button"
              onClick={() => setShowGamificationPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close popup"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <div className="bg-[#c9a96e] w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Gamepad2 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Time to Play!</h3>
              <p className="text-gray-600 mb-6">
                It's been 30 minutes! Take a break and earn some coins by playing our fun games.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowGamificationPopup(false)}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  Later
                </button>
                <Link
                  to="/customer/gamification"
                  className="flex-1 bg-[#c9a96e] text-white px-4 py-3 rounded-lg hover:bg-[#b8956a] transition-colors text-center font-semibold"
                  onClick={() => setShowGamificationPopup(false)}
                >
                  Play Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Stream Popup */}
      {showLiveStreamPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              type="button"
              onClick={() => setShowLiveStreamPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close popup"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <div className="bg-[#c9a96e] w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center relative">
                <Video className="w-10 h-10 text-white" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Live Event Alert!</h3>
              <p className="text-gray-900 mb-2 font-semibold text-lg">Fashion Week Live Streaming</p>
              <p className="text-gray-600 mb-6 text-sm">
                Join now to watch the latest runway show from top designers around the world.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowLiveStreamPopup(false)}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  Dismiss
                </button>
                <Link
                  to="/customer/live-streaming"
                  className="flex-1 bg-[#c9a96e] text-white px-4 py-3 rounded-lg hover:bg-[#b8956a] transition-colors text-center font-semibold"
                  onClick={() => setShowLiveStreamPopup(false)}
                >
                  Watch Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
