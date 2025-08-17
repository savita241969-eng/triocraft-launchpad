import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Shradha",
      company: "Chocolovemau",
      position: "Founder",
      content: "Triocraft Media transformed our online presence completely. Their creativity and strategic approach brought real, measurable results to our chocolate business.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      company: "TechInnovate Solutions",
      position: "CEO",
      content: "The team's expertise in digital marketing is unmatched. They helped us achieve a 400% increase in qualified leads within just 6 months.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      company: "Elegant Interiors",
      position: "Marketing Director",
      content: "Professional, creative, and results-driven. Triocraft Media doesn't just promise results – they deliver them consistently.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      company: "GrowthCo",
      position: "Founder",
      content: "Working with Triocraft was a game-changer for our startup. Their strategic insights and execution helped us secure Series A funding.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            What Our Clients Say
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 bg-white rounded-2xl shadow-luxury border-2 border-luxury-gold/20 hover:border-luxury-gold/40 hover:shadow-gold transition-smooth group"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
                  <Quote className="text-luxury-black" size={16} />
                </div>
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-luxury-gold fill-current"
                    size={18}
                  />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="border-t border-luxury-gold/20 pt-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center">
                    <span className="text-luxury-black font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-luxury-black">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {testimonial.position}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none shadow-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;