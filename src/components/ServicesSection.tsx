import {
  Stethoscope,
  Bed,
  UserCheck,
  Pill,
  FlaskConical,
  Smile,
  Eye,
  Baby,
  Scan,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Stethoscope,
    title: "Minor Surgeries",
    description: "Safe and professional minor surgical procedures",
  },
  {
    icon: Bed,
    title: "Inpatient Care",
    description: "Comfortable rooms with 24/7 nursing care",
  },
  {
    icon: UserCheck,
    title: "Outpatient Care",
    description: "Comprehensive consultations and treatments",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    description: "Fully stocked with quality medications",
  },
  {
    icon: FlaskConical,
    title: "Laboratory",
    description: "Accurate diagnostic testing services",
  },
  {
    icon: Smile,
    title: "Dental",
    description: "Complete dental care and treatments",
  },
  {
    icon: Eye,
    title: "Optical",
    description: "Eye examinations and vision care",
  },
  {
    icon: Baby,
    title: "Maternity",
    description: "Safe deliveries and maternal care",
  },
  {
    icon: Scan,
    title: "X-Ray",
    description: "Digital imaging and diagnostics",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive healthcare services delivered with excellence and compassion
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
