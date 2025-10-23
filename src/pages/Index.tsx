import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FashionMallSection from "@/components/FashionMallSection";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import LiveRampwalkSection from "@/components/LiveRampwalkSection";
import Discount from "@/components/Discount";
import Designer from "@/components/Designer";
import Gallery from "@/components/Gallery";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <Discount/>
        <FashionMallSection />
        <AboutSection />
        <Designer/>
        <FeaturesSection />
        <Gallery/>
        <LiveRampwalkSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
