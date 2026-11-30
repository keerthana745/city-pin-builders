import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, HeartHandshake, LandPlot, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { YouTubePlayer } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { useProjectCards } from "@/components/project-cards";
import { useSite, pageHead, whatsappUrl, towns } from "@/lib/site";
import {
  heroVideo as aerialVideo,
  heroPoster as aerialCover,
  logo,
  landscape,
  fields,
  plots,
} from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Land for your future",
      "Explore residential plots, agricultural land and homes in Dharmapuri, Hosur, Krishnagiri and Pennagaram with City Pin Builders.",
    ),
  component: Home,
});

const explore = [
  {
    to: "/projects",
    title: "Our Projects",
    text: "Named plot layouts and housing projects, with details on request.",
    img: plots.url,
  },
  {
    to: "/locations",
    title: "Locations",
    text: "Dharmapuri, Hosur, Krishnagiri, Pennagaram and nearby localities.",
    img: landscape.url,
  },
  {
    to: "/services",
    title: "Services",
    text: "Residential plots, agricultural land and guidance from site visit to decision.",
    img: fields.url,
  },
  {
    to: "/videos",
    title: "Watch Our Videos",
    text: "Property walkthroughs and videos straight from our Instagram and YouTube.",
    img: aerialCover.url,
  },
] as const;

function Home() {
  const { company } = useSite();
  const cards = useProjectCards();
  const count = (t: string) => cards.filter((c) => c.town === t).length;
  return (
    <>
      <section className="hero" aria-label="City Pin Builders – land and plots">
        <video
          className="hero-image hero-video"
          src={aerialVideo.url}
          poster={aerialCover.url}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="hero-overlay" />
        <div className="container-wide hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Land · Plots · Dharmapuri &amp; beyond</div>
            <h1>
              Find the Right Land.
              <br />
              Build Your <em>Future.</em>
            </h1>
            <p className="hero-description">
              {company.name} helps you discover residential plots, agricultural land and homes
              across Dharmapuri, Hosur, Krishnagiri and Pennagaram.
            </p>
            <div className="hero-actions">
              <Button variant="gold" size="lg" asChild>
                <Link to="/projects">
                  Explore Projects <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="hero" size="lg" asChild>
                <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
                  WhatsApp Us <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
          <div className="hero-location">
            <MapPin size={13} className="shrink-0" />
            <span>Virupakshipuram, Dharmapuri, Tamil Nadu</span>
          </div>
        </div>
      </section>

      <section className="finder" aria-labelledby="finder-title">
        <div className="container-wide finder-inner">
          <Reveal>
            <div className="eyebrow text-primary">Choose your location</div>
            <h2 id="finder-title" className="section-title">
              Find Your Perfect Plot
            </h2>
            <p className="section-intro">
              Explore land and property opportunities across our service locations.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="town-chips">
              {towns.map((t) => (
                <Link key={t} to="/projects" search={{ town: t }} className="town-chip">
                  <MapPin size={15} />
                  <span>{t}</span>
                  <small>
                    {count(t)} {count(t) === 1 ? "project" : "projects"} · view
                  </small>
                </Link>
              ))}
              <Link to="/locations" className="town-chip is-wide">
                <Compass size={15} />
                <span>All service localities</span>
                <small>See where we work</small>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section intro-band">
        <div className="container-wide intro-grid">
          <Reveal className="intro-logo">
            <img src={logo.url} alt="City Pin Builders logo" />
          </Reveal>
          <Reveal delay={120}>
            <div className="eyebrow text-primary">Welcome to City Pin Builders</div>
            <h2 className="section-title">Your Trusted Partner in Land &amp; Property</h2>
            <p className="section-intro wide">
              We help families and investors find residential plots, DTCP-approved plots and
              agricultural land in and around Dharmapuri, and guide you from the first site visit to
              a confident decision.
            </p>
            <ul className="about-points">
              <li>
                <LandPlot size={18} /> Land and plots first
              </li>
              <li>
                <HeartHandshake size={18} /> Personal, honest guidance
              </li>
              <li>
                <Compass size={18} /> Rooted in Dharmapuri
              </li>
            </ul>
            <Button asChild className="mt-6">
              <Link to="/about">
                More about us <ArrowUpRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section container-wide">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow text-primary">Explore</div>
            <h2 className="section-title">Everything you need, in one place.</h2>
          </div>
        </Reveal>
        <div className="explore-grid">
          {explore.map((e, i) => (
            <Reveal key={e.to} delay={i * 80}>
              <Link to={e.to} className="explore-card zoom">
                <img src={e.img} alt="" loading="lazy" aria-hidden="true" />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  <span>
                    Open <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="img-note">
          Landscape imagery is illustrative, not a photograph of an available project.
        </p>
      </section>

      <section className="meet section">
        <div className="container-wide teaser-grid">
          <Reveal>
            <div className="eyebrow text-gold">Meet City Pin Builders</div>
            <h2 className="section-title">Real People. Real Properties. Real Guidance.</h2>
            <p className="section-intro on-dark">
              Hear directly from our team: how we work, what we offer and what to look for when
              buying land.
            </p>
            <div className="hero-actions">
              <Button variant="gold" asChild>
                <Link to="/videos">
                  <Play /> Watch all videos
                </Link>
              </Button>
              <Button variant="hero" asChild>
                <Link to="/contact">Talk to us</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="teaser-video">
            <YouTubePlayer
              id="s1xpY6RFKfc"
              title="City Pin Builders on YouTube Shorts"

              className="is-short"
            />
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
