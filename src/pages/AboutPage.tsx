import Navbar from "@/components/resort/Navbar";
import Footer from "@/components/resort/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
        {/* Hero Banner */}
        <div className="relative h-[60vh] flex items-end overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
            alt="Resort aerial view"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div className="relative z-10 container mx-auto px-6 pb-14">
            <p className="tracking-[0.3em] uppercase text-sm font-medium mb-3 text-white/75">Discover</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white">About Us</h1>
            <div className="w-16 h-0.5 bg-primary mt-4" />
          </div>
        </div>

        {/* Content */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
              <div className="space-y-6">
                <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium">Our Story</p>
                <h2 className="font-serif text-4xl font-bold text-foreground leading-tight">
                  A Sanctuary of<br />Timeless Elegance
                </h2>
                <div className="w-16 h-0.5 bg-primary" />
                <p className="text-muted-foreground leading-relaxed">
                  Nestled amidst lush greenery where misty hills meet serene valleys,
                  Vaganest Inn was born from a vision to create a sanctuary that harmonizes luxury with
                  the raw beauty of nature.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Every detail — from the locally sourced materials in our architecture to the organic
                  ingredients in our cuisine — reflects our commitment to sustainability, authenticity,
                  and the art of hospitality.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"
                  alt="Resort aerial view"
                  className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-lg -z-10" />
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-12 mb-24">
              <div className="bg-card border border-border rounded-lg p-10 space-y-4">
                <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium">Our Mission</p>
                <h3 className="font-serif text-2xl font-bold text-foreground">Creating Extraordinary Moments</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver world-class hospitality that transcends expectations, creating personalized 
                  experiences that celebrate nature, culture, and human connection in every interaction.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-10 space-y-4">
                <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium">Our Vision</p>
                <h3 className="font-serif text-2xl font-bold text-foreground">Redefining Luxury Travel</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most sought-after eco-luxury destination, where sustainable practices 
                  and uncompromising quality inspire a new generation of mindful travelers.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "15+", label: "Years of Excellence" },
                { value: "50+", label: "Luxury Rooms" },
                { value: "98%", label: "Guest Satisfaction" },
                { value: "25+", label: "Awards Won" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="font-serif text-4xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      <Footer />
    </div>
  );
}
