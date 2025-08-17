import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const PortfolioSection = () => {
  const projects = [
    {
      title: "E-commerce Growth Campaign",
      client: "Fashion Retailer",
      description: "Increased online sales by 300% through strategic social media and PPC campaigns.",
      image: "/api/placeholder/400/300",
      results: "+300% Sales"
    },
    {
      title: "Brand Identity Redesign",
      client: "Tech Startup",
      description: "Complete brand transformation that led to successful Series A funding.",
      image: "/api/placeholder/400/300",
      results: "$2M Funding"
    },
    {
      title: "Local SEO Domination",
      client: "Restaurant Chain",
      description: "Achieved #1 local search rankings across 15 locations in 6 months.",
      image: "/api/placeholder/400/300",
      results: "#1 Rankings"
    },
    {
      title: "Social Media Revolution",
      client: "Chocolovemau",
      description: "Transformed their social presence with engaging content and strategic campaigns.",
      image: "/api/placeholder/400/300",
      results: "+250% Engagement"
    },
    {
      title: "Content Marketing Success",
      client: "SaaS Platform",
      description: "Organic traffic growth through comprehensive content strategy and SEO optimization.",
      image: "/api/placeholder/400/300",
      results: "+400% Traffic"
    },
    {
      title: "Conversion Optimization",
      client: "Service Business",
      description: "Website redesign and CRO strategies that doubled conversion rates.",
      image: "/api/placeholder/400/300",
      results: "+200% Conversions"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            Our Work in Action
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Real results for real businesses. See how we've helped brands achieve remarkable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border-2 border-luxury-gold/30 bg-gradient-to-b from-luxury-black to-luxury-black/80 hover:border-luxury-gold/60 transition-smooth"
            >
              {/* Project Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-luxury-gold/20 to-luxury-gold/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-smooth"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-2 border-luxury-gold/50 rounded-full flex items-center justify-center">
                    <ExternalLink className="text-luxury-gold" size={24} />
                  </div>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-luxury-gold font-semibold text-sm">
                    {project.client}
                  </span>
                  <span className="bg-luxury-gold/20 text-luxury-gold px-3 py-1 rounded-full text-xs font-semibold">
                    {project.results}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 font-poppins">
                  {project.title}
                </h3>
                
                <p className="text-white/70 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none shadow-glow"></div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="xl">
            View Full Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;