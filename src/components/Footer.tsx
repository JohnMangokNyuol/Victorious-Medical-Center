import { Phone, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Victorious Medical Centre" className="w-14 h-14 rounded-full bg-white p-1" />
              <div>
                <h3 className="font-bold text-lg">Victorious Medical Centre</h3>
                <p className="text-primary-foreground/80 text-sm">Patient Centred, Compassionate Care</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Providing quality healthcare services to our community with compassion, expertise, and dedication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <a href="#home" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Home
              </a>
              <a href="#services" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Services
              </a>
              <a href="#gallery" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Gallery
              </a>
              <a href="#hours" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Operating Hours
              </a>
              <a href="#contact" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-foreground/80" />
                <span className="text-primary-foreground/80">0928800008</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary-foreground/80" />
                <span className="text-primary-foreground/80">Hai Malakal, Opp to Digitel Plaza</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-foreground/80" />
                <span className="text-primary-foreground/80">Open Daily: 8AM - 8PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Victorious Medical Centre. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
