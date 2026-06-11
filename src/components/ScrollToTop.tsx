import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets scroll to the top on every route change.
 * Skipped when navigating with { state: { scrollTo: "#section" } }
 * so that targeted scroll-to-section navigation still works.
 */
export default function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    // If we're navigating to a specific section (e.g. from modal Book button),
    // don't override — the consuming page handles the scroll itself.
    if ((state as { scrollTo?: string })?.scrollTo) return;

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, state]);

  return null;
}
