import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Eye, EyeOff, ArrowLeft, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        portfolioLink: "",
        skills: "",
        bio: ""
    });
    const [activeTab, setActiveTab] = useState("user");
    const navigate = useNavigate();

    // Base URL setup for API calls
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSuccessConfirm = () => {
        setShowSuccessModal(false);
        if (activeTab === "user") {
            navigate("/login");
        } else {
            navigate("/login");
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Map activeTab to correct role name for backend
            const roleMapping = {
                "user": "fashion_enthusiast",
                "designer": "designer"
            };

            // Send only the exact fields that backend expects
            const payload = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                confirmPassword: formData.confirmPassword,
                role: roleMapping[activeTab] // Map the tab value to correct role
            };

            const response = await fetch(`${baseUrl}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (result.success) {
                console.log(result.message);
                setShowSuccessModal(true);
            } else {
                console.error('Registration failed:', result.message);
                console.error('Full error response:', result);
                alert(`Registration failed: ${result.message}`);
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
                                Please check your email to verify your account.
                            </p>
                        </div>
                        <Button
                            onClick={handleSuccessConfirm}
                            className="btn-luxury w-full h-12"
                        >
                            Continue to Login
                        </Button>
                    </div>
                </div>
            )}

            {/* Left Side - Image */}
            <div className="hidden lg:block relative">
                <img
                    src={heroImage}
                    alt="Fashion Design Studio"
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
                        "Create something that matters to you and others will follow."
                    </h2>
                    <p className="text-white/80">- Fashion Design Philosophy</p>
                </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="flex items-center justify-center p-8 lg:p-12 bg-warm-beige/20 overflow-y-auto">
                <div className="w-full max-w-md space-y-8">
                    {/* Header */}
                    <div className="text-center">
                        <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-luxury-gold to-accent"></div>
                            <span className="text-2xl font-playfair font-bold text-primary">FashionForge</span>
                        </Link>
                        <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
                            Join FashionForge
                        </h1>
                        <p className="text-muted-foreground">
                            Start your fashion journey with us
                        </p>
                    </div>

                    {/* Role Tabs */}
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-8">
                            <TabsTrigger value="user" className="font-medium">Fashion Enthusiast</TabsTrigger>
                            <TabsTrigger value="designer" className="font-medium">Designer</TabsTrigger>
                        </TabsList>

                        <TabsContent value="user">
                            <form onSubmit={handleSignUp} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-primary font-medium">Full Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-primary font-medium">Email</Label>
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

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-primary font-medium">Password</Label>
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
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-primary font-medium">Confirm Password</Label>
                                    <Input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                        required
                                    />
                                </div>

                                <Button type="submit" className="btn-luxury w-full h-12" disabled={isLoading}>
                                    {isLoading ? "Creating Account..." : "Create Account as Fashion Enthusiast"}
                                </Button>
                            </form>
                        </TabsContent>

                        <TabsContent value="designer">
                            <form onSubmit={handleSignUp} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="designer-name" className="text-primary font-medium">Full Name</Label>
                                    <Input
                                        id="designer-name"
                                        name="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="designer-email" className="text-primary font-medium">Email</Label>
                                    <Input
                                        id="designer-email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="portfolio" className="text-primary font-medium">Portfolio Link</Label>
                                    <Input
                                        id="portfolio"
                                        name="portfolioLink"
                                        type="url"
                                        placeholder="https://your-portfolio.com"
                                        value={formData.portfolioLink}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="skills" className="text-primary font-medium">Skills</Label>
                                    <Input
                                        id="skills"
                                        name="skills"
                                        type="text"
                                        placeholder="e.g., Fashion Design, Textile, Illustration"
                                        value={formData.skills}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="bio" className="text-primary font-medium">Bio</Label>
                                    <Textarea
                                        id="bio"
                                        name="bio"
                                        placeholder="Tell us about yourself and your design philosophy..."
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        className="border-earth-brown/20 focus:border-luxury-gold"
                                        rows={3}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="designer-password" className="text-primary font-medium">Password</Label>
                                    <div className="relative">
                                        <Input
                                            id="designer-password"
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
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="designer-confirmPassword" className="text-primary font-medium">Confirm Password</Label>
                                    <Input
                                        id="designer-confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className="h-12 border-earth-brown/20 focus:border-luxury-gold"
                                        required
                                    />
                                </div>

                                <Button type="submit" className="btn-gold w-full h-12" disabled={isLoading}>
                                    {isLoading ? "Creating Account..." : "Create Designer Account"}
                                </Button>
                            </form>
                        </TabsContent>
                    </Tabs>

                    {/* Login Link */}
                    <div className="text-center">
                        <p className="text-muted-foreground">
                            Already have an account?{" "}
                            <Link to="/login" className="text-earth-brown hover:text-luxury-gold font-medium transition-colors">
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;