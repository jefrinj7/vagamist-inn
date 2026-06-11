import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { specialOffers } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function SpecialOffers() {
  const { ref, isVisible } = useScrollAnimation();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Exclusive Deals</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Special Packages</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {specialOffers.map((offer) => (
            <div
              key={offer.title}
              className="relative bg-card border border-border rounded-lg p-6 space-y-4 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              {offer.badge && (
                <span className="absolute -top-3 right-4 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                  {offer.badge}
                </span>
              )}
              <h3 className="font-serif text-xl font-bold text-foreground">{offer.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{offer.description}</p>
              <ul className="space-y-2 flex-1">
                {offer.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-accent flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-border">
                <p className="font-serif text-xl font-bold text-primary mb-3">{offer.price}</p>
                <Button onClick={() => scrollTo("#booking")} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Book Package
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
