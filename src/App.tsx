import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import UserDashboard from "./pages/UserDashboard";
import DesignerDashboard from "./pages/DesignerDashboard";
import NotFound from "./pages/NotFound";
import UnifiedLogin from "./pages/UnifiedLogin";
import CustomerSignUp from "./pages/CustomerSignUp";
import DesignerSignUp from "./pages/DesignerSignUp";
import MentorSignUp from "./pages/MentorSignUp";
import ModelSignUp from "./pages/ModelSignUp";
import DesignPrompt from "./pages/DesignPrompt";
import DesignRoom from "./pages/DesignRoom";
import AvatarCreation from "./pages/AvatarCreation";
import VirtualTryOn from "./pages/Virtualtryon";
import Search from "./pages/Search";
import Generator from "./pages/Generator";
import DesignDetails from "./pages/DesignDetails";
import Stylematch from "./pages/stylematch";
import Feedback from "./pages/FeedbackPage";
import BlogPage from "./pages/BlogPage";
import Designerconsumer from "./pages/designer_consumer interaction";
import Glamstream from "./pages/gleamstream";
import DesignerMentor from "./pages/designer_mentor interaction";
import AIrunway from "./pages/ai_runway";
import AItrendreport from "./pages/ai_trendreport";
import Gamificationhub from "./pages/gamificationhub";
import Livestreamingpage from "./pages/livestreamingpage";
import CustomerDesignerMeeting from "./pages/customer_designer_meeting";
import Mentormeeting from "./pages/mentormeeting";
import Livestreamrequest from "./pages/designer_livestream_request";
import CustomerDashboard from "./pages/CustomerDashboard";
import MentorDashboard from "./pages/MentorDashboard";
import AuthTest from "./pages/AuthTest";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login-new" element={<UnifiedLogin />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signup/customer" element={<CustomerSignUp />} />
          <Route path="/signup/designer" element={<DesignerSignUp />} />
          <Route path="/signup/mentor" element={<MentorSignUp />} />
          <Route path="/signup/model" element={<ModelSignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard/user/*" element={<UserDashboard />} />
          <Route path="/dashboard/designer/*" element={<DesignerDashboard />} />
          <Route path="/design-prompt" element={<DesignPrompt />} />
          <Route path="/design-room" element={<DesignRoom />} />
          <Route path="/avatar-creation" element={<AvatarCreation />} />
          <Route path="/virtual-try-on" element={<VirtualTryOn />} />
          <Route path="/search" element={<Search />} />
          <Route path="/generator" element={<Generator />} />
          <Route path="/design" element={<DesignDetails />} />
          <Route path="/stylematch" element={<Stylematch />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/designer-consumer-interaction" element={<Designerconsumer />} />
          <Route path="/gleamstream" element={<Glamstream />} />
          <Route path="/designer-mentor-interaction" element={<DesignerMentor />} />  
          <Route path="/ai-runway" element={<AIrunway />} />  
          <Route path="/ai-trendreport" element={<AItrendreport />} />  
          <Route path="/gamification-hub" element={<Gamificationhub />} />
          <Route path="/livestreaming" element={<Livestreamingpage />} />
          <Route path="/customer-designer-meeting" element={<CustomerDesignerMeeting />} />
          <Route path="/mentor-meeting" element={<Mentormeeting />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/mentor/dashboard" element={<MentorDashboard />} />

          <Route path="/designer-livestream-request" element={<Livestreamrequest />} />
          <Route path="/auth-test" element={<AuthTest />} /> // Sign up - login test

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
