import { Award, Zap, Eye, TrendingUp } from "lucide-react";

const WhyChooseSection = () => {
  const advantages = [
    {
      icon: Award,
      title: "Experience",
      description: "Years of proven expertise in digital marketing across diverse industries."
    },
    {
      icon: Zap,
      title: "Creativity",
      description: "Innovative solutions that make your brand stand out from the competition."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "Clear communication and detailed reporting on all our campaigns and strategies."
    },
    {
      icon: TrendingUp,
      title: "Results",
      description: "Data-driven approaches that deliver measurable growth and ROI for your business."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            The Triocraft Advantage
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            What sets us apart in the digital marketing landscape and why leading brands choose us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage, index) => {
            const IconComponent = advantage.icon;
            return (
              <div key={index} className="text-center group">
                {/* Divider Line */}
                {index > 0 && (
                  <div className="hidden lg:block absolute left-0 top-1/2 w-px h-16 bg-luxury-gold/30 transform -translate-y-1/2"></div>
                )}
                
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-gold group-hover:shadow-glow transition-smooth group-hover:scale-110">
                    <IconComponent className="text-luxury-black" size={36} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-luxury-black mb-4 font-poppins">
                    {advantage.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Golden divider lines between items on desktop */}
        <div className="hidden lg:block relative">
          <div className="absolute top-1/2 left-1/4 w-px h-16 bg-luxury-gold/30 transform -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-1/2 w-px h-16 bg-luxury-gold/30 transform -translate-y-1/2"></div>
          <div className="absolute top-1/2 left-3/4 w-px h-16 bg-luxury-gold/30 transform -translate-y-1/2"></div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;