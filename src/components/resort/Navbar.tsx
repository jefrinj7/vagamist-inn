import { useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { navLinks } from "@/data/resort-data";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/vagamist-logo.svg";

export default function Navbar() {
  const { isScrolled } = useScrollPosition();
  const [isDark, setIsDark] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const handleNav = (link: typeof navLinks[0]) => {
    setOpen(false);
    if (isHome) {
      const el = document.querySelector(link.href);
      el?.scrollIntoView({ behavior: "smooth" });
    } else if (link.route) {
      navigate(link.route);
    } else {
      navigate("/" + link.href);
    }
  };

  const navTextClass = isScrolled
    ? "text-foreground/80 hover:text-primary"
    : "text-white/90 hover:text-white drop-shadow-sm";

  const iconClass = isScrolled ? "text-foreground/80" : "text-white/90";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border"
          : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="w-full flex items-center justify-between py-1 lg:py-0 px-3 sm:px-6 lg:px-10">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 p-0 m-0">
          <img
            src={logo}
            alt="Vaganest Inn"
            className={`w-auto transition-all duration-500 ${isScrolled ? "h-10 lg:h-20" : "h-14 lg:h-28"} ${!isScrolled ? "brightness-0 invert" : ""}`}
          />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link)}
              className={`text-sm font-medium transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left ${navTextClass}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleDark} className={iconClass}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button onClick={() => isHome ? document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" }) : navigate("/#booking")} className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
            Book Now
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="flex lg:hidden items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleDark} className={iconClass}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={iconClass}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background">
              <div className="flex flex-col gap-6 mt-12">
                <img src={logo} alt="Vaganest Inn" className="h-20 w-auto mx-auto mb-4" />
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link)}
                    className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                ))}
                <Button onClick={() => { setOpen(false); isHome ? document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" }) : navigate("/#booking"); }} className="bg-primary text-primary-foreground mt-4">
                  Book Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
