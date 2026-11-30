import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  LandPlot,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { useSite, pageHead, whatsappUrl } from "@/lib/site";
import { pageMedia } from "@/lib/page-media";
import { logo, fields, plots } from "@/lib/media";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About us",
      "Meet City Pin Builders, a land and property business rooted in Virupakshipuram, Dharmapuri, Tamil Nadu.",
    ),
  component: About,
});

const approach = [
  {
    icon: LandPlot,
    title: "Land first",
    text: "Plots, DTCP-approved layouts and agricultural land are what we do best. Homes and budget housing complete the picture.",
  },
  {
    icon: HeartHandshake,
    title: "Guidance, not pressure",
    text: "We explain the options, answer your questions and let you decide at your own pace.",
  },
  {
    icon: Compass,
    title: "Local knowledge",
    text: "Based in Virupakshipuram, Dharmapuri, we know the neighbourhoods we work in and the questions buyers ask.",
  },
] as const;

function About() {
  const { company } = useSite();
  return (
    <>
      <PageHero
        media={pageMedia.about}
        eyebrow="About City Pin Builders"
        title={
          <>
            Rooted in land.
            <br />
            Built on <em>trust.</em>
          </>
        }
        actions={
          <Button variant="gold" size="lg" asChild>
            <Link to="/projects">
              See our projects <ArrowUpRight />
            </Link>
          </Button>
        }
      >
        A land and property business from Virupakshipuram, Dharmapuri, helping you find the right
        place for your future.
      </PageHero>

      <section className="section container-wide about-premium">
        <Reveal className="about-visual" variant="left">
          <div className="about-photo zoom">
            <img
              src={fields.url}
              alt="Illustrative aerial view of land and greenery"
              loading="lazy"
            />
            <span className="photo-note">Illustrative landscape</span>
          </div>
          <div className="about-photo-small zoom">
            <img src={plots.url} alt="Illustrative plotted land" loading="lazy" />
          </div>
          <div className="about-logo-card">
            <img src={logo.url} alt="City Pin Builders logo" />
          </div>
        </Reveal>
        <Reveal delay={120} variant="right">
          <div className="eyebrow text-primary">Our story</div>
          <h2 className="section-title">Your Trusted Partner in Land &amp; Property</h2>
          <p className="section-intro wide">{company.introduction}</p>
          <p className="section-intro wide">
            {company.mission} Whether you are buying your first plot, looking for farm land or
            planning a home, we guide you from shortlisting a site to visiting it in person.
          </p>
          <div className="about-experience">
            <span>Experience</span>
            <p>
              {company.experience ||
                "Ask our team about our track record and the projects we have delivered."}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section bg-secondary">
        <div className="container-wide">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow text-primary">How we work</div>
              <h2 className="section-title">Our approach</h2>
            </div>
          </Reveal>
          <div className="approach-grid">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 90} className="approach-card">
                <a.icon size={26} strokeWidth={1.2} />
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container-wide split-cta">
        <Reveal>
          <div className="eyebrow text-primary">Where we are</div>
          <h2 className="section-title">Visit us in Dharmapuri</h2>
          <p className="section-intro wide flex gap-2">
            <MapPin size={16} className="shrink-0 mt-1" /> {company.address}
          </p>
          <p className="section-intro wide">
            We serve Dharmapuri, Hosur, Krishnagiri, Pennagaram and nearby localities. Call or
            message us to arrange a site visit.
          </p>
          <div className="hero-actions mt-6">
            <Button asChild>
              <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp Us
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/locations">
                Our locations <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120} className="about-links">
          {[
            ["/services", "What we offer", "Residential plots, agricultural land, guidance"],
            ["/projects", "Our projects", "Named layouts and housing projects"],
            ["/videos", "Watch us", "Videos from Instagram and YouTube"],
          ].map(([to, t, d]) => (
            <Link key={to} to={to as "/services"} className="link-row">
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </Reveal>
      </section>
      <ContactBand />
    </>
  );
}
