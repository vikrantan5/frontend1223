import { Star, Quote } from "lucide-react";
import designerImage from "@/assets/designer-1.jpg";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Fashion Designer",
      image: designerImage,
      rating: 5,
      text: "FashionForge transformed my career. The platform's tools and community support helped me launch my first collection and connect with amazing clients worldwide.",
    },
    {
      name: "Marcus Thompson",
      role: "Fashion Enthusiast",
      image: designerImage,
      rating: 5,
      text: "The 3D virtual try-on feature is incredible! I can see exactly how clothes will look before purchasing. It's revolutionized my online shopping experience.",
    },
    {
      name: "Isabella Rodriguez",
      role: "Emerging Designer",
      image: designerImage,
      rating: 5,
      text: "The mentorship program and designer networking features are invaluable. I've learned so much from established designers and grown my brand significantly.",
    },
  ];

  const featuredTestimonial = {
    name: "Emma Wilson",
    role: "Senior Fashion Designer at Luxury Brand",
    image: designerImage,
    rating: 5,
    text: "FashionForge is not just a platform; it's a revolution in fashion technology. The AI-powered design tools and virtual runway shows have completely changed how I present my collections. The community here is incredibly supportive and innovative.",
    company: "Luxury Fashion House",
    years: "15+ years experience"
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-sage/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-6">
            What Our Community
            <span className="block text-earth-brown">Says About Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of designers and fashion enthusiasts who are transforming their creative journey with FashionForge.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="mb-16">
          <div className="card-luxury p-8 lg:p-12 text-center max-w-4xl mx-auto">
            <Quote className="w-12 h-12 text-luxury-gold mx-auto mb-6" />
            
            <blockquote className="text-xl lg:text-2xl font-playfair text-primary mb-8 leading-relaxed">
              "{featuredTestimonial.text}"
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <img
                src={featuredTestimonial.image}
                alt={featuredTestimonial.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="font-playfair font-semibold text-lg text-primary">
                  {featuredTestimonial.name}
                </div>
                <div className="text-muted-foreground">
                  {featuredTestimonial.role}
                </div>
                <div className="text-sm text-luxury-gold">
                  {featuredTestimonial.years}
                </div>
              </div>
            </div>
            
            {/* Stars */}
            <div className="flex justify-center mt-4">
              {[...Array(featuredTestimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
              ))}
            </div>
          </div>
        </div>

        {/* Regular Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-luxury p-6 hover-lift">
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              
              {/* Text */}
              <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </blockquote>
              
              {/* Author */}
              <div className="flex items-center space-x-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-playfair font-semibold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl lg:text-4xl font-playfair font-bold text-earth-brown mb-2">
              4.9/5
            </div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-playfair font-bold text-earth-brown mb-2">
              50k+
            </div>
            <div className="text-muted-foreground">Happy Users</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-playfair font-bold text-earth-brown mb-2">
              500+
            </div>
            <div className="text-muted-foreground">Active Designers</div>
          </div>
          <div>
            <div className="text-3xl lg:text-4xl font-playfair font-bold text-earth-brown mb-2">
              10k+
            </div>
            <div className="text-muted-foreground">Collections</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;