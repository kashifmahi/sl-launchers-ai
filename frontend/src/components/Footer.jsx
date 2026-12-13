import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { CONTACT, SERVICES } from "../data/content";
import { SERVICE_PAGES } from "../data/servicePages";

const SLUG_FOR = { web: "web-development", ai: "ai-development", blockchain: "blockchain-development", seo: "seo", ppc: "ppc", smm: "social-media-marketing", ecommerce: "ecommerce-development" };

export default function Footer() {
  return (
    <footer className="bg-[#060B1D] text-white border-t border-white/10" data-testid="footer">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center" data-testid="footer-logo" aria-label="SL Launchers home">
            <img
              src="/sl-logo-t-mobile.png"
              srcSet="/sl-logo-t-mobile.png 600w, /sl-logo-t.png 1974w"
              sizes="(max-width: 640px) 220px, 300px"
              alt="SL Launchers"
              loading="lazy"
              className="h-14 w-auto" width="600" height="199"
            />
          </Link>
          <p className="text-sm text-slate-400 mt-5 leading-relaxed">
            Websites, custom applications, AI automation and blockchain platforms — one accountable team serving clients worldwide.
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Services</h4>
          <ul className="space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services/${SLUG_FOR[s.id]}`} className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid={`footer-service-${s.id}`}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Company</h4>
          <ul className="space-y-2.5">
            <li><Link to="/" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-home">Home</Link></li>
            <li><Link to="/services" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-services">Services</Link></li>
            <li><Link to="/blog" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-blog">Blog</Link></li>
            <li><Link to="/contact" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-contact">Contact</Link></li>
            <li><Link to="/about" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-about">About</Link></li>
            <li><Link to="/privacy" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-privacy">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-sm text-slate-400 hover:text-white transition-colors duration-200" data-testid="footer-terms">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors duration-200" data-testid="footer-email">{CONTACT.email}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors duration-200" data-testid="footer-phone">{CONTACT.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-cyan-300 shrink-0" />
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200" data-testid="footer-whatsapp">WhatsApp us</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-cyan-300 shrink-0" />
              <span data-testid="footer-location">{CONTACT.location}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500" data-testid="footer-copyright">
        © {new Date().getFullYear()} SL Launchers. All rights reserved.
      </div>
    </footer>
  );
}
