import { Sparkles, Users, Palette, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-studio.jpg";

const AboutSection = () => {
  const features = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Creative Innovation",
      description: "Empowering designers with cutting-edge tools and platforms to bring their visions to life."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Global Community",
      description: "Connecting fashion enthusiasts, designers, and industry professionals worldwide."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence Standard",
      description: "Maintaining the highest quality standards in fashion design and customer experience."
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <div className="flex items-center mb-6">
              <Sparkles className="w-6 h-6 text-luxury-gold mr-2" />
              <span className="text-luxury-gold font-medium tracking-wide uppercase text-sm">
                About FashionForge
              </span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-6 leading-tight">
              Where Fashion
              <span className="block text-earth-brown">
                Meets Innovation
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              FashionForge is revolutionizing the fashion industry by creating a comprehensive platform that bridges the gap between designers and fashion enthusiasts. We believe that great design should be accessible, discoverable, and celebrated.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-sage/20 flex items-center justify-center text-earth-brown">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-primary mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-luxury">
                Learn More About Us
              </Button>
              <Button className="btn-outline-luxury">
                Meet Our Designers
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-slide-in-right">
            <div className="relative">
              <img
                src={aboutImage}
                alt="Fashion Design Studio"
                className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-playfair font-bold text-earth-brown">5+</div>
                    <div className="text-sm text-muted-foreground">Years</div>
                  </div>
                  <div className="w-px h-12 bg-border"></div>
                  <div className="text-center">
                    <div className="text-2xl font-playfair font-bold text-earth-brown">500+</div>
                    <div className="text-sm text-muted-foreground">Designers</div>
                  </div>
                  <div className="w-px h-12 bg-border"></div>
                  <div className="text-center">
                    <div className="text-2xl font-playfair font-bold text-earth-brown">50k+</div>
                    <div className="text-sm text-muted-foreground">Designs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;