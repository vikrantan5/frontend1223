import { Button } from "@/components/ui/button";
import heroModel1 from "@/assets/hero-model-1.jpg";
import heroModel2 from "@/assets/hero-model-2.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero"></div>
      
      {/* Left model */}
      <div className="absolute left-0 top-0 w-1/3 h-full">
        <img 
          src={heroModel1} 
          alt="Autumn Fashion Model"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Right model */}
      <div className="absolute right-0 top-0 w-1/3 h-full">
        <img 
          src={heroModel2} 
          alt="Designer Fashion Model"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Center content */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="text-center max-w-2xl p-12 rounded-2xl shadow-2xl border border-[#bfa16a] backdrop-blur-md" style={{background: 'linear-gradient(135deg, #e8f8f2 0%, #f8e7c9 60%, #bfa16a 100%)'}}>
              <p className="text-sm font-semibold text-[#a67c52] mb-4 tracking-widest uppercase drop-shadow-sm" style={{letterSpacing: '0.15em'}}>AUTUMNAL ENERGY</p>
              <h1 className="font-display text-6xl font-extrabold text-[#2d1c0f] mb-6 leading-tight drop-shadow-md" style={{letterSpacing: '-0.03em'}}>JOHANNA<br />ORTIZ</h1>
              <p className="text-lg text-[#7c6a58] mb-8 leading-relaxed" style={{textShadow: '0 1px 8px #f3ede7'}}>The Colombian talent channels a '70s vibe<br />through warm tones and sweeping silks.</p>
              <Button 
                className="bg-[#a67c52] border-2 border-[#a67c52] text-white hover:bg-[#2d1c0f] hover:border-[#2d1c0f] hover:text-[#f8e7c9] font-semibold tracking-wider px-8 py-3 shadow-md transition-all duration-200"
              >
                SHOP NOW
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button className="absolute left-8 top-1/2 transform -translate-y-1/2 text-fashion-cream hover:text-fashion-gold transition-colors z-20">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button className="absolute right-8 top-1/2 transform -translate-y-1/2 text-fashion-cream hover:text-fashion-gold transition-colors z-20">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
};

export default HeroSection;