import { Sparkles, Scan, Palette, Users, Video, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import virtualTryoutImage from "@/assets/virtual-tryout.jpg";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Scan className="w-8 h-8" />,
      title: "3D Virtual Trial Room",
      description: "Experience our revolutionary 3D fitting technology. Try on any outfit virtually with accurate sizing and realistic fabric simulation.",
      image: virtualTryoutImage,
      gradient: "from-sage to-luxury-gold",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Text-to-Design AI",
      description: "Transform your ideas into stunning fashion designs using our advanced AI. Simply describe your vision and watch it come to life.",
      image: virtualTryoutImage,
      gradient: "from-earth-brown to-accent",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Designer Networking",
      description: "Connect with industry professionals, find mentors, and collaborate with fellow designers in our exclusive community.",
      image: virtualTryoutImage,
      gradient: "from-luxury-gold to-sage",
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "Live Rampwalks",
      description: "Attend exclusive fashion shows, vote for your favorites, and interact with designers in real-time virtual events.",
      image: virtualTryoutImage,
      gradient: "from-accent to-earth-brown",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Design Competitions",
      description: "Showcase your talent in monthly design contests, win prizes, and gain recognition in the fashion community.",
      image: virtualTryoutImage,
      gradient: "from-sage to-earth-brown",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Festive Collections",
      description: "Discover seasonal and festive fashion collections curated by top designers for every special occasion.",
      image: virtualTryoutImage,
      gradient: "from-luxury-gold to-accent",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-warm-beige/20 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-6 h-6 text-luxury-gold mr-2" />
            <span className="text-luxury-gold font-medium tracking-wide uppercase text-sm">
              Platform Features
            </span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-6">
            Revolutionary Fashion
            <span className="block text-earth-brown">Technology</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience the future of fashion with our cutting-edge platform designed for creators, designers, and fashion enthusiasts.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="card-luxury hover-lift p-0 overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-80`}></div>
                
                {/* Icon */}
                <div className="absolute top-6 left-6 w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-playfair font-bold text-xl text-primary mb-3 group-hover:text-earth-brown transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <Button variant="ghost" className="text-earth-brown hover:text-luxury-gold p-0 h-auto font-medium">
                  Learn More →
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Button className="btn-luxury px-8 py-4 text-lg">
              Start Creating Today
            </Button>
            <Button className="btn-outline-luxury px-8 py-4 text-lg">
              Explore Features
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;