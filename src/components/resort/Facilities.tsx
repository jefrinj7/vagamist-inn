import { Wifi, Car, Presentation, ShieldCheck } from "lucide-react";
import { facilities } from "@/data/resort-data";

const iconComponents: Record<string, React.ElementType> = {
  Wifi, Car, Presentation, ShieldCheck,
};

export default function Facilities() {
  return (
    <section id="facilities" className="py-16 bg-secondary/40 border-y border-border">
      <div className="container mx-auto px-6">
        {/* Section label */}
        <p className="text-center text-primary tracking-[0.25em] uppercase text-xs font-medium mb-10">
          Facilities & Amenities
        </p>

        {/* Horizontal feature bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border divide-y lg:divide-y-0 border border-border rounded-xl overflow-hidden">
          {facilities.map((item) => {
            const Icon = iconComponents[item.icon];
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center px-6 py-8 bg-background hover:bg-card transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-serif text-base font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
