import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from "axios";

const FeedbackPage: React.FC = () => {
  const [userType, setUserType] = useState<string>('');
  const [ratings, setRatings] = useState<number[]>([5, 5, 5, 5]);
  const [comments, setComments] = useState<string>('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const questions = [
    'How satisfied are you with our product quality?',
    'How likely are you to recommend us to others?',
    'How would you rate our customer service?',
    'How satisfied are you with our delivery speed?'
  ];

  const handleRatingChange = (index: number, value: number[]) => {
    const newRatings = [...ratings];
    newRatings[index] = value[0];
    setRatings(newRatings);
  };

const handleSubmit = async () => {
  try {

    const feedbackData = {
      role: userType,
      productQuality: ratings[0],
      recommend: ratings[1],
      customerService: ratings[2],
      deliverySpeed: ratings[3],
      comments,
    };

    const token = localStorage.getItem("token"); 
    if (!token) {
      alert("Please login first");
      return;
    }

    const res = await axios.post(
      "http://localhost:3000/api/feedback/submit",
      feedbackData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Feedback submitted:", res.data);
    alert("Thank you for your feedback!");
    setUserType("");
    setRatings([5, 5, 5, 5]);
    setComments("");
  } catch (err) {
    console.error("Error submitting feedback:", err.response?.data || err.message);
    alert("Failed to submit feedback. Please try again.");
  }
};


  const handleLogout = () => {
    // Simulate logout redirect
    console.log('Redirecting to /login');
    alert('Logging out... Redirecting to login page');
  };

  return (
    <div 
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundColor: '#f8f6f3'
      }}
    >
      {/* Blurred Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'blur(8px)',
          transform: 'scale(1.1)'
        }}
      ></div>
      
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-5"></div>
      
  {/* Content Container */}
  <div className="relative z-10 flex flex-col flex-1">
        {/* Transparent Navbar */}
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-transparent backdrop-blur-md border-b border-amber-200/30 p-4 sticky top-0 z-20"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">FF</span>
              </div>
              <h1 className="text-2xl font-bold text-amber-900">FashionForge</h1>
            </div>

            {/* Profile Section */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 px-4 py-2 rounded-full border border-amber-200/50"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <span className="text-amber-900 font-medium">Profile</span>
                <ChevronDown size={16} className="text-amber-700" />
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-amber-200/50 overflow-hidden"
                >
                  <div className="p-3 border-b border-amber-200/30">
                    <p className="text-sm font-medium text-amber-900">Welcome back!</p>
                    <p className="text-xs text-amber-700">user@example.com</p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-left text-amber-900 hover:bg-amber-100/50 rounded-lg transition-colors duration-200"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.nav>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Header */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl font-bold text-amber-900 mb-2">Product Feedback</h2>
            <p className="text-amber-700/80 text-lg">Help us improve by sharing your experience with our fashion products</p>
          </motion.div>

          {/* Main Panel */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div 
              className="backdrop-blur-lg rounded-2xl shadow-xl border border-amber-200/50 p-8"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.85)' }}
            >
              {/* User Type Selection */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-amber-900 mb-3">
                  Who are you?
                </label>
                <Select value={userType} onValueChange={setUserType}>
                  <SelectTrigger 
                    className="w-full h-12 border-amber-300/50 rounded-xl"
                    style={{ backgroundColor: 'rgba(251, 245, 233, 0.5)' }}
                  >
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="designer">Fashion Designer</SelectItem>
                    <SelectItem value="retailer">Retailer</SelectItem>
                    <SelectItem value="influencer">Influencer</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Consumer Questions */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-amber-900 mb-6">Consumer Questions</h3>
                <div className="space-y-8">
                  {questions.map((question, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="rounded-xl p-6 border border-amber-200/50"
                      style={{ backgroundColor: 'rgba(251, 245, 233, 0.4)' }}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <p className="text-amber-800 font-medium">{question}</p>
                        <span className="text-2xl font-bold text-amber-700 bg-amber-100/70 px-3 py-1 rounded-lg">
                          {ratings[index]}
                        </span>
                      </div>
                      <Slider
                        value={[ratings[index]]}
                        onValueChange={(value) => handleRatingChange(index, value)}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full [&_[role=slider]]:bg-amber-600 [&_[role=slider]]:border-amber-700"
                      />
                      <div className="flex justify-between text-sm text-amber-600 mt-2">
                        <span>1 - Poor</span>
                        <span>10 - Excellent</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Comments Section */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-amber-900 mb-3">
                  Other Valuable Comments
                </label>
                <Textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Share any additional thoughts, suggestions, or feedback about our fashion products..."
                  className="min-h-32 border-amber-300/50 rounded-xl resize-none"
                  style={{ backgroundColor: 'rgba(251, 245, 233, 0.5)' }}
                />
              </div>

              {/* Submit Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
          onClick={handleSubmit}
          className="w-full h-14 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Submit Feedback
        </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/40 backdrop-blur-md border-t border-amber-200/50 p-6 mt-auto"
        >
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-amber-700/80">
              © 2025 FashionForge. All rights reserved. | 
              <a href="#" className="hover:text-amber-800 ml-1">Privacy Policy</a> | 
              <a href="#" className="hover:text-amber-800 ml-1">Terms of Service</a> | 
              <a href="#" className="hover:text-amber-800 ml-1">Contact Us</a>
            </p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default FeedbackPage;