import { useState } from "react";
import emailjs from "@emailjs/browser";
import { CalendarIcon, Users, Check } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useToast } from "@/hooks/use-toast";
import { EMAILJS_CONFIG } from "@/lib/emailjs";

export default function BookingForm() {
  const { ref, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState("");
  const [roomType, setRoomType] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templates.booking,
        {
          check_in: checkIn ? format(checkIn, "PPP") : "Not specified",
          check_out: checkOut ? format(checkOut, "PPP") : "Not specified",
          guests,
          room_type: roomType,
          to_email: "info@vaganestinn.com",
        },
        EMAILJS_CONFIG.publicKey
      );
      setShowConfirm(true);
    } catch {
      toast({ title: "Failed to send", description: "Please try again or call us directly.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Reserve Your Stay</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Book Now</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded-lg p-8 shadow-lg space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Check-in */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Check-in Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-background">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkIn ? format(checkIn, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 pointer-events-auto" align="start">
                    <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Check-out */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Check-out Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-background">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {checkOut ? format(checkOut, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 pointer-events-auto" align="start">
                    <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Guests */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Number of Guests</label>
                <Select value={guests} onValueChange={setGuests}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <SelectItem key={n} value={String(n)}>{n} {n === 1 ? "Guest" : "Guests"}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Room Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Room Type</label>
                <Select value={roomType} onValueChange={setRoomType}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select room" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="luxury">Luxury Suite — $450/night</SelectItem>
                    <SelectItem value="deluxe">Deluxe Room — $320/night</SelectItem>
                    <SelectItem value="standard">Standard Room — $180/night</SelectItem>
                    <SelectItem value="villa">Private Villa — $750/night</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" size="lg" disabled={sending} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base disabled:opacity-60">
              {sending ? "Sending…" : "Confirm Reservation"}
            </Button>
          </form>
        </div>

        {/* Confirmation Dialog */}
        <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <div className="mx-auto w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-accent" />
              </div>
              <DialogTitle className="text-center font-serif text-2xl">Reservation Confirmed!</DialogTitle>
              <DialogDescription className="text-center">
                Thank you for choosing Vaganest Inn. A confirmation email has been sent with your booking details. We look forward to welcoming you.
              </DialogDescription>
            </DialogHeader>
            <Button onClick={() => setShowConfirm(false)} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4">
              Close
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
