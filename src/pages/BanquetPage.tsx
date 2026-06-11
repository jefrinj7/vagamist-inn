import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Check, UtensilsCrossed, Rows3, Wine, BriefcaseBusiness, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { banquetHall } from "@/data/resort-data";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/resort/Navbar";
import Footer from "@/components/resort/Footer";
import { EMAILJS_CONFIG } from "@/lib/emailjs";

const capacityIcons: Record<string, React.ReactNode> = {
  UtensilsCrossed: <UtensilsCrossed className="h-5 w-5" />,
  Rows: <Rows3 className="h-5 w-5" />,
  Wine: <Wine className="h-5 w-5" />,
  BriefcaseBusiness: <BriefcaseBusiness className="h-5 w-5" />,
};

export default function BanquetPage() {
  const { toast } = useToast();
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", message: "" });
  const [sending, setSending] = useState(false);

  const categories = ["All", ...Array.from(new Set(banquetHall.images.map((i) => i.category)))];
  const filtered = filter === "All" ? banquetHall.images : banquetHall.images.filter((i) => i.category === filter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templates.banquet,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          event_type: form.event,
          message: form.message,
          to_email: "info@vaganestinn.com",
        },
        EMAILJS_CONFIG.publicKey
      );
      toast({ title: "Enquiry Sent!", description: "Our events team will contact you within 24 hours." });
      setForm({ name: "", email: "", phone: "", event: "", message: "" });
    } catch {
      toast({ title: "Failed to send", description: "Please try again or call us directly.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

        {/* ── Hero Banner ── */}
        <div className="relative h-[60vh] flex items-end overflow-hidden">
          <img
            src={banquetHall.heroImage}
            alt="Highlands Banquet Hall"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="relative z-10 container mx-auto px-6 pb-12">
            <p className="tracking-[0.3em] uppercase text-sm font-medium mb-3 text-white/70">Events & Celebrations</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight">
              {banquetHall.name}
            </h1>
            <p className="text-white/60 mt-3 text-base italic font-serif">{banquetHall.tagline}</p>
            <div className="w-16 h-0.5 bg-primary mt-5" />
          </div>
        </div>

        {/* ── About Section ── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              <div className="space-y-5">
                <p className="text-primary tracking-[0.2em] uppercase text-xs font-medium">The Venue</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  Where Elegance Meets <span className="italic font-normal">the Highlands</span>
                </h2>
                <div className="w-12 h-0.5 bg-primary" />
                <p className="text-muted-foreground leading-relaxed text-sm">{banquetHall.description}</p>
                <div className="flex gap-3 pt-2">
                  <Button
                    onClick={() => document.querySelector("#enquiry")?.scrollIntoView({ behavior: "smooth" })}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-7 h-10 text-sm"
                  >
                    Send Event Enquiry
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src={banquetHall.images[0].src}
                  alt="Banquet Hall"
                  className="rounded-2xl shadow-2xl w-full h-[340px] object-cover cursor-pointer hover:opacity-95 transition-opacity"
                  onClick={() => setSelectedImg(banquetHall.images[0].src)}
                />
                <div className="absolute -bottom-5 -right-5 w-40 h-40 bg-primary/10 rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Capacity Layouts ── */}
        <section className="py-16 bg-secondary/30 border-y border-border">
          <div className="container mx-auto px-6">
            <p className="text-center text-primary tracking-[0.25em] uppercase text-xs font-medium mb-10">
              Seating Configurations
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {banquetHall.capacity.map((c) => (
                <div
                  key={c.layout}
                  className="bg-background border border-border rounded-2xl p-6 text-center hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                    {capacityIcons[c.icon]}
                  </div>
                  <p className="font-serif text-3xl font-bold text-primary">{c.guests}</p>
                  <p className="text-foreground font-medium text-sm mt-1">{c.layout}</p>
                  <p className="text-muted-foreground text-xs mt-0.5">guests</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Event Types ── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Occasions We Host</p>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12">What We Celebrate</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {banquetHall.eventTypes.map((ev) => (
                <div key={ev.title} className="group relative overflow-hidden rounded-2xl h-72 cursor-pointer" onClick={() => setSelectedImg(ev.image)}>
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-serif text-xl font-bold text-white">{ev.title}</h3>
                    <p className="text-white/60 text-sm mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {ev.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features / Inclusions ── */}
        <section className="py-16 bg-neutral-900">
          <div className="container mx-auto px-6">
            <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">What's Included</p>
            <h2 className="font-serif text-4xl font-bold text-neutral-50 mb-12">Venue Features</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {banquetHall.features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <p className="text-neutral-400 text-sm leading-relaxed">{f}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery ── */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Visual Tour</p>
                <h2 className="font-serif text-4xl font-bold text-foreground">Gallery</h2>
              </div>
              {/* Category filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      filter === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {filtered.map((img, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer ${i === 0 ? "md:col-span-2 row-span-2" : ""}`}
                  style={{ height: i === 0 ? "440px" : "210px" }}
                  onClick={() => setSelectedImg(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <span className="absolute bottom-3 left-3 text-white text-[11px] bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    {img.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        <Dialog open={!!selectedImg} onOpenChange={() => setSelectedImg(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none">
            {selectedImg && (
              <img src={selectedImg} alt="Preview" className="w-full h-auto max-h-[85vh] object-contain rounded-lg" />
            )}
          </DialogContent>
        </Dialog>

        {/* ── Enquiry Form ── */}
        <section id="enquiry" className="flex flex-col lg:flex-row min-h-[70vh]">
          {/* Left panel */}
          <div className="lg:w-1/2 relative flex flex-col justify-end p-10 md:p-16 min-h-[360px] lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80"
              alt="Banquet event"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Plan Your Event</p>
                <h2 className="font-serif text-4xl font-bold text-white leading-tight">
                  Let's Create <br />
                  <span className="italic font-normal">Something Unforgettable</span>
                </h2>
              </div>
              <div className="space-y-4">
                {[
                  { icon: Phone, text: "+91 98765 43210" },
                  { icon: Mail, text: "events@vaganestinn.com" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-white/70 text-sm">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:w-1/2 bg-background flex items-center justify-center p-10 md:p-16">
            <div className="w-full max-w-md">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Event Enquiry</h3>
              <p className="text-muted-foreground text-sm mb-8">
                Tell us about your event and we'll get back within 24 hours.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground tracking-wide uppercase">Name</label>
                    <Input
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground tracking-wide uppercase">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground tracking-wide uppercase">Phone</label>
                    <Input
                      placeholder="+91 00000 00000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground tracking-wide uppercase">Event Type</label>
                    <Input
                      placeholder="Wedding, Corporate…"
                      value={form.event}
                      onChange={(e) => setForm({ ...form, event: e.target.value })}
                      className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted-foreground tracking-wide uppercase">Message</label>
                  <Textarea
                    placeholder="Tell us about your vision, date, and guest count…"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-sm tracking-widest uppercase w-full disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send Enquiry"}
                </Button>
              </form>
            </div>
          </div>
        </section>

      <Footer />
    </div>
  );
}
