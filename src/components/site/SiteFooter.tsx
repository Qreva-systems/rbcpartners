import { Link } from "@tanstack/react-router";
import logo from "@/assets/rbc-logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src={logo}
            alt="RBC Partners"
            className="h-12 w-auto invert"
          />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/75">
            RBC Partners is a professional advisory and consulting firm specializing in
            financial management systems, accounting systems design, internal controls,
            risk management, and business transformation.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Navigate
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/about" className="text-primary-foreground/80 hover:text-gold">About Us</Link></li>
            <li><Link to="/services" className="text-primary-foreground/80 hover:text-gold">Services</Link></li>
            <li><Link to="/approach" className="text-primary-foreground/80 hover:text-gold">Our Approach</Link></li>
            <li><Link to="/industries" className="text-primary-foreground/80 hover:text-gold">Industries</Link></li>
            <li><Link to="/registrations" className="text-primary-foreground/80 hover:text-gold">Registrations Portal</Link></li>
            <li><Link to="/contact" className="text-primary-foreground/80 hover:text-gold">Contact</Link></li>
            <li><Link to="/privacy" className="text-primary-foreground/80 hover:text-gold">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Contact
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li>info@rbcpartners.com</li>
            <li>Mon – Fri, 9:00 – 17:00</li>
            <li>
              <Link to="/registrations" className="inline-flex items-center gap-2 text-gold hover:text-gold-soft">
                Start Registration →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} RBC Partners. All rights reserved.</p>
          <p className="tracking-wider uppercase">Advisory · Consulting · Solutions</p>
          <p>
            Powered by{" "}
            <a
              href="https://qreva.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold hover:text-gold-soft"
            >
              Qreva
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
