import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { CONTACT, SERVICES } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-[#0B1739] text-white" data-testid="footer">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="inline-flex items-center rounded-md bg-white/95 px-2.5 py-1.5" data-testid="footer-logo" aria-label="SL Launchers home">
            <img
              src="/sl-logo-t.png"
              alt="SL Launchers — Software Solutions"
              className="block w-[200px] h-auto"
              width="1974"
              height="655"
            />
          </Link>
          <p className="text-sm text-blue-100/70 mt-5 leading-relaxed">
            Websites, custom applications, AI automation and blockchain platforms — one accountable team serving clients worldwide.
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Services</h4>
          <ul className="space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`} className="text-sm text-blue-100/70 hover:text-white transition-colors duration-200" data-testid={`footer-service-${s.id}`}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Company</h4>
          <ul className="space-y-2.5">
            <li><Link to="/" className="text-sm text-blue-100/70 hover:text-white transition-colors duration-200" data-testid="footer-home">Home</Link></li>
            <li><Link to="/services" className="text-sm text-blue-100/70 hover:text-white transition-colors duration-200" data-testid="footer-services">Services</Link></li>
            <li><Link to="/blog" className="text-sm text-blue-100/70 hover:text-white transition-colors duration-200" data-testid="footer-blog">Blog</Link></li>
            <li><Link to="/contact" className="text-sm text-blue-100/70 hover:text-white transition-colors duration-200" data-testid="footer-contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase font-bold text-cyan-300 mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-blue-100/70">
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
      <div className="border-t border-white/10 py-6 text-center text-xs text-blue-100/50" data-testid="footer-copyright">
        © {new Date().getFullYear()} SL Launchers. All rights reserved.
      </div>
    </footer>
  );
}
