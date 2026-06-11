import { useState } from "react";
import { galleryImages } from "@/data/resort-data";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Navbar from "@/components/resort/Navbar";
import Footer from "@/components/resort/Footer";

export default function GalleryPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];
  const filtered = filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
        {/* Hero Banner */}
        <div className="relative h-[60vh] flex items-end overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
            alt="Resort exterior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div className="relative z-10 container mx-auto px-6 pb-14">
            <p className="tracking-[0.3em] uppercase text-sm font-medium mb-3 text-white/75">Visual Journey</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white">Gallery</h1>
            <div className="w-16 h-0.5 bg-primary mt-4" />
          </div>
        </div>

        {/* Gallery */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Masonry Grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {filtered.map((img, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-lg cursor-pointer break-inside-avoid"
                  onClick={() => setSelected(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                      i % 3 === 0 ? "h-80" : i % 3 === 1 ? "h-64" : "h-72"
                    }`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <span className="absolute bottom-3 left-3 text-white text-xs bg-black/50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
          {selected && (
            <img src={selected} alt="Gallery preview" className="w-full h-auto max-h-[85vh] object-contain" />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
