import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Plane, ShieldCheck, Clock, Utensils, Stethoscope, MapPin } from "lucide-react";

const conveniences = [
  {
    icon: Plane,
    title: "Airport Pickup & Drop",
    description: "Complimentary luxury transfers from the nearest airport. Pre-book with your reservation for a seamless arrival.",
  },
  {
    icon: Clock,
    title: "24/7 Front Desk",
    description: "Round-the-clock concierge and front desk service for check-in flexibility, late arrivals, and guest assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    description: "CCTV surveillance, in-room safes, and 24-hour security to ensure peace of mind throughout your stay.",
  },
  {
    icon: Utensils,
    title: "Room Service & Dining",
    description: "In-room dining available all day with a curated menu of local and international cuisines.",
  },
  {
    icon: Stethoscope,
    title: "On-Call Medical Aid",
    description: "First-aid facilities on-site and quick access to nearby hospitals for any medical emergencies.",
  },
  {
    icon: MapPin,
    title: "Tour & Travel Desk",
    description: "Our dedicated travel desk helps plan local sightseeing, cab bookings, and curated day trips.",
  },
];

export default function GuestConveniences() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="conveniences" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-14">
          <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Your Comfort, Our Priority</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Guest Conveniences</h2>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 transition-all duration-1000 divide-y divide-border border-t border-border ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {conveniences.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-6 py-8 px-4 hover:bg-secondary/20 transition-colors duration-300 group"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mt-0.5">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-foreground mb-1.5">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
