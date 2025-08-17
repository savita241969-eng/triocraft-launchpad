import { Button } from "@/components/ui/button";
import { 
  Share2, 
  Search, 
  Palette, 
  PenTool, 
  Target, 
  Globe 
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Engage your audience across all platforms with compelling content and strategic campaigns."
    },
    {
      icon: Search,
      title: "SEO",
      description: "Boost your search rankings and drive organic traffic with proven optimization strategies."
    },
    {
      icon: Palette,
      title: "Branding & Design",
      description: "Create memorable brand identities that resonate with your target audience."
    },
    {
      icon: PenTool,
      title: "Content Marketing",
      description: "Tell your story through compelling content that converts prospects into customers."
    },
    {
      icon: Target,
      title: "PPC Advertising",
      description: "Maximize ROI with targeted advertising campaigns across Google, Facebook, and more."
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Build high-performing websites that drive conversions and deliver exceptional user experiences."
    }
  ];

  return (
    <section id="services" className="py-20 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            Our Expertise
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            We offer comprehensive digital marketing solutions to help your business thrive in the digital landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border-2 border-luxury-gold/30 bg-luxury-black hover:bg-luxury-gold/5 transition-smooth gold-glow cursor-pointer"
              >
                <div className="w-16 h-16 bg-luxury-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-luxury-gold/20 transition-smooth">
                  <IconComponent className="text-luxury-gold" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-luxury-gold mb-4 font-poppins">
                  {service.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="hero" size="xl">
            Explore All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;