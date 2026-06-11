import { experiences } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Experiences() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experiences" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Curated For You</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Unforgettable Experiences</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`group relative overflow-hidden rounded-lg ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""} h-80`}
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/60 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                <h3 className="font-serif text-xl font-bold text-white mb-2">{exp.title}</h3>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
