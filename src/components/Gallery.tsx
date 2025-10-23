import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import customer1 from "@/assets/customer-1.jpg";
import runwayModel from "@/assets/runway-model.jpg";

const TestimonialsSection = () => {
 const galleryItems = [
  {
    type: "Customer",
    name: "Sarah Johnson",
    src: "https://images.unsplash.com/photo-1565537222174-2a43ca1c3462?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Absolutely stunning dress for my gallery opening. The quality is exceptional!"
  },
  {
    type: "Runway",
    name: "Milan Fashion Week 2024",
    src: "https://images.unsplash.com/photo-1584833282262-7738934bc700?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Behind the scenes at our exclusive runway show featuring emerging designers."
  },
  {
    type: "Event",
    name: "Fashion Gala",
    src: "https://plus.unsplash.com/premium_photo-1702058272922-0f27aad9ad08?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Our annual charity fashion gala raised over $100k for emerging designers."
  },
  {
    type: "Designer",
    name: "Atelier Showcase",
    src: "https://images.unsplash.com/photo-1640941937340-3e352ae7ed52?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Exclusive preview of our latest designer collaboration collection."
  },
  {
    type: "Customer",
    name: "Emma Williams",
    src: "https://images.unsplash.com/photo-1602303832953-05d841ee21f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "The personal styling service transformed my wardrobe. Highly recommend!"
  },
  {
    type: "Runway",
    name: "Paris Collection",
    src: "https://plus.unsplash.com/premium_photo-1717529137991-510ad3be15d9?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Exclusive backstage moments from Paris Fashion Week with our featured designers."
  }
];


  return (
  <section className="py-16 bg-gradient-to-br from-[#e7dbc7] via-[#bfe3d0] to-[#a7c7a3]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
            Fashion Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our world of fashion through the lens of our customers, events, runway shows, 
            and behind-the-scenes moments with renowned designers and models.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3500,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {galleryItems.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="bg-card overflow-hidden h-full">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src={item.src} 
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-fashion-gold text-fashion-charcoal text-xs font-medium px-2 py-1 rounded">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold mb-2 text-foreground">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;