import { useState } from "react";
import { Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProductCard from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";

const FashionMallSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Dresses", "Coats", "Accessories", "Shoes"];
  
  const products = [
    {
      id: "1",
      name: "Autumn Elegance Dress",
      designer: "Emma Chen",
      price: 299,
      image: product1,
      category: "Dresses",
    },
    {
      id: "2",
      name: "Luxury Brown Coat",
      designer: "Marcus Thompson",
      price: 459,
      image: product2,
      category: "Coats",
    },
    {
      id: "3",
      name: "Sage Evening Gown",
      designer: "Sofia Martinez",
      price: 399,
      image: product1,
      category: "Dresses",
    },
    {
      id: "4",
      name: "Earth Tone Blazer",
      designer: "David Wilson",
      price: 329,
      image: product2,
      category: "Coats",
    },
    {
      id: "5",
      name: "Luxury Scarf Set",
      designer: "Isabella Rose",
      price: 159,
      image: product1,
      category: "Accessories",
    },
    {
      id: "6",
      name: "Designer Heels",
      designer: "Alexandra Kim",
      price: 279,
      image: product2,
      category: "Shoes",
    },
  ];

  const filteredProducts = activeFilter === "All" 
    ? products 
    : products.filter(product => product.category === activeFilter);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-warm-beige/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-6">
            Virtual Fashion Mall
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover curated collections from emerging and established designers worldwide
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for designs, designers, or collections..."
              className="pl-10 h-12 bg-white/70 border-border/50 focus:border-luxury-gold"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" className="h-12 w-12">
              <Filter className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className={`
                px-6 py-2 rounded-full transition-all duration-300
                ${activeFilter === filter 
                  ? 'btn-luxury' 
                  : 'border-earth-brown/30 text-earth-brown hover:bg-earth-brown hover:text-white'
                }
              `}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button className="btn-outline-luxury px-8 py-3">
            View All Collections
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FashionMallSection;