import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import designer1 from "@/assets/designer-1.jpg";
import runwayModel from "@/assets/runway-model.jpg";

const AboutSection = () => {
 const designersAndModels = [
  {
    name: "Isabella Martinez",
    role: "Fashion Designer",
    src: "https://plus.unsplash.com/premium_photo-1706727289558-46dd06176137?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Award-winning couture designer specializing in sustainable luxury fashion."
  },
  {
    name: "Sophia Chen",
    role: "Runway Model",
    src: "https://plus.unsplash.com/premium_photo-1695844419305-ceba290b4c53?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "International supermodel featured in Vogue, Harper's Bazaar, and Elle."
  },
  {
    name: "Marco Rosetti",
    role: "Creative Director",
    src: "https://images.unsplash.com/photo-1568015300856-05e12413cb11?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Visionary creative director with 15 years in high-end fashion photography."
  },
  {
    name: "Elena Volkov",
    role: "Fashion Model",
    src: "https://images.unsplash.com/photo-1723913497367-03ea2b196858?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Rising star in the modeling world, featured in major fashion weeks."
  }
];


  return (
  <section className="py-16 bg-gradient-to-br from-[#e7dbc7] via-[#bfe3d0] to-[#a7c7a3]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
            Our Creative Family
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the talented designers, models, and creative minds who bring our fashion vision to life. 
            Each member of our family contributes their unique artistry to create extraordinary fashion experiences.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {designersAndModels.map((person, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="bg-card p-6 h-full">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                    <img 
                      src={person.src} 
                      alt={person.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                    {person.name}
                  </h3>
                  <p className="text-fashion-gold font-medium mb-3">
                    {person.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {person.description}
                  </p>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default AboutSection;