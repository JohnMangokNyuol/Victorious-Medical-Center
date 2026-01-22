import { Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const hours = [
  { day: "Monday", hours: "8:00 AM - 8:00 PM", isOpen: true },
  { day: "Tuesday", hours: "8:00 AM - 8:00 PM", isOpen: true },
  { day: "Wednesday", hours: "8:00 AM - 8:00 PM", isOpen: true },
  { day: "Thursday", hours: "8:00 AM - 8:00 PM", isOpen: true },
  { day: "Friday", hours: "8:00 AM - 8:00 PM", isOpen: true },
  { day: "Saturday", hours: "9:00 AM - 6:00 PM", isOpen: true },
  { day: "Sunday", hours: "9:00 AM - 4:00 PM", isOpen: true },
];

const OperatingHours = () => {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="hours" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Operating Hours
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're here to serve you throughout the week
          </p>
          <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border shadow-xl overflow-hidden">
            <div className="bg-primary p-6 text-center">
              <Clock className="w-12 h-12 text-primary-foreground mx-auto mb-2" />
              <h3 className="text-xl font-semibold text-primary-foreground">
                Weekly Schedule
              </h3>
              <p className="text-primary-foreground/80 text-sm mt-1">
                Emergency services available 24/7
              </p>
            </div>
            <CardContent className="p-0">
              {hours.map((schedule, index) => (
                <div
                  key={schedule.day}
                  className={`flex items-center justify-between p-4 border-b border-border last:border-b-0 ${
                    schedule.day === today ? "bg-primary/10" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {schedule.isOpen ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-accent" />
                    )}
                    <span
                      className={`font-medium ${
                        schedule.day === today ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {schedule.day}
                      {schedule.day === today && (
                        <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                          Today
                        </span>
                      )}
                    </span>
                  </div>
                  <span className="text-muted-foreground">{schedule.hours}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="mt-8 text-center p-6 bg-accent/10 rounded-2xl border border-accent/20">
            <AlertCircle className="w-8 h-8 text-accent mx-auto mb-3" />
            <h4 className="font-semibold text-foreground mb-2">24/7 Emergency Service</h4>
            <p className="text-muted-foreground text-sm">
              For emergencies, call our ambulance service anytime at{" "}
              <a href="tel:+211928800008" className="text-accent font-semibold hover:underline">
                0928800008
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OperatingHours;
