import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import saleBanner from "@/assets/sale-banner.jpg";

const FashionMallSection = () => {
  const saleOffers = [
    {
      title: "WINTER COLLECTION",
      discount: "UP TO 70% OFF",
      description: "Luxury coats and accessories",
      gradient: "from-[#f8f5f0] via-[#e8f8f2] to-[#bfa16a]",
      border: "border-[#bfa16a]"
    },
    {
      title: "DESIGNER HANDBAGS",
      discount: "50% OFF",
      description: "Premium leather collections",
      gradient: "from-[#e8f8f2] via-[#f8f5f0] to-[#a7c7a3]",
      border: "border-[#a7c7a3]"
    },
    {
      title: "SILK SCARVES",
      discount: "BUY 2 GET 1 FREE",
      description: "Artisan crafted designs",
      gradient: "from-[#bfa16a] via-[#e8f8f2] to-[#f8f5f0]",
      border: "border-[#e8f8f2]"
    }
  ];

  const brandLogos = [
    "GUCCI", "PRADA", "VERSACE", "DOLCE & GABBANA", "VALENTINO", 
    "BOTTEGA VENETA", "SAINT LAURENT", "BALENCIAGA", "GIVENCHY", "FENDI"
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Sale offers section */}
        <div className="mb-16">
          <h2 className="font-display text-4xl font-bold text-center mb-12 text-foreground">
            Latest Offers
          </h2>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {saleOffers.map((offer, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <Card
                    className={`bg-gradient-to-br ${offer.gradient} ${offer.border} border-2 p-8 text-center text-fashion-charcoal min-h-[320px] flex flex-col justify-center rounded-2xl shadow-xl transition-transform duration-200 hover:scale-105 hover:shadow-2xl relative group overflow-hidden`}
                    style={{boxShadow: '0 8px 32px 0 rgba(191,161,106,0.10)'}}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#bfa16a]/60 via-transparent to-transparent pointer-events-none" />
                    <h3 className="font-display text-2xl font-bold mb-4 tracking-wide drop-shadow-sm group-hover:text-[#a67c52] transition-colors duration-200">{offer.title}</h3>
                    <p className="text-4xl font-extrabold mb-4 tracking-tight group-hover:text-[#388e6c] transition-colors duration-200">{offer.discount}</p>
                    <p className="text-lg mb-6 group-hover:text-[#7c6a58] transition-colors duration-200">{offer.description}</p>
                    <Button 
                      variant="outline" 
                      className="border-[#a67c52] text-[#a67c52] hover:bg-[#a67c52] hover:text-white mx-auto font-semibold tracking-wide px-6 py-2 rounded-lg shadow-sm transition-all duration-200"
                    >
                      Shop Now
                    </Button>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Brand partners section */}
        <div className="border-t border-b border-border py-14 bg-gradient-to-r from-[#f8f5f0] via-[#f3ede7] to-[#f8f5f0]">
          <h3 className="font-display text-2xl font-bold text-center mb-10 text-[#a67c52] tracking-wider drop-shadow-sm">
            Our Brand Partners
          </h3>
          <Carousel
            key={brandLogos.join('-')}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 1800,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {brandLogos.map((brand, index) => (
                <CarouselItem key={index} className="basis-1/3 md:basis-1/5 lg:basis-1/6">
                  <div className="p-4 text-center transition-transform duration-200 hover:scale-105">
                    <div className="bg-gradient-to-br from-[#f8f5f0] via-[#f3ede7] to-[#e7dbc7] rounded-2xl p-6 min-h-[80px] flex items-center justify-center shadow-lg border border-[#e7dbc7] group hover:from-[#f3ede7] hover:to-[#bfa16a] hover:border-[#bfa16a] transition-all duration-200">
                      <span className="font-display font-bold text-[#a67c52] text-lg tracking-wide group-hover:text-[#bfa16a] transition-colors duration-200 uppercase">
                        {brand}
                      </span>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FashionMallSection;