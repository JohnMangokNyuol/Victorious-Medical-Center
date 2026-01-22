import { Phone, MapPin, Ambulance } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/211928800008", "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+211928800008";
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-medical-blue-light via-background to-medical-red-light pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <img 
            src={logo} 
            alt="Victorious Medical Centre" 
            className="w-40 h-40 md:w-52 md:h-52 mx-auto mb-8 shadow-2xl rounded-full animate-fade-in"
          />

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Victorious Medical Centre
          </h1>

          <p className="text-xl md:text-2xl text-primary font-semibold mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Patient Centred, Compassionate Care
          </p>

          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Providing quality healthcare services to our community with compassion, expertise, and dedication.
          </p>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="bg-card p-4 rounded-xl shadow-lg border border-border flex items-center gap-3 justify-center">
              <Phone className="w-6 h-6 text-primary" />
              <div className="text-left">
                <p className="text-sm text-muted-foreground">Phone / WhatsApp</p>
                <p className="font-semibold text-foreground">0928800008</p>
              </div>
            </div>

            <div className="bg-card p-4 rounded-xl shadow-lg border border-border flex items-center gap-3 justify-center">
              <Ambulance className="w-6 h-6 text-accent" />
              <div className="text-left">
                <p className="text-sm text-muted-foreground">Ambulance</p>
                <p className="font-semibold text-foreground">0928800008</p>
              </div>
            </div>

            <div className="bg-card p-4 rounded-xl shadow-lg border border-border flex items-center gap-3 justify-center">
              <MapPin className="w-6 h-6 text-primary" />
              <div className="text-left">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold text-foreground">Hai Malakal</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 gap-2"
            >
              <Phone className="w-5 h-5" />
              Book via WhatsApp
            </Button>
            <Button
              onClick={handleCallClick}
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
