import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen flex flex-col overflow-hidden">
      {/* Background video — misty Vagamon highlands, falls back to poster image */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        poster="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80"
        autoPlay
        muted
        loop
        playsInline
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />
      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />

      {/* Main content — centered */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-3xl mx-auto">

          {/* Poetic headline */}
          <h1
            className="font-serif italic font-normal text-white text-5xl md:text-6xl lg:text-7xl leading-tight mb-5 animate-fade-in-up"
            style={{ animationDelay: "0.2s", opacity: 0 }}
          >
            VagaNest Inn
          </h1>

          {/* Gold accent rule under headline */}
          <div
            className="w-14 h-0.5 bg-primary mx-auto mb-7 animate-scale-in"
            style={{ animationDelay: "0.38s", opacity: 0 }}
          />

          {/* Descriptive paragraph */}
          <p
            className="text-white/70 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10 animate-fade-in-up"
            style={{ animationDelay: "0.5s", opacity: 0 }}
          >
            There is a place where the air tastes like freedom and the mist knows your name.
            VagaNest Inn sits quiet in the highlands of Vagamon, waiting for those who understand
            that the best rooms are the ones that feel like coming home.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.68s", opacity: 0 }}
          >
            {/* Primary CTA — brand gold */}
            <Button
              onClick={() => scrollTo("#contact")}
              size="lg"
              className="w-full sm:w-auto px-8 h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-sm tracking-wide font-medium shadow-lg shadow-primary/30"
            >
              Enquire Now
            </Button>
            {/* Secondary CTA — gold outline */}
            <Button
              onClick={() => scrollTo("#rooms")}
              size="lg"
              className="w-full sm:w-auto px-8 h-12 bg-transparent border border-primary/70 text-white hover:bg-primary/10 hover:border-primary text-sm tracking-wide font-medium"
            >
              Explore Rooms
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator — centered at bottom */}
      <button
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 hover:text-white transition-colors animate-bounce-gentle"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-7 w-7" />
      </button>
    </section>
  );
}
