import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    console.error("404 — Trail not found:", location.pathname);
  }, [location.pathname]);

  /* ── Floating mist particles on canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number; y: number; r: number;
      vx: number; vy: number; alpha: number; da: number;
    };

    const particles: Particle[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 180 + 60,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.07 + 0.02,
      da: (Math.random() - 0.5) * 0.001,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.da;
        if (p.alpha < 0.01) p.da = Math.abs(p.da);
        if (p.alpha > 0.09) p.da = -Math.abs(p.da);
        if (p.x < -p.r) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = canvas.height + p.r;
        if (p.y > canvas.height + p.r) p.y = -p.r;

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255,255,255,${p.alpha})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center">

      {/* ── Background — misty highland landscape ── */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80"
          alt="Highland mist"
          className="w-full h-full object-cover"
        />
        {/* Deep multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85" />
        {/* Warm bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      {/* ── Animated mist canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: "screen" }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto animate-fade-in">

        {/* Compass icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm flex items-center justify-center animate-spin"
            style={{ animationDuration: "12s" }}>
            <Compass className="h-7 w-7 text-primary" />
          </div>
        </div>

        {/* 404 — large, split typographically */}
        <div className="relative mb-6 select-none">
          {/* Ghost outline "404" in background */}
          <p
            className="absolute inset-0 font-serif font-bold text-transparent leading-none pointer-events-none"
            style={{
              fontSize: "clamp(140px, 22vw, 280px)",
              WebkitTextStroke: "1px rgba(255,255,255,0.06)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              whiteSpace: "nowrap",
            }}
          >
            404
          </p>

          {/* Visible layered 404 */}
          <p
            className="font-serif font-bold text-white leading-none relative z-10"
            style={{ fontSize: "clamp(100px, 18vw, 220px)" }}
          >
            <span className="text-primary">4</span>
            <span className="italic font-normal text-white/90">0</span>
            <span className="text-primary">4</span>
          </p>
        </div>

        {/* Gold rule */}
        <div className="w-16 h-0.5 bg-primary mx-auto mb-7" />

        {/* Poetic headline */}
        <h1 className="font-serif text-2xl md:text-3xl font-normal italic text-white/90 leading-snug mb-5">
          "You've wandered off the trail."
        </h1>

        {/* Body copy */}
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-md mx-auto mb-10">
          The mist has swallowed this path. The page you're looking for doesn't exist —
          but the highlands of Vagamon always have a way back home.
        </p>

        {/* Breadcrumb hint */}
        <p className="text-white/25 text-xs tracking-[0.25em] uppercase mb-8 font-mono">
          vaganestinn.com{location.pathname}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-sm tracking-wide shadow-lg shadow-primary/30 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Home
          </Button>
          <Button
            onClick={() => navigate(-1)}
            variant="ghost"
            className="text-white/60 hover:text-white hover:bg-white/10 border border-white/20 h-12 px-8 text-sm tracking-wide"
          >
            Go Back
          </Button>
        </div>

        {/* Bottom tagline */}
        <p className="mt-14 text-white/20 text-xs tracking-[0.35em] uppercase">
          Escape · Relax · Nest
        </p>
      </div>
    </div>
  );
}
