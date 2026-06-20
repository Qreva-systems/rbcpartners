import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
// import logo from "@/assets/RBC.png";
import logo from "@/assets/rbc-logo.png";
const nav = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/approach", label: "Approach" },
  { to: "/industries", label: "Industries" },
  { to: "/registrations", label: "Registrations" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-ivory/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="RBC Partners" className="h-10 w-auto md:h-11" />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-navy/80 transition-colors hover:text-navy"
              activeProps={{ className: "text-navy" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/registrations"
          className="hidden rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-navy-deep md:inline-flex"
        >
          Start Registration
        </Link>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-sm p-2 text-navy md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-ivory md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-2 text-sm font-medium text-navy/80 hover:bg-stone"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/registrations"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm bg-navy px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
            >
              Start Registration
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
