import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/resort-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();
  const [selected, setSelected] = useState<string | null>(null);
  const navigate = useNavigate();

  const [feature, ...others] = galleryImages;
  const grid = others.slice(0, 5);

  return (
    <section id="gallery" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Visual Journey</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Gallery</h2>
          </div>
          <button
            onClick={() => navigate("/gallery")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group self-start md:self-auto"
          >
            Explore Full Gallery
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Editorial grid: 1 large feature left + 5-image sub-grid right */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-3 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Feature image — spans 2 rows */}
          <div
            className="md:col-span-1 md:row-span-2 group relative overflow-hidden rounded-2xl cursor-pointer min-h-[300px] md:min-h-[500px]"
            onClick={() => setSelected(feature.src)}
          >
            <img
              src={feature.src}
              alt={feature.alt}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-2xl" />
            <span className="absolute bottom-4 left-4 text-white text-xs bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              {feature.category}
            </span>
          </div>

          {/* 5-image sub-grid (2-col, spanning right) */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {grid.map((img, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ height: i === 0 ? "240px" : "220px" }}
                onClick={() => setSelected(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-2xl" />
                <span className="absolute bottom-3 left-3 text-white text-xs bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
          {selected && (
            <img src={selected} alt="Gallery preview" className="w-full h-auto max-h-[85vh] object-contain rounded-lg" />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
