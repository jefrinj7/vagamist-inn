import { useRef, useState, useEffect } from "react";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { attractions } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function NearbyAttractions() {
  const { ref, isVisible } = useScrollAnimation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => el.removeEventListener("scroll", updateScrollState);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.7;
    el.scrollBy({ left: direction === "right" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-background overflow-hidden">
      {/* Header */}
      <div className="container mx-auto px-6 mb-10">
        <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Nearby</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Discover What <span className="italic font-normal">Surrounds You</span>
          </h2>
          {/* Description + arrow controls side by side */}
          <div className="flex flex-col gap-4 items-start md:items-end">
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm md:text-right">
              From hidden meadows to bustling markets — your next adventure is just minutes away.
            </p>
            {/* Arrow buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll left"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  canScrollLeft
                    ? "border-border text-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
                    : "border-border/40 text-muted-foreground/30 cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                aria-label="Scroll right"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  canScrollRight
                    ? "border-border text-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
                    : "border-border/40 text-muted-foreground/30 cursor-not-allowed"
                }`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable strip */}
      <div
        ref={ref}
        className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto px-6 md:px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] pb-2 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {attractions.map((a, i) => (
            <div
              key={a.name}
              className="group relative flex-shrink-0 w-60 md:w-72 rounded-2xl overflow-hidden cursor-pointer"
              style={{ height: "380px", transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={a.image}
                alt={a.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              {/* Category pill */}
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] font-medium tracking-widest uppercase bg-black/50 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">
                  {a.category}
                </span>
              </div>
              {/* Bottom overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-serif text-lg font-semibold text-white leading-tight">{a.name}</h3>
                <p className="flex items-center gap-1 text-white/60 text-xs mt-1.5">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  {a.distance} from resort
                </p>
              </div>
            </div>
          ))}

          {/* Trailing spacer so last card doesn't hug the edge */}
          <div className="flex-shrink-0 w-4 md:w-6" />
        </div>

        {/* Scroll progress indicator */}
        <div className="container mx-auto px-6 mt-5">
          <div className="w-full max-w-xs h-px bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{
                width: canScrollLeft && canScrollRight
                  ? "50%"
                  : canScrollLeft
                  ? "100%"
                  : "15%",
              }}
            />
          </div>
          <p className="text-muted-foreground/50 text-[11px] tracking-wide mt-2">
            Scroll or use arrows to explore
          </p>
        </div>
      </div>
    </section>
  );
}
