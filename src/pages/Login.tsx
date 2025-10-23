import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("user");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Base URL setup for API calls
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        email: email,
        password: password
      };

      const response = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        // Store user data in localStorage
        localStorage.setItem('userId', result.data.user._id);
        localStorage.setItem('userName', result.data.user.name);
        localStorage.setItem('userEmail', result.data.user.email);
        localStorage.setItem('userType', result.data.user.userType);
        localStorage.setItem('profilePicture', result.data.user.profilePicture || '');
        localStorage.setItem('token', result.data.token);
        //localStorage.setItem('isVerified', result.data.user.isVerified.toString());

        console.log('Login successful:', result.message);

        // Navigate based on user type from API response, not activeTab
        if (result.data.user.userType === "fashion_enthusiast") {
          navigate("/dashboard/user");
        } else if (result.data.user.userType === "designer") {
          navigate("/dashboard/designer");
        } else {
          // Fallback navigation based on activeTab if userType doesn't match expected values
          if (activeTab === "user") {
            navigate("/dashboard/user");
          } else {
            navigate("/dashboard/designer");
          }
        }
      } else {
        console.error('Login failed:', result.message);
        alert(`Login failed: ${result.message}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side - Image */}
        <div className="hidden lg:block relative">
          <img
              src={heroImage}
              alt="Fashion Runway"
              className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>

          {/* Back to Home */}
          <Link
              to="/"
              className="absolute top-6 left-6 flex items-center space-x-2 text-white hover:text-luxury-gold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>

          {/* Quote Overlay */}
          <div className="absolute bottom-20 left-12 text-white max-w-md">
            <h2 className="text-3xl font-playfair font-bold mb-4">
              "Fashion is the armor to survive the reality of everyday life."
            </h2>
            <p className="text-white/80">- Bill Cunningham</p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center p-8 lg:p-12 bg-warm-beige/20">
          <div className="w-full max-w-md space-y-8">
            {/* Header */}
            <div className="text-center">
              <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-luxury-gold to-accent"></div>
                <span className="text-2xl font-playfair font-bold text-primary">FashionForge</span>
              </Link>
              <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground">
                Sign in to continue your fashion journey
              </p>
            </div>

            {/* Role Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="user" className="font-medium">Fashion Enthusiast</TabsTrigger>
                <TabsTrigger value="designer" className="font-medium">Designer</TabsTrigger>
              </TabsList>

              <TabsContent value="user">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-primary font-medium">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                        required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-primary font-medium">Password</Label>
                    <div className="relative">
                      <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 border-earth-brown/20 focus:border-luxury-gold pr-10"
                          required
                      />
                      <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                          onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Link to="/forgot-password" className="text-sm text-earth-brown hover:text-luxury-gold transition-colors">
                      Forgot your password?
                    </Link>
                  </div>

                  <Button type="submit" className="btn-luxury w-full h-12" disabled={isLoading}>
                    {isLoading ? "Signing In..." : "Sign In as Fashion Enthusiast"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="designer">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="designer-email" className="text-primary font-medium">Email</Label>
                    <Input
                        id="designer-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                        required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="designer-password" className="text-primary font-medium">Password</Label>
                    <div className="relative">
                      <Input
                          id="designer-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 border-earth-brown/20 focus:border-luxury-gold pr-10"
                          required
                      />
                      <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                          onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Link to="/forgot-password" className="text-sm text-earth-brown hover:text-luxury-gold transition-colors">
                      Forgot your password?
                    </Link>
                  </div>

                  <Button type="submit" className="btn-gold w-full h-12" disabled={isLoading}>
                    {isLoading ? "Signing In..." : "Sign In as Designer"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/signup" className="text-earth-brown hover:text-luxury-gold font-medium transition-colors">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Login;