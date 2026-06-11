import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { banquetHall } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useNavigate } from "react-router-dom";

const highlights = [
  { value: "500+", label: "Guests Capacity" },
  { value: "3", label: "Flexible Layouts" },
  { value: "10k+", label: "Sq. Ft. of Space" },
];

export default function BanquetHallTeaser() {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <section id="banquet" className="relative overflow-hidden">
      {/* Full-bleed image with deep overlay */}
      <div className="absolute inset-0">
        <img
          src={banquetHall.heroImage}
          alt="Highlands Banquet Hall"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/72" />
        {/* Subtle gold gradient at left */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 container mx-auto px-6 py-24 md:py-32 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-2xl">
          {/* Label */}
          <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-5">
            Events & Celebrations
          </p>

          {/* Headline */}
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {banquetHall.name.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="italic font-normal">
              {banquetHall.name.split(" ").slice(2).join(" ")}
            </span>
          </h2>

          {/* Tagline */}
          <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
            {banquetHall.tagline} — whether it's a grand wedding, gala dinner, or a corporate retreat that redefines expectations.
          </p>

          {/* Stats strip */}
          <div className="flex gap-8 mb-10 border-t border-white/10 pt-8">
            {highlights.map((h) => (
              <div key={h.label}>
                <p className="font-serif text-3xl font-bold text-primary">{h.value}</p>
                <p className="text-white/50 text-xs tracking-wide mt-0.5">{h.label}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => navigate("/banquet")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-11 text-sm tracking-wide gap-2"
            >
              Explore The Venue
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 bg-transparent h-11 px-8 text-sm"
            >
              Enquire for Events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
