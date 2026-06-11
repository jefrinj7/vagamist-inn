import { ArrowRight } from "lucide-react";
import { rooms } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useNavigate } from "react-router-dom";

export default function Rooms() {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  const [featured, ...rest] = rooms;

  return (
    <section id="rooms" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-primary tracking-[0.2em] uppercase text-xs font-medium mb-3">Accommodations</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Rooms & Suites</h2>
          </div>
          <button
            onClick={() => navigate("/rooms")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group self-start md:self-auto"
          >
            View All Rooms
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bento grid */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Featured large card — spans 2 cols, 2 rows */}
          <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl cursor-pointer h-80 md:h-auto min-h-[480px]">
            <img
              src={featured.images[0]}
              alt={featured.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="text-xs text-primary/90 tracking-[0.2em] uppercase font-medium">Featured</span>
              <h3 className="font-serif text-3xl font-bold text-white mt-1">{featured.name}</h3>
              <p className="text-white/60 text-sm mt-2 line-clamp-2 max-w-sm">{featured.description}</p>
              <div className="flex items-center justify-between mt-5">
                {/* <p className="font-serif text-2xl font-bold text-primary">
                  ${featured.price}<span className="text-sm font-normal text-white/50">/night</span>
                </p> */}
                <button
                  onClick={() => navigate("/rooms")}
                  className="flex items-center gap-2 text-white/80 hover:text-primary text-sm transition-colors group/btn"
                >
                  Details
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Three smaller cards */}
          {rest.map((room) => (
            <div
              key={room.name}
              className="group relative overflow-hidden rounded-2xl cursor-pointer min-h-[220px]"
              onClick={() => navigate("/rooms")}
            >
              <img
                src={room.images[0]}
                alt={room.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-serif text-lg font-semibold text-white">{room.name}</h3>
                {/* <p className="font-serif text-base font-bold text-primary mt-1">
                  ${room.price}<span className="text-xs font-normal text-white/50">/night</span>
                </p> */}
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="relative overflow-hidden rounded-2xl bg-foreground cursor-pointer min-h-[220px] flex flex-col items-center justify-center gap-4 group hover:bg-primary transition-colors duration-500"
            onClick={() => navigate("/rooms")}
          >
            <p className="font-serif text-xl font-semibold text-background/90 text-center px-6">
              Explore All Accommodations
            </p>
            <div className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center group-hover:border-white transition-colors">
              <ArrowRight className="h-4 w-4 text-background/70 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
