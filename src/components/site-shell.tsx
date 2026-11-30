import { Link, useLocation } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite, whatsappUrl, towns, safeHttpsUrl } from "@/lib/site";
import logo from "@/assets/city-pin-logo.png.asset.json";
export function Brand() {
  return (
    <Link to="/" className="brand">
      <img src={logo.url} alt="City Pin Builders logo" />
      <div>
        <div className="brand-name">
          City Pin <span className="block">Builders</span>
        </div>
        <div className="brand-tag">Land. Home. Future.</div>
      </div>
    </Link>
  );
}
const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Videos", "/videos"],
  ["Contact", "/contact"],
] as const;
export function SiteShell({ children }: { children: ReactNode }) {
  const { company } = useSite();
  const [open, setOpen] = useState(false);
  const [town, setTown] = useState("Dharmapuri");
  const pathname = useLocation({ select: (l) => l.pathname });
  if (pathname === "/auth" || pathname === "/reset-password" || pathname.startsWith("/admin"))
    return <>{children}</>;
  return (
    <>
      <header className="container-wide site-header">
        <Brand />
        <nav className="desktop-nav flex items-center gap-7" aria-label="Main navigation">
          {nav.map(([label, to]) => (
            <Link key={to} to={to} activeOptions={{ exact: to === "/" }} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5 shrink-0">
          <div className="desktop-location flex items-center gap-1">
            <MapPin size={14} />
            <select
              className="header-location"
              aria-label="Choose location"
              value={town}
              onChange={(e) => setTown(e.target.value)}
            >
              {towns.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <Button asChild className="desktop-enquiry h-10 text-xs rounded-sm">
            <a
              href={whatsappUrl(company.phone, `Hello, I’m interested in property in ${town}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> WhatsApp Enquiry
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      {open && (
        <nav className="mobile-nav border-y border-border px-5 py-5" aria-label="Mobile navigation">
          <div className="grid gap-3">
            {nav.map(([label, to]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className="nav-link">
                {label}
              </Link>
            ))}
            <Button asChild>
              <a href={whatsappUrl(company.phone)}>
                <MessageCircle />
                WhatsApp Enquiry
              </a>
            </Button>
          </div>
        </nav>
      )}
      <main>{children}</main>
      <footer className="footer">
        <div className="container-wide">
          <div className="footer-grid">
            <div>
              <Brand />
              <p className="mt-5 max-w-64">
                Land for your aspirations.
                <br />A place for your future.
                <br />
                Rooted in Dharmapuri, Tamil Nadu.
              </p>
              <div className="flex gap-4 mt-5">
                {[
                  [company.instagram, Instagram, "Instagram"],
                  [company.facebook, Facebook, "Facebook"],
                  [company.youtube, Youtube, "YouTube"],
                ].map(([url, Icon, label]) => {
                  if (
                    typeof url !== "string" ||
                    !Icon ||
                    typeof Icon === "string" ||
                    typeof label !== "string"
                  )
                    return null;
                  return (
                    <a
                      key={label}
                      aria-label={label}
                      href={safeHttpsUrl(url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
            <div>
              <h3>Discover</h3>
              <ul>
                {nav.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Our locations</h3>
              <ul>
                {towns.map((t) => (
                  <li key={t}>
                    <Link to="/projects" search={{ town: t }}>
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Let’s connect</h3>
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2"
              >
                <Phone size={13} />
                {company.phone}
              </a>
              <p className="mt-4 flex gap-2">
                <MapPin size={15} className="shrink-0 mt-1" />
                {company.address}
              </p>
              <Link to="/contact" className="inline-flex gap-2 items-center mt-4">
                Plan a site visit <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </span>
            <div className="flex gap-7">
              <span>Land & homes in Tamil Nadu</span>
              <Link to="/auth">Admin login</Link>
            </div>
          </div>
        </div>
      </footer>
      <Button asChild size="icon" className="floating-whatsapp">
        <a
          href={whatsappUrl(company.phone)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
        >
          <MessageCircle className="size-5" />
        </a>
      </Button>
    </>
  );
}
export function ContactBand() {
  const { company } = useSite();
  return (
    <section className="contact-band">
      <div className="container-wide contact-band-inner">
        <div>
          <div className="eyebrow text-gold mb-4">Your next chapter starts here</div>
          <h2>Let’s find your place in the world.</h2>
          <p>Tell us what you have in mind. We’ll help you take the next step.</p>
        </div>
        <Button variant="gold" size="lg" asChild>
          <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Let’s talk <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="page-heading">
      <div className="container-wide">
        <div className="eyebrow text-primary">{eyebrow}</div>
        <h1>{title}</h1>
        {description && <p className="section-intro">{description}</p>}
      </div>
    </section>
  );
}
