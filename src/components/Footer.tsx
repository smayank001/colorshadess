import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      {/* Brush stroke divider */}
      <div className="w-full -mt-1">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,20 C300,60 600,0 900,30 C1100,50 1300,10 1440,40 L1440,0 L0,0 Z"
            fill="hsl(var(--beige))"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-4">
              Colors <span className="text-gold">& </span>Shades
            </h3>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
              Institute of Drawing & Painting. Nurturing creativity and
              artistic expression since 2015.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 font-body text-sm text-primary-foreground/70">
              <p className="flex items-center gap-2">
                <Phone size={16} /> +91 98765 43210
              </p>
              <p className="flex items-center gap-2">
                <Mail size={16} /> hello@colorsandshades.in
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} /> Art Lane, Creative City
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/15 text-center">
          <p className="font-body text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} Colors & Shades – Institute of Drawing & Painting. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
