import "./home-extra.css";
import "./polish.css";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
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
import { logo } from "@/lib/media";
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
  ["About Us", "/about"],
  ["Projects", "/projects"],
  ["Locations", "/locations"],
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Videos", "/videos"],
  ["Contact", "/contact"],
] as const;
// Pages that open with a full-bleed hero, so the header floats transparently over it.
const heroPages = new Set<string>(nav.map(([, to]) => to));
export function SiteShell({ children }: { children: ReactNode }) {
  const { company } = useSite();
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY;
      setAtTop(y < 40);
      root.style.setProperty("--scroll", String(Math.round(y)));
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", max > 0 ? String(y / max) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (pathname === "/auth" || pathname === "/reset-password" || pathname.startsWith("/admin"))
    return <>{children}</>;
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div
        className={`header-wrap${heroPages.has(pathname) ? " over-hero" : ""}${atTop ? " at-top" : ""}`}
      >
        <header className="container-wide site-header">
          <Brand />
          <nav className="desktop-nav flex items-center gap-7" aria-label="Main navigation">
            {nav.map(([label, to]) => (
              <Link key={label} to={to} activeOptions={{ exact: to === "/" }} className="nav-link">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5 shrink-0">
            <Button asChild className="desktop-enquiry h-10 text-xs rounded-sm">
              <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Enquire Now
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
          <nav
            className="mobile-nav mobile-nav-panel border-y border-border px-5 py-5 bg-background text-foreground"
            aria-label="Mobile navigation"
          >
            <div className="grid gap-3">
              {nav.map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  activeOptions={{ exact: to === "/" }}
                  onClick={() => setOpen(false)}
                  className="nav-link mobile-link"
                >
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
      </div>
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
                  <li key={label}>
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
