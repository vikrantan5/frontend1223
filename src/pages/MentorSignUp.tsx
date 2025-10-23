import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileUpload } from "@/components/ui/file-upload";
import { Eye, EyeOff, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

const MentorSignUp = () => {
  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitation") || "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [portfolioFiles, setPortfolioFiles] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
    country: "",
    bio: "",
    categoryOfExpertise: "",
    invitationCode: invitationCode,
  });
  const navigate = useNavigate();

  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrorMessage("");
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    setErrorMessage("");
  };

  const handleSuccessConfirm = () => {
    setShowSuccessModal(false);
    navigate("/login");
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    // Client-side validation
    if (!formData.invitationCode) {
      setErrorMessage("Invitation code is required");
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    if (portfolioFiles.length < 15) {
      setErrorMessage("Please upload at least 15 portfolio files");
      setIsLoading(false);
      return;
    }

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append("fullName", formData.fullName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("mobile", formData.mobile);
      formDataToSend.append("username", formData.username);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("confirmPassword", formData.confirmPassword);
      formDataToSend.append("gender", formData.gender);
      formDataToSend.append("country", formData.country);
      formDataToSend.append("bio", formData.bio);
      formDataToSend.append("categoryOfExpertise", formData.categoryOfExpertise);
      formDataToSend.append("invitationCode", formData.invitationCode);
      formDataToSend.append("role", "mentor");

      // Append portfolio files
      portfolioFiles.forEach((file) => {
        formDataToSend.append("portfolio", file);
      });

      const response = await fetch(`${baseUrl}/api/auth/register/mentor`, {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);
      } else {
        // Show specific error for invalid invitation code
        if (result.message?.toLowerCase().includes("invitation")) {
          setErrorMessage("Invalid invitation code");
        } else {
          setErrorMessage(result.message || "Registration failed. Please try again.");
        }
      }
    } catch (error) {
      console.error("Network error:", error);
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-playfair font-bold text-primary mb-2">
                Registration Successful!
              </h2>
              <p className="text-muted-foreground">
                Your mentor account has been created successfully. Please login to
                continue.
              </p>
            </div>
            <Button onClick={handleSuccessConfirm} className="btn-luxury w-full h-12">
              Continue to Login
            </Button>
          </div>
        </div>
      )}

      {/* Left Side - Image */}
      <div className="hidden lg:block relative">
        <img
          src={heroImage}
          alt="Fashion Mentorship"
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
            "Share Your Expertise, Shape the Future"
          </h2>
          <p className="text-white/80">
            Guide and inspire the next generation of fashion designers
          </p>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex items-center justify-center p-8 lg:p-12 bg-warm-beige/20 overflow-y-auto">
        <div className="w-full max-w-md space-y-8 py-8">
          <div className="text-center">
            <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-luxury-gold to-accent"></div>
              <span className="text-2xl font-playfair font-bold text-primary">
                FashionForge
              </span>
            </Link>
            <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
              Mentor Sign-Up
            </h1>
            <p className="text-muted-foreground">
              By invitation only - Join our exclusive mentor community
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{errorMessage}</p>
              </div>
            )}

            {/* Invitation Code */}
            <div className="space-y-2">
              <Label htmlFor="invitationCode" className="text-primary font-medium">
                Invitation Code
              </Label>
              <Input
                id="invitationCode"
                name="invitationCode"
                type="text"
                placeholder="Enter your invitation code"
                value={formData.invitationCode}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
              <p className="text-xs text-muted-foreground">
                This registration is by invitation only
              </p>
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-primary font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-primary font-medium">
                Email ID
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
            </div>

            {/* Mobile */}
            <div className="space-y-2">
              <Label htmlFor="mobile" className="text-primary font-medium">
                Mobile No.
              </Label>
              <Input
                id="mobile"
                name="mobile"
                type="tel"
                placeholder="Enter your mobile number"
                value={formData.mobile}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
            </div>

            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-primary font-medium">
                Username
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleInputChange}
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
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleInputChange}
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="text-primary font-medium"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold pr-10"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label htmlFor="gender" className="text-primary font-medium">
                Gender
              </Label>
              <Select
                onValueChange={(value) => handleSelectChange("gender", value)}
                required
              >
                <SelectTrigger className="h-12 border-earth-brown/20 focus:border-luxury-gold">
                  <SelectValue placeholder="Select your gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="country" className="text-primary font-medium">
                Country
              </Label>
              <Select
                onValueChange={(value) => handleSelectChange("country", value)}
                required
              >
                <SelectTrigger className="h-12 border-earth-brown/20 focus:border-luxury-gold">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="au">Australia</SelectItem>
                  <SelectItem value="in">India</SelectItem>
                  <SelectItem value="fr">France</SelectItem>
                  <SelectItem value="de">Germany</SelectItem>
                  <SelectItem value="it">Italy</SelectItem>
                  <SelectItem value="es">Spain</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Professional Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-primary font-medium">
                Professional Bio & Experience
              </Label>
              <Textarea
                id="bio"
                name="bio"
                placeholder="Share your professional background, experience, and expertise in the fashion industry..."
                value={formData.bio}
                onChange={handleInputChange}
                className="border-earth-brown/20 focus:border-luxury-gold min-h-[120px]"
                required
              />
            </div>

            {/* Category of Expertise */}
            <div className="space-y-2">
              <Label
                htmlFor="categoryOfExpertise"
                className="text-primary font-medium"
              >
                Category of Expertise
              </Label>
              <Select
                onValueChange={(value) =>
                  handleSelectChange("categoryOfExpertise", value)
                }
                required
              >
                <SelectTrigger className="h-12 border-earth-brown/20 focus:border-luxury-gold">
                  <SelectValue placeholder="Select your expertise" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fashion-design">Fashion Design</SelectItem>
                  <SelectItem value="textile-design">Textile Design</SelectItem>
                  <SelectItem value="pattern-making">Pattern Making</SelectItem>
                  <SelectItem value="fashion-illustration">
                    Fashion Illustration
                  </SelectItem>
                  <SelectItem value="sustainable-fashion">
                    Sustainable Fashion
                  </SelectItem>
                  <SelectItem value="fashion-business">
                    Fashion Business & Marketing
                  </SelectItem>
                  <SelectItem value="costume-design">Costume Design</SelectItem>
                  <SelectItem value="accessories-design">
                    Accessories Design
                  </SelectItem>
                  <SelectItem value="fashion-styling">Fashion Styling</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Portfolio Upload */}
            <FileUpload
              accept="image/*,.pdf"
              multiple={true}
              minFiles={15}
              onFilesChange={setPortfolioFiles}
              label="Portfolio"
              helpText="Upload at least 15 files showcasing your expertise and work"
              required={true}
              previewType="image"
            />

            <Button
              type="submit"
              className="btn-luxury w-full h-12"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Mentor Account"}
            </Button>
          </form>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-earth-brown hover:text-luxury-gold font-medium transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorSignUp;
