import { useEffect, useState } from "react";
import logo from "@/assets/vagamist-logo.svg";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Next frame: trigger entry transitions (logo ↑, line expand, tagline ↑)
    const enterRaf = requestAnimationFrame(() => setEntered(true));

    // Begin staggered exit after elements have settled
    const exitTimer = setTimeout(() => setExiting(true), 2600);

    // Remove overlay from DOM after background fully fades
    const removeTimer = setTimeout(() => setVisible(false), 4200);

    return () => {
      cancelAnimationFrame(enterRaf);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  const atRest = entered && !exiting;

  return (
    // Background: fades last, revealing the homepage underneath
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      style={{
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? "none" : "auto",
        transition: exiting ? "opacity 1.1s ease-in-out 0.55s" : "none",
      }}
    >
      <div className="text-center">

        {/* Logo — floats up on entry, drifts up & fades on exit */}
        <img
          src={logo}
          alt="Vaganest Inn"
          className="h-44 md:h-56 w-auto mx-auto mb-6"
          style={{
            opacity: atRest ? 1 : 0,
            transform: !entered
              ? "translateY(28px) scale(0.97)"
              : exiting
              ? "translateY(-16px) scale(0.95)"
              : "translateY(0) scale(1)",
            transition: exiting
              ? "opacity 0.5s ease-in 0.25s, transform 0.5s ease-in 0.25s"
              : "opacity 0.9s ease-out 0.3s, transform 0.9s ease-out 0.3s",
          }}
        />

        {/* Gold divider — expands from centre on entry, collapses on exit */}
        <div
          className="bg-primary mx-auto"
          style={{
            height: "1px",
            width: atRest ? "4rem" : "0px",
            opacity: atRest ? 1 : 0,
            transition: exiting
              ? "width 0.35s ease-in 0.1s, opacity 0.35s ease-in 0.1s"
              : "width 0.65s ease-out 1.05s, opacity 0.5s ease-out 1.05s",
          }}
        />

        {/* Tagline — fades up on entry, fades down first on exit */}
        <p
          className="text-muted-foreground text-sm mt-5 tracking-[0.3em] uppercase"
          style={{
            opacity: atRest ? 1 : 0,
            transform: !entered
              ? "translateY(10px)"
              : exiting
              ? "translateY(6px)"
              : "translateY(0)",
            transition: exiting
              ? "opacity 0.3s ease-in, transform 0.3s ease-in"
              : "opacity 0.6s ease-out 1.45s, transform 0.6s ease-out 1.45s",
          }}
        >
          Escape · Relax · Nest
        </p>

      </div>
    </div>
  );
}
