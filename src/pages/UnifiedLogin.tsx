import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff, ArrowLeft, AlertCircle } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

const UnifiedLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const roleMapping = {
    customer: "customer",
    designer: "designer",
    mentor: "mentor",
    model: "model",
  };

  const dashboardMapping = {
    customer: "/dashboard/user",
    designer: "/dashboard/designer",
    mentor: "/dashboard/mentor",
    model: "/dashboard/model",
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    if (!selectedRole) {
      setErrorMessage("Please select a role");
      setIsLoading(false);
      return;
    }

    try {
      const payload = {
        email: email,
        password: password,
        role: roleMapping[selectedRole as keyof typeof roleMapping],
      };

      const response = await fetch(`${baseUrl}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        // Store user data in localStorage
        localStorage.setItem("userId", result.data.user._id);
        localStorage.setItem("userName", result.data.user.name);
        localStorage.setItem("userEmail", result.data.user.email);
        localStorage.setItem("userType", result.data.user.userType);
        localStorage.setItem(
          "profilePicture",
          result.data.user.profilePicture || ""
        );
        localStorage.setItem("token", result.data.token);

        // Navigate to appropriate dashboard based on role
        const userRole = result.data.user.userType;
        const dashboardRoute =
          dashboardMapping[userRole as keyof typeof dashboardMapping] ||
          dashboardMapping[selectedRole as keyof typeof dashboardMapping] ||
          "/dashboard/user";

        navigate(dashboardRoute);
      } else {
        setErrorMessage(result.message || "Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Network error:", error);
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getSignUpRoute = () => {
    switch (selectedRole) {
      case "customer":
        return "/signup/customer";
      case "designer":
        return "/signup/designer";
      case "mentor":
        return "/signup/mentor";
      case "model":
        return "/signup/model";
      default:
        return "/signup";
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

        <Link
          to="/"
          className="absolute top-6 left-6 flex items-center space-x-2 text-white hover:text-luxury-gold transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Home</span>
        </Link>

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
              <span className="text-2xl font-playfair font-bold text-primary">
                FashionForge
              </span>
            </Link>
            <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Sign in to continue your fashion journey
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{errorMessage}</p>
              </div>
            )}

            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-primary font-medium">
                Select Role
              </Label>
              <Select onValueChange={setSelectedRole} required>
                <SelectTrigger className="h-12 border-earth-brown/20 focus:border-luxury-gold">
                  <SelectValue placeholder="Choose your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="designer">Designer</SelectItem>
                  <SelectItem value="mentor">Mentor</SelectItem>
                  <SelectItem value="model">Model</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-primary font-medium">
                User ID / Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMessage("");
                }}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-primary font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMessage("");
                  }}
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
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex items-center justify-between">
              <Link
                to="/forgot-password"
                className="text-sm text-earth-brown hover:text-luxury-gold transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="btn-luxury w-full h-12"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Login"}
            </Button>
          </form>

          {/* Sign Up Links */}
          <div className="text-center space-y-3">
            <p className="text-muted-foreground">Don't have an account?</p>
            {selectedRole ? (
              <Link
                to={getSignUpRoute()}
                className="text-earth-brown hover:text-luxury-gold font-medium transition-colors block"
              >
                Sign up as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
              </Link>
            ) : (
              <div className="text-sm text-muted-foreground">
                Select a role above to see sign-up options
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedLogin;
