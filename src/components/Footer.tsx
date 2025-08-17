import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-luxury-black border-t border-luxury-gold/30 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left: Logo & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center">
                <span className="text-luxury-black font-bold text-lg">T</span>
              </div>
              <span className="text-luxury-gold font-bold text-xl font-poppins">
                Triocraft Media
              </span>
            </div>
            <p className="text-white/70 max-w-sm">
              Bold Ideas. Smart Strategy. Real Results.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="text-center">
            <h3 className="text-luxury-gold font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-luxury-gold transition-smooth"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Social Icons */}
          <div className="text-center md:text-right">
            <h3 className="text-luxury-gold font-semibold mb-4">Follow Us</h3>
            <div className="flex justify-center md:justify-end space-x-4">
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
                    className="w-10 h-10 border border-luxury-gold/30 rounded-lg flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black hover:border-luxury-gold transition-smooth"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-luxury-gold/20 mt-8 pt-8 text-center">
          <p className="text-white/60">
            © 2025 Triocraft Media. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;