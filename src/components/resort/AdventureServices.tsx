import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type Service = {
  label: string;
  title: string;
  description: string;
  image: string;
  tag: string;
};

const services: Service[] = [
  {
    label: "Trekking",
    tag: "01",
    title: "Guided trails through mountain wilderness",
    description:
      "Navigate ancient paths with experienced guides who know every ridge and valley. Breathe in the crisp air through mist-covered peaks, hidden waterfalls, and untouched forest trails unique to Vagamon.",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80",
  },
  {
    label: "Jeep Off-Roading",
    tag: "02",
    title: "Conquer the terrain, one ridge at a time",
    description:
      "Strap in for thrilling 4×4 expeditions through rugged backcountry. Cross river beds, climb steep hillside tracks, and reach viewpoints no ordinary road can take you to.",
    image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=900&q=80",
  },
];

export default function AdventureServices() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="bg-neutral-900 text-neutral-50 overflow-hidden">
      {/* Section header — compact, left-aligned */}
      <div className="container mx-auto px-6 pt-16 pb-10">
        <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Adventures</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-50 leading-tight">
            Explore beyond <span className="italic font-normal">your room</span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
            Step into the wild — guided treks and thrilling jeep expeditions, each crafted to match your pace.
          </p>
        </div>
      </div>

      {/* Full-bleed side-by-side panels */}
      <div
        ref={ref}
        className={`grid grid-cols-1 lg:grid-cols-2 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {services.map((s, i) => (
          <div
            key={s.label}
            className="relative overflow-hidden cursor-pointer group"
            style={{ height: "520px" }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Background image */}
            <img
              src={s.image}
              alt={s.title}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                hovered === i ? "scale-105" : "scale-100"
              }`}
              loading="lazy"
            />

            {/* Gradient overlay — deeper on hover */}
            <div
              className={`absolute inset-0 transition-all duration-500 ${
                hovered === i
                  ? "bg-gradient-to-t from-black/90 via-black/50 to-black/20"
                  : "bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              }`}
            />

            {/* Divider line between panels (desktop only) */}
            {i === 0 && (
              <div className="hidden lg:block absolute top-0 right-0 w-px h-full bg-white/10 z-10" />
            )}

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 z-10">
              {/* Number tag */}
              <span className="font-serif text-6xl font-bold text-white/10 leading-none select-none mb-2">
                {s.tag}
              </span>

              {/* Label pill */}
              <span className="inline-block self-start text-[10px] text-primary tracking-[0.25em] uppercase font-medium border border-primary/50 px-3 py-1 rounded-full mb-4">
                {s.label}
              </span>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white leading-snug mb-3">
                {s.title}
              </h3>

              {/* Description — slides up on hover */}
              <p
                className={`text-white/60 text-sm leading-relaxed mb-5 transition-all duration-500 ${
                  hovered === i
                    ? "opacity-100 max-h-24 translate-y-0"
                    : "opacity-0 max-h-0 translate-y-3 overflow-hidden"
                }`}
              >
                {s.description}
              </p>

              {/* CTA */}
              <div
                className={`flex items-center gap-2 text-sm font-medium text-primary transition-all duration-300 ${
                  hovered === i ? "opacity-100 translate-x-0" : "opacity-50 -translate-x-1"
                }`}
              >
                Learn More
                <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${hovered === i ? "translate-x-1" : ""}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
