import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/211928800008", "_blank");
  };

  const handleDirections = () => {
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=4.838934044933898,31.607914265869365",
      "_blank"
    );
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contact & Location
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Visit us or get in touch - we're here to help
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-card border-border shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      Hai Malakal, Opposite to Digitel Plaza
                    </p>
                    <p className="text-muted-foreground">Upper Nile, South Sudan</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-600/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone / WhatsApp</h3>
                    <a
                      href="tel:+211928800008"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      0928800008
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Also available for ambulance emergencies
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Emergency Services</h3>
                    <p className="text-muted-foreground">
                      24/7 ambulance and emergency care
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleWhatsAppClick}
                size="lg"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2"
              >
                <Phone className="w-5 h-5" />
                WhatsApp Us
              </Button>
              <Button
                onClick={handleDirections}
                size="lg"
                variant="outline"
                className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
              </Button>
            </div>
          </div>

          {/* Google Map */}
          <div className="h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3957.0!2d31.607914265869365!3d4.838934044933898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNMKwNTAnMjAuMiJOIDMxwrAzNic0OC41IkU!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Victorious Medical Centre Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
