import { useState } from "react";
import { rooms } from "@/data/resort-data";
import type { Room } from "@/data/resort-data";
import Navbar from "@/components/resort/Navbar";
import Footer from "@/components/resort/Footer";
import RoomDetailModal from "@/components/resort/RoomDetailModal";
import interior1 from "@/assets/rooms/header/DSC04933.jpg.jpeg";
export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
        {/* Hero Banner */}
        <div className="relative h-[60vh] flex items-end overflow-hidden">
          <img
            src={interior1}
            alt="Luxury suite"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div className="relative z-10 container mx-auto px-6 pb-14">
            <p className="tracking-[0.3em] uppercase text-sm font-medium mb-3 text-white/75">Accommodations</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white">Rooms & Suites</h1>
            <div className="w-16 h-0.5 bg-primary mt-4" />
          </div>
        </div>

        {/* Rooms Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <p className="text-center text-muted-foreground text-sm mb-12 max-w-lg mx-auto">
              Each room at Vaganest Inn is a world of its own — click any room to explore in detail.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {rooms.map((room) => (
                <div
                  key={room.name}
                  className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-border cursor-pointer"
                  onClick={() => setSelectedRoom(room)}
                >
                  {/* Image */}
                  <div className="overflow-hidden h-64 relative">
                    <img
                      src={room.images[0]}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Image count badge */}
                    <span className="absolute bottom-3 right-3 text-[11px] text-white bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                      {room.images.length} photos
                    </span>
                    {/* Hover overlay hint */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-sm font-medium bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-7 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-2xl font-bold text-card-foreground">{room.name}</h3>
                      {/* <p className="font-serif text-xl font-bold text-primary flex-shrink-0">
                        ${room.price}
                        <span className="text-xs font-normal text-muted-foreground">/night</span>
                      </p> */}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{room.description}</p>
                    {/* Amenity pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.amenities.map((a) => (
                        <span key={a} className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                          {a}
                        </span>
                      ))}
                    </div>
                    <p className="text-primary text-xs font-medium pt-1 tracking-wide group-hover:underline underline-offset-4 transition-all">
                      Click to explore →
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      <RoomDetailModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />

      <Footer />
    </div>
  );
}
