import { Star } from "lucide-react";
import { testimonials } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const featured = testimonials.filter((t) => t.rating === 5).slice(0, 2);

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-neutral-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Guest Reviews</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-50">
            What Our Guests <span className="italic font-normal">Say</span>
          </h2>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {featured.map((t, i) => (
            <div
              key={t.name}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-10 flex flex-col justify-between gap-8 hover:border-primary/30 transition-colors duration-500"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Large decorative quote */}
              <span className="absolute top-6 right-8 font-serif text-8xl text-primary/15 leading-none select-none">
                "
              </span>

              {/* Review text */}
              <p className="font-serif text-xl md:text-2xl italic text-neutral-200 leading-relaxed relative z-10">
                "{t.review}"
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-serif font-semibold text-neutral-50">{t.name}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{t.location}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`h-3.5 w-3.5 ${j < t.rating ? "fill-primary text-primary" : "text-white/20"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
