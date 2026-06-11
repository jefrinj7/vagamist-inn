import { useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Send, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { EMAILJS_CONFIG } from "@/lib/emailjs";

export default function ContactUs() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templates.contact,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          message: form.message,
          to_email: "info@vaganestinn.com",
        },
        EMAILJS_CONFIG.publicKey
      );
      toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast({ title: "Failed to send", description: "Please try again or call us directly.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="flex flex-col lg:flex-row min-h-[80vh]">
      {/* Left — dark panel with image overlay */}
      <div className="lg:w-1/2 relative flex flex-col justify-end p-10 md:p-16 min-h-[420px] lg:min-h-0">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80"
          alt="Resort"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 space-y-8">
          <div>
            <p className="text-primary tracking-[0.25em] uppercase text-xs font-medium mb-3">Get In Touch</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              Let's Plan <br />
              <span className="italic font-normal">Your Stay</span>
            </h2>
          </div>

          <div className="space-y-5">
            {[
              { icon: MapPin, text: "Vagamon, Idukki District, Kerala, India" },
              { icon: Phone, text: "+91 98765 43210" },
              { icon: Mail, text: "reservations@vaganestinn.com" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <p className="text-white/70 text-sm">{text}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Social media"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right — clean light form */}
      <div className="lg:w-1/2 bg-background flex items-center justify-center p-10 md:p-16">
        <div className="w-full max-w-md">
          <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Send a Message</h3>
          <p className="text-muted-foreground text-sm mb-10">
            We respond within 24 hours. For urgent enquiries, call us directly.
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
                  className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors"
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
                  className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground tracking-wide uppercase">Phone</label>
              <Input
                placeholder="+91 00000 00000"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-muted-foreground tracking-wide uppercase">Message</label>
              <Textarea
                placeholder="Tell us about your visit..."
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="border-0 border-b border-border rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors resize-none"
              />
            </div>
            <Button
              type="submit"
              disabled={sending}
              className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-sm tracking-widest uppercase gap-2 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {sending ? "Sending…" : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
