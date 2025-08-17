import { Button } from "@/components/ui/button";
import { Users, Target, Lightbulb } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            Who We Are
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visual */}
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Three interlocking rings representing the three founders */}
              <div className="absolute top-0 left-1/4 w-40 h-40 border-4 border-luxury-gold rounded-full opacity-80"></div>
              <div className="absolute top-12 right-1/4 w-40 h-40 border-4 border-luxury-gold/70 rounded-full opacity-70"></div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-40 border-4 border-luxury-gold/60 rounded-full opacity-60"></div>
              
              {/* Center glow effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-luxury-gold/20 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-luxury-black mb-4">
                Founded by Visionaries
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Triocraft Media was born from the shared vision of three passionate entrepreneurs: 
                <span className="font-semibold text-luxury-gold"> Namita Bajiria</span>, 
                <span className="font-semibold text-luxury-gold"> Savita Khandelwal</span>, and 
                <span className="font-semibold text-luxury-gold"> Kanta Bhama</span>.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Together, we combine decades of experience in digital marketing, creative design, 
                and strategic business growth to deliver exceptional results for our clients.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 rounded-xl bg-white shadow-luxury border border-luxury-gold/10">
                <div className="w-12 h-12 bg-luxury-gold rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <Target className="text-luxury-black" size={24} />
                </div>
                <h4 className="font-semibold text-luxury-black mb-2">Mission</h4>
                <p className="text-gray-600 text-sm">Empowering brands through innovative digital strategies</p>
              </div>

              <div className="text-center p-6 rounded-xl bg-white shadow-luxury border border-luxury-gold/10">
                <div className="w-12 h-12 bg-luxury-gold rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <Lightbulb className="text-luxury-black" size={24} />
                </div>
                <h4 className="font-semibold text-luxury-black mb-2">Vision</h4>
                <p className="text-gray-600 text-sm">Creating digital experiences that drive real growth</p>
              </div>

              <div className="text-center p-6 rounded-xl bg-white shadow-luxury border border-luxury-gold/10">
                <div className="w-12 h-12 bg-luxury-gold rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-luxury-black" size={24} />
                </div>
                <h4 className="font-semibold text-luxury-black mb-2">Values</h4>
                <p className="text-gray-600 text-sm">Transparency, creativity, and measurable results</p>
              </div>
            </div>

            <div className="pt-8">
              <Button variant="default" size="lg">
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;