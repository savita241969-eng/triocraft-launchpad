import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-luxury-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            Let's Build Your Digital Success Story
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Ready to take your business to the next level? Get in touch with our team of experts today.
          </p>
        </div>

        {/* Golden Frame Border */}
        <div className="border-2 border-luxury-gold/40 rounded-3xl p-8 md:p-12 bg-luxury-black/50 backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-luxury-gold mb-6 font-poppins">
                Get in Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center">
                    <Mail className="text-luxury-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email us at</p>
                    <p className="text-white font-medium">hello@triocraftmedia.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center">
                    <Phone className="text-luxury-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Call us at</p>
                    <p className="text-white font-medium">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center">
                    <MapPin className="text-luxury-gold" size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Visit our office</p>
                    <p className="text-white font-medium">Mumbai, Maharashtra, India</p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="pt-8">
                <p className="text-luxury-gold font-semibold mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  {[
                    { icon: Facebook, href: "#" },
                    { icon: Twitter, href: "#" },
                    { icon: Instagram, href: "#" },
                    { icon: Linkedin, href: "#" },
                  ].map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-smooth hover:scale-110"
                      >
                        <IconComponent size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-luxury-gold mb-6 font-poppins">
                Send us a Message
              </h3>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Your Name"
                      className="bg-luxury-black/50 border-2 border-luxury-gold/30 text-white placeholder:text-white/50 focus:border-luxury-gold h-12"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email"
                      className="bg-luxury-black/50 border-2 border-luxury-gold/30 text-white placeholder:text-white/50 focus:border-luxury-gold h-12"
                    />
                  </div>
                </div>

                <div>
                  <Input
                    placeholder="Subject"
                    className="bg-luxury-black/50 border-2 border-luxury-gold/30 text-white placeholder:text-white/50 focus:border-luxury-gold h-12"
                  />
                </div>

                <div>
                  <Textarea
                    placeholder="Tell us about your project..."
                    rows={5}
                    className="bg-luxury-black/50 border-2 border-luxury-gold/30 text-white placeholder:text-white/50 focus:border-luxury-gold resize-none"
                  />
                </div>

                <Button variant="hero" size="xl" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;