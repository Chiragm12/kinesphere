import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import { centres, SOCIAL } from "@/lib/site-data";
import wordmark from "@/assets/kinesphere-logo-stacked.png";
import { Credits } from "@/components/credits";

/* Kept compact on purpose: on the homepage it shares one screen with the
   closing "Let's rebuild together" block, so the two land as a single view. */
export function Footer() {
  return (
    <footer className="site-footer text-white/90">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-8 lg:pt-14 lg:pb-12">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-[1.3fr_0.8fr_1.3fr_1fr]">
          <div>
            <div className="flex items-center justify-between gap-4 lg:block">
              <Link to="/" aria-label="Kinesphere home" className="inline-block">
                <img
                  src={wordmark}
                  alt="Kinesphere"
                  width={700}
                  height={347}
                  className="h-14 lg:h-20 w-auto"
                  loading="lazy"
                />
              </Link>
              <div className="flex gap-2 lg:mt-6 lg:order-last">
                {[
                  { Icon: Instagram, label: "Kinesphere on Instagram", href: SOCIAL.instagram },
                  { Icon: Facebook, label: "Kinesphere on Facebook", href: "#" },
                  { Icon: Linkedin, label: "Kinesphere on LinkedIn", href: SOCIAL.linkedin },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    {...(href !== "#" ? { target: "_blank", rel: "noreferrer" } : {})}
                    aria-label={label}
                    className="w-9 h-9 lg:w-10 lg:h-10 rounded-full border border-white/20 grid place-items-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <p className="hidden lg:block mt-4 text-sm text-white/65 max-w-xs">
              Where recovery meets performance. Bangalore: PSN &amp; Adram. Gurgaon: Golf Course Road.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:contents">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/50 mb-3">Explore</h4>
              <ul className="space-y-1.5 text-sm">
                <li><Link to="/physiotherapy" className="hover:text-accent">Physiotherapy</Link></li>
                <li><Link to="/gym" className="hover:text-accent">Gym &amp; Performance</Link></li>
                <li><Link to="/for-business" className="hover:text-accent">For Business</Link></li>
                <li><Link to="/for-good" className="hover:text-accent">For Good</Link></li>
                <li><Link to="/contact-us" className="hover:text-accent">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-white/50 mb-3">Visit</h4>
              <ul className="space-y-2 text-sm text-white/80">
                {centres.map((c) => (
                  <li key={c.slug} className="flex gap-2">
                    <MapPin className="hidden lg:block w-4 h-4 mt-0.5 shrink-0" />
                    <span>
                      <span className="text-white">{c.name}</span>
                      {c.soon ? (
                        <span className="ml-1.5 text-[10px] uppercase tracking-widest text-accent">Soon</span>
                      ) : null}
                      <span className="block text-xs lg:text-sm text-white/55">{c.area}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="hidden lg:block text-xs uppercase tracking-widest text-white/50 mb-3">Reach us</h4>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:block lg:space-y-2 text-sm text-white/80">
              <li>
                <a href="tel:+919008449909" className="inline-flex gap-2 hover:text-accent">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" /> +91 90084 49909
                </a>
              </li>
              <li>
                <a href="mailto:info@kinesphere.in" className="inline-flex gap-2 hover:text-accent">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" /> info@kinesphere.in
                </a>
              </li>
              <li className="inline-flex gap-2">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" /> Open all 7 days, 7 AM to 8 PM
              </li>
            </ul>
            <Link
              to="/contact-us"
              className="hidden lg:inline-flex mt-5 items-center h-11 px-5 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:opacity-90"
            >
              Book appointment
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[color:var(--footer-line)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 lg:py-5 flex items-center justify-between gap-3 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} Kinesphere<span className="hidden md:inline">. All rights reserved.</span>
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/medical-disclaimer" className="hover:text-white transition-colors">Medical disclaimer</Link>
            <Link to="/package-validity-policy" className="hover:text-white transition-colors">Package validity</Link>
            <Link to="/client-consent-waiver" className="hover:text-white transition-colors">Consent &amp; waiver</Link>
            <Link to="/doctor-disclaimer" className="hover:text-white transition-colors">Doctor disclaimer</Link>
            <a href="/privacy-policy#cookies" className="hover:text-white transition-colors">Cookies</a>
            <Credits />
          </nav>
        </div>
      </div>
    </footer>
  );
}
