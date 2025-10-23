import { Search, User, Heart, ShoppingBag, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Top promotional banner */}
      {/* Top promotional banner */}
      <div className="text-center py-2 text-base font-semibold tracking-wider border-b border-[#e7dbc7] shadow-md" style={{background: 'linear-gradient(90deg, #f8e7c9 0%, #f3ede7 60%, #bfa16a 100%)', color: '#a67c52', letterSpacing: '0.08em', textShadow: '0 1px 8px #f3ede7'}}>
        ENJOY 10% OFF YOUR FIRST ORDER - USE CODE 10NEW
      </div>
      
      {/* Main navigation */}
      <nav className="bg-background border-b border-border">
        <div className="container mx-auto px-4">
          {/* Top section with currency and account */}
          <div className="flex justify-between items-center py-2 text-sm border-b border-border">
            <span className="text-muted-foreground">Currency: INDIA (INR)</span>
            <span className="text-muted-foreground">Need a Stylist?</span>
          </div>
          
          {/* Main nav */}
          <div className="flex items-center justify-between py-4">
            {/* Main categories */}
            <div className="flex space-x-8">
              <Button variant="ghost" className="text-foreground font-medium border-b-2 border-primary">
                FASHION
              </Button>
              <Button variant="ghost" className="text-muted-foreground font-medium">
                BEAUTY
              </Button>
              <Button variant="ghost" className="text-muted-foreground font-medium">
                HOME
              </Button>
            </div>

            {/* Logo */}
            <div className="font-display text-2xl font-bold text-foreground tracking-wider">
              FASHION FORGE
            </div>

            {/* Icons and Login Buttons */}
            <div className="flex items-center space-x-4">
              <Search
                className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => navigate("/search")}
              />
              <Heart
                className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => {
                  // Navigate to wishlist or handle favorite functionality
                  console.log("Heart clicked - Add wishlist functionality");
                }}
              />
              <ShoppingBag
                className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => {
                  // Navigate to cart page
                  console.log("Cart clicked - Add cart functionality");
                }}
              />

              {/* Login Button */}
              <Button
                variant="ghost"
                className="text-sm font-medium flex items-center space-x-1"
                onClick={() => navigate("/login-new")}
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Button>

              {/* Sign Up Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="text-sm font-medium flex items-center space-x-1">
                    <span>Sign Up</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => navigate("/signup/customer")}>
                    Customer Sign-Up
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/signup/designer")}>
                    Designer Sign-Up
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/signup/mentor")}>
                    Mentor Sign-Up
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/signup/model")}>
                    Model Sign-Up
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Sub navigation */}
          <div className="flex items-center justify-center space-x-8 py-3 border-t border-border text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground">New</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Trunkshows</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Edits</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Designers</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Clothing</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Dresses</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Shoes</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Bags</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Jewelry</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Accessories</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Sale</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Stylists</a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;