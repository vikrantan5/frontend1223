import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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

const categories = [
  "Runway",
  "Editorial",
  "Commercial",
  "Fitness",
  "Swimwear",
  "Plus Size",
  "Petite",
  "Haute Couture",
];

const ModelSignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [profilePhoto, setProfilePhoto] = useState<File[]>([]);
  const [galleryImages, setGalleryImages] = useState<File[]>([]);
  const [videoFile, setVideoFile] = useState<File[]>([]);
  const [resumeFile, setResumeFile] = useState<File[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [usernameCheckMessage, setUsernameCheckMessage] = useState("");
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    height: "",
    weight: "",
    bust: "",
    waist: "",
    hips: "",
    shoeSize: "",
    experienceLevel: "",
  });
  const navigate = useNavigate();

  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrorMessage("");
  };

  const handleUsernameChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const username = e.target.value;
    setFormData({
      ...formData,
      username: username,
    });
    setErrorMessage("");

    if (username.length >= 3) {
      setIsCheckingUsername(true);
      setUsernameCheckMessage("Checking availability...");

      try {
        const response = await fetch(
          `${baseUrl}/api/auth/check-username?username=${username}`
        );
        const result = await response.json();

        if (result.available) {
          setUsernameCheckMessage("✓ Username is available");
        } else {
          setUsernameCheckMessage("✗ Username already taken");
        }
      } catch (error) {
        setUsernameCheckMessage("");
      } finally {
        setIsCheckingUsername(false);
      }
    } else {
      setUsernameCheckMessage("");
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    setErrorMessage("");
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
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

    if (profilePhoto.length === 0) {
      setErrorMessage("Please upload a profile photo");
      setIsLoading(false);
      return;
    }

    if (galleryImages.length === 0) {
      setErrorMessage("Please upload at least one portfolio image");
      setIsLoading(false);
      return;
    }

    if (selectedCategories.length === 0) {
      setErrorMessage("Please select at least one category/expertise");
      setIsLoading(false);
      return;
    }

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();
      formDataToSend.append("fullName", formData.fullName);
      formDataToSend.append("username", formData.username);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("confirmPassword", formData.confirmPassword);
      formDataToSend.append("phoneNumber", formData.phoneNumber);
      formDataToSend.append("height", formData.height);
      formDataToSend.append("weight", formData.weight);
      formDataToSend.append("bust", formData.bust);
      formDataToSend.append("waist", formData.waist);
      formDataToSend.append("hips", formData.hips);
      formDataToSend.append("shoeSize", formData.shoeSize);
      formDataToSend.append("experienceLevel", formData.experienceLevel);
      formDataToSend.append("categories", JSON.stringify(selectedCategories));
      formDataToSend.append("role", "model");

      // Append files
      if (profilePhoto[0]) {
        formDataToSend.append("profilePhoto", profilePhoto[0]);
      }

      galleryImages.forEach((file) => {
        formDataToSend.append("gallery", file);
      });

      if (videoFile[0]) {
        formDataToSend.append("video", videoFile[0]);
      }

      if (resumeFile[0]) {
        formDataToSend.append("resume", resumeFile[0]);
      }

      const response = await fetch(`${baseUrl}/api/auth/register/model`, {
        method: "POST",
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccessModal(true);
      } else {
        setErrorMessage(result.message || "Registration failed. Please try again.");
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
                Your model account has been created successfully. Please login to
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
          alt="Fashion Modeling"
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
            "Your Portfolio, Your Passport to Success"
          </h2>
          <p className="text-white/80">
            Join our modeling community and showcase your talent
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
              Model Sign-Up
            </h1>
            <p className="text-muted-foreground">
              Create your model portfolio and get discovered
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

            {/* Account Section Header */}
            <div className="border-b border-earth-brown/20 pb-2">
              <h3 className="text-lg font-playfair font-semibold text-primary">
                Account Details
              </h3>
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

            {/* Username with real-time check */}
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
                onChange={handleUsernameChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
              {usernameCheckMessage && (
                <p
                  className={`text-sm ${
                    usernameCheckMessage.includes("✓")
                      ? "text-green-600"
                      : usernameCheckMessage.includes("✗")
                      ? "text-red-600"
                      : "text-muted-foreground"
                  }`}
                >
                  {usernameCheckMessage}
                </p>
              )}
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

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-primary font-medium">
                Phone Number
              </Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                required
              />
            </div>

            {/* Portfolio Section Header */}
            <div className="border-b border-earth-brown/20 pb-2 pt-4">
              <h3 className="text-lg font-playfair font-semibold text-primary">
                Portfolio & Measurements
              </h3>
            </div>

            {/* Profile Photo */}
            <FileUpload
              accept="image/*"
              multiple={false}
              onFilesChange={setProfilePhoto}
              label="Profile Photo"
              helpText="Upload a professional headshot"
              required={true}
              previewType="image"
            />

            {/* Portfolio Gallery */}
            <FileUpload
              accept="image/*"
              multiple={true}
              onFilesChange={setGalleryImages}
              label="Portfolio Gallery"
              helpText="Upload multiple photos showcasing your work"
              required={true}
              previewType="image"
            />

            {/* Video Upload */}
            <FileUpload
              accept="video/*"
              multiple={false}
              onFilesChange={setVideoFile}
              label="Video Portfolio (Optional)"
              helpText="Upload a video showcasing your modeling skills"
              previewType="video"
            />

            {/* Body Measurements */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height" className="text-primary font-medium">
                  Height (cm)
                </Label>
                <Input
                  id="height"
                  name="height"
                  type="text"
                  placeholder="e.g., 175"
                  value={formData.height}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight" className="text-primary font-medium">
                  Weight (kg)
                </Label>
                <Input
                  id="weight"
                  name="weight"
                  type="text"
                  placeholder="e.g., 60"
                  value={formData.weight}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bust" className="text-primary font-medium">
                  Bust (cm)
                </Label>
                <Input
                  id="bust"
                  name="bust"
                  type="text"
                  placeholder="e.g., 86"
                  value={formData.bust}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="waist" className="text-primary font-medium">
                  Waist (cm)
                </Label>
                <Input
                  id="waist"
                  name="waist"
                  type="text"
                  placeholder="e.g., 66"
                  value={formData.waist}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hips" className="text-primary font-medium">
                  Hips (cm)
                </Label>
                <Input
                  id="hips"
                  name="hips"
                  type="text"
                  placeholder="e.g., 91"
                  value={formData.hips}
                  onChange={handleInputChange}
                  className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shoeSize" className="text-primary font-medium">
                Shoe Size
              </Label>
              <Input
                id="shoeSize"
                name="shoeSize"
                type="text"
                placeholder="e.g., 38 EU / 7.5 US"
                value={formData.shoeSize}
                onChange={handleInputChange}
                className="h-12 border-earth-brown/20 focus:border-luxury-gold"
              />
            </div>

            {/* Categories/Expertise */}
            <div className="space-y-3">
              <Label className="text-primary font-medium">
                Categories/Expertise
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <label
                      htmlFor={category}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div className="space-y-2">
              <Label
                htmlFor="experienceLevel"
                className="text-primary font-medium"
              >
                Experience Level
              </Label>
              <Select
                onValueChange={(value) =>
                  handleSelectChange("experienceLevel", value)
                }
                required
              >
                <SelectTrigger className="h-12 border-earth-brown/20 focus:border-luxury-gold">
                  <SelectValue placeholder="Select your experience level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                  <SelectItem value="intermediate">
                    Intermediate (2-5 years)
                  </SelectItem>
                  <SelectItem value="experienced">
                    Experienced (5+ years)
                  </SelectItem>
                  <SelectItem value="professional">
                    Professional (10+ years)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Resume Upload */}
            <FileUpload
              accept=".pdf"
              multiple={false}
              onFilesChange={setResumeFile}
              label="Resume (Optional)"
              helpText="Upload your resume in PDF format"
              previewType="file"
            />

            <Button
              type="submit"
              className="btn-luxury w-full h-12"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Model Account"}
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

export default ModelSignUp;
