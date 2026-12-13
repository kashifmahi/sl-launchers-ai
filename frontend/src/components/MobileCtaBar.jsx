import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, CalendarCheck, X } from "lucide-react";
import { CONTACT } from "../data/content";
import { trackPhoneClick } from "../lib/googleAds";

// Sticky bottom bar shown on mobile after the user scrolls past the hero.
// Keeps the primary conversion action one tap away on long pages.
export default function MobileCtaBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDismissed(false);
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (dismissed || pathname === "/contact" || pathname === "/book") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 md:hidden transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`}
      data-testid="mobile-cta-bar"
    >
      <div className="mx-3 mb-3 rounded-2xl bg-[#0B1739]/95 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/40 p-2.5 flex items-center gap-2">
        <a
          href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
          aria-label="Call us"
          onClick={trackPhoneClick}
          className="w-11 h-11 shrink-0 rounded-xl bg-blue-600 text-white flex items-center justify-center"
          data-testid="mobile-cta-call"
        >
          <Phone className="w-5 h-5" />
        </a>
        <Link
          to="/book"
          className="flex-1 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold flex items-center justify-center gap-2"
          data-testid="mobile-cta-book"
        >
          <CalendarCheck className="w-5 h-5" />
          Book a Free Call
        </Link>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss"
          className="w-11 h-11 shrink-0 rounded-xl text-slate-400 hover:text-white flex items-center justify-center"
          data-testid="mobile-cta-dismiss"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
