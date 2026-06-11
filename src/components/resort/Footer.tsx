import { useState } from "react";
import { Send, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/resort-data";
import { useToast } from "@/hooks/use-toast";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/vagamist-logo.svg";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleNav = (link: typeof navLinks[0]) => {
    if (isHome) {
      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (link.route) {
      navigate(link.route);
    } else {
      navigate("/" + link.href);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Subscribed!", description: "You'll receive our latest updates and offers." });
    setEmail("");
  };

  return (
    <footer className="bg-neutral-900 text-neutral-50">
      {/* Top: logo centered + social icons */}
      <div className="container mx-auto px-6 pt-16 pb-10 flex flex-col items-center gap-6 border-b border-white/10">
        <img src={logo} alt="Vaganest Inn" className="h-32 w-auto" />
        <p className="text-neutral-500 text-xs tracking-[0.2em] uppercase">Escape · Relax · Nest</p>
        <div className="flex gap-3">
          {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-neutral-400 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Social media"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Main links + contact + newsletter */}
      <div className="container mx-auto px-6 py-12 grid sm:grid-cols-3 gap-10">
        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-neutral-100 mb-5 tracking-wide">Quick Links</h4>
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link)}
                className="text-sm text-neutral-400 hover:text-primary transition-colors text-left"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-neutral-100 mb-5 tracking-wide">Contact Info</h4>
          <div className="space-y-2.5 text-sm text-neutral-400">
            <p>Vagamon, Idukki District</p>
            <p>Kerala, India — 685 503</p>
            <p>+91 98765 43210</p>
            <p>reservations@vaganestinn.com</p>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-serif text-sm font-semibold text-neutral-100 mb-5 tracking-wide">Newsletter</h4>
          <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
            Subscribe for exclusive offers and resort updates.
          </p>
          <form onSubmit={handleNewsletter} className="flex gap-2">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 text-neutral-50 placeholder:text-neutral-500 focus-visible:border-primary"
            />
            <Button
              type="submit"
              size="icon"
              className="bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-6 text-center text-xs text-neutral-600 tracking-wide">
        © {new Date().getFullYear()} Vaganest Inn. All rights reserved.
      </div>
    </footer>
  );
}
