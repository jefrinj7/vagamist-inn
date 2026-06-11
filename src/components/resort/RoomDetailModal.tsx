import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Bed, Eye, Bath, Tv, Wifi, Shield, Coffee, Trees, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Room } from "@/data/resort-data";

const iconMap: Record<string, React.ReactNode> = {
  "King Bed": <Bed className="h-3.5 w-3.5" />,
  "Queen Bed": <Bed className="h-3.5 w-3.5" />,
  "Double Bed": <Bed className="h-3.5 w-3.5" />,
  "Master Suite": <Bed className="h-3.5 w-3.5" />,
  "Ocean View": <Eye className="h-3.5 w-3.5" />,
  "Hill View": <Trees className="h-3.5 w-3.5" />,
  "Garden View": <Trees className="h-3.5 w-3.5" />,
  "Courtyard View": <Eye className="h-3.5 w-3.5" />,
  "Private Balcony": <Coffee className="h-3.5 w-3.5" />,
  "Rain Shower": <Bath className="h-3.5 w-3.5" />,
  "En-suite Bath": <Bath className="h-3.5 w-3.5" />,
  Jacuzzi: <Bath className="h-3.5 w-3.5" />,
  "Mini Bar": <Coffee className="h-3.5 w-3.5" />,
  "Work Desk": <Tv className="h-3.5 w-3.5" />,
  "Smart TV": <Tv className="h-3.5 w-3.5" />,
  WiFi: <Wifi className="h-3.5 w-3.5" />,
  Safe: <Shield className="h-3.5 w-3.5" />,
  "Private Pool": <Bath className="h-3.5 w-3.5" />,
  "Butler Service": <Users className="h-3.5 w-3.5" />,
  Kitchen: <Coffee className="h-3.5 w-3.5" />,
  Garden: <Trees className="h-3.5 w-3.5" />,
};

interface Props {
  room: Room | null;
  onClose: () => void;
}

export default function RoomDetailModal({ room, onClose }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const prev = useCallback(() => {
    if (!room) return;
    setCurrentIndex((i) => (i === 0 ? room.images.length - 1 : i - 1));
  }, [room]);

  const next = useCallback(() => {
    if (!room) return;
    setCurrentIndex((i) => (i === room.images.length - 1 ? 0 : i + 1));
  }, [room]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      setCurrentIndex(0);
    }
  };

  return (
    <Dialog open={!!room} onOpenChange={handleOpenChange}>
      {/*
        Key mobile fixes:
        - max-h-[90dvh] caps the modal to 90% of the dynamic viewport height
        - flex flex-col lets image shrink and details scroll independently
        - overflow-hidden on the outer shell, overflow-y-auto on details panel
        - [&>button]:hidden suppresses shadcn's auto-injected close button
          (we use our own visible one in the header bar)
      */}
      <DialogContent
        className="p-0 max-w-3xl md:max-w-5xl w-[95vw] md:w-full rounded-2xl border-0 gap-0 flex flex-col overflow-hidden [&>button]:hidden"
        style={{ maxHeight: "90dvh" }}
      >
        {room && (
          <>
            {/* ── Sticky header bar ── */}
            <div className="flex items-center justify-between px-5 py-4 md:px-8 bg-background border-b border-border flex-shrink-0 z-10">
              <div>
                <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground leading-tight">
                  {room.name}
                </h2>
                <p className="text-muted-foreground text-[10px] md:text-xs tracking-[0.2em] uppercase mt-0.5">
                  Vaganest Inn · Vagamon, Highlands
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors flex-shrink-0 ml-3 shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* ── Main Layout Container: Vertical on mobile, horizontal on desktop ── */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              
              {/* ── Column 1: Image Slider (60% width on desktop) ── */}
              <div className="relative w-full md:w-[60%] overflow-hidden bg-black flex-shrink-0 h-56 sm:h-[300px] md:h-auto">
                <div
                  className="flex h-full transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {room.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${room.name} — view ${i + 1}`}
                      className="w-full h-full object-cover flex-shrink-0"
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/50 transition-colors shadow-lg"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/50 transition-colors shadow-lg"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
                  {room.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`rounded-full transition-all duration-300 ${
                        i === currentIndex ? "bg-primary w-6 h-1.5" : "bg-white/40 w-1.5 h-1.5"
                      }`}
                    />
                  ))}
                </div>

                <span className="absolute top-4 right-4 text-[11px] font-medium text-white/90 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  {currentIndex + 1} / {room.images.length}
                </span>
              </div>

              {/* ── Column 2: Information Sidebar (40% width on desktop) ── */}
              <div className="flex-1 overflow-y-auto bg-background">
                <div className="p-6 md:p-10 space-y-8">
                  {/* Price Block */}
                  <div className="bg-secondary/30 rounded-2xl p-5 border border-border/50">
                    <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase font-semibold mb-1">Stay Rate</p>
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-3xl font-bold text-primary">${room.price}</span>
                      <span className="text-muted-foreground text-sm font-normal"> / per night</span>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="space-y-3">
                    <p className="text-foreground/40 text-[10px] tracking-[0.2em] uppercase font-bold">About the Room</p>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed text-balance">
                      {room.description}
                    </p>
                  </div>

                  {/* Amenities Section */}
                  <div className="space-y-4">
                    <p className="text-foreground/40 text-[10px] tracking-[0.2em] uppercase font-bold">Included Amenities</p>
                    <div className="grid grid-cols-2 gap-3">
                      {room.amenities.map((a) => (
                        <div
                          key={a}
                          className="flex items-center gap-2.5 text-xs text-foreground/80 bg-secondary/20 hover:bg-secondary/40 border border-border px-3 py-2.5 rounded-xl transition-colors"
                        >
                          <span className="text-primary">{iconMap[a]}</span>
                          <span className="truncate">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions Section */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border mt-10">
                    <Button
                      onClick={() => {
                        onClose();
                        navigate("/", { state: { scrollTo: "#contact" } });
                      }}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-sm tracking-widest uppercase font-bold shadow-lg shadow-primary/20"
                    >
                      Book This Room
                    </Button>
                    <Button
                      variant="outline"
                      onClick={onClose}
                      className="h-14 px-8 text-sm tracking-widest uppercase font-bold border-border hover:bg-muted"
                    >
                      Back
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
