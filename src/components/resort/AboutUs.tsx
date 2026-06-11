import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import aerialView from "@/assets/about/DSC04915.jpg.jpeg";

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "Luxury Rooms" },
  { value: "98%", label: "Guest Satisfaction" },
];

export default function AboutUs() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="bg-background overflow-hidden">
      <div
        ref={ref}
        className={`flex flex-col lg:flex-row min-h-[85vh] transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Left: full-bleed image */}
        <div className="lg:w-[55%] relative min-h-[50vh] lg:min-h-full">
          <img
            src={aerialView}
            alt="Vaganest Inn aerial view"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          {/* Subtle right-fade into background */}
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-background hidden lg:block" />
        </div>

        {/* Right: editorial text */}
        <div className="lg:w-[45%] flex flex-col justify-center px-8 md:px-14 py-20">
          <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-6">Our Story</p>

          {/* Pull-quote */}
          <blockquote className="font-serif text-2xl md:text-3xl italic text-foreground leading-snug mb-8 border-l-2 border-primary pl-5">
            "Where misty hills meet serene valleys, every stay becomes a story worth telling."
          </blockquote>

          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            Vaganest Inn was born from a vision to create a sanctuary that harmonizes luxury with the raw beauty of nature.
            Nestled in the highlands of Vagamon, we offer an escape from the ordinary.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-12">
            Every detail — from the locally sourced materials in our architecture to the organic ingredients in our
            cuisine — reflects our commitment to sustainability, authenticity, and the art of hospitality.
          </p>

          {/* Stats band */}
          <div className="flex divide-x divide-border">
            {stats.map((s) => (
              <div key={s.label} className="flex-1 pr-6 first:pl-0 pl-6">
                <p className="font-serif text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-muted-foreground text-xs tracking-wide mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
