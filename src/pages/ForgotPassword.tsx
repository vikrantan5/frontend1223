import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-warm-beige/20">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-luxury-gold to-accent"></div>
            <span className="text-2xl font-playfair font-bold text-primary">FashionForge</span>
          </Link>
          
          {!isSubmitted ? (
            <>
              <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
                Forgot Password?
              </h1>
              <p className="text-muted-foreground">
                No worries! Enter your email and we'll send you reset instructions
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h1 className="text-3xl font-playfair font-bold text-primary mb-2">
                Check Your Email
              </h1>
              <p className="text-muted-foreground">
                We've sent password reset instructions to {email}
              </p>
            </>
          )}
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-primary font-medium">Email Address</Label>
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

            <Button type="submit" className="btn-luxury w-full h-12">
              <Mail className="mr-2 w-4 h-4" />
              Send Reset Instructions
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                Please check your email inbox and spam folder. The reset link will expire in 24 hours.
              </p>
            </div>
            <Button 
              onClick={() => setIsSubmitted(false)} 
              variant="outline" 
              className="w-full h-12"
            >
              Didn't receive email? Try again
            </Button>
          </div>
        )}

        {/* Back to Login */}
        <div className="text-center">
          <Link 
            to="/login" 
            className="inline-flex items-center space-x-2 text-earth-brown hover:text-luxury-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;