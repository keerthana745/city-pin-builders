import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  Play,
  ShieldCheck,
  Sprout,
  House,
  LandPlot,
  ArrowRight,
  HeartHandshake,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/site-shell";
import { ProjectGrid } from "@/components/project-grid";
import { VideoGallery } from "@/components/video-gallery";
import { useSite, towns, pageHead } from "@/lib/site";
import land from "@/assets/tamil-nadu-landscape.webp.asset.json";
import fields from "@/assets/tamil-nadu-fields.webp.asset.json";
import plots from "@/assets/tamil-nadu-plots.webp.asset.json";
import aerialVideo from "@/assets/residential-plots-aerial.mp4.asset.json";
import aerialCover from "@/assets/residential-plots-video-cover.jpg.asset.json";
const locationImages = [land.url, plots.url, fields.url, plots.url];
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Land for your future",
      "Explore residential plots, agricultural land and homes in Dharmapuri, Hosur, Krishnagiri and Pennagaram with City Pin Builders.",
    ),
  component: Home,
});
function Home() {
  const { company, projects, locations, testimonials } = useSite();
  const [town, setTown] = useState("Dharmapuri");
  const [locality, setLocality] = useState("");
  const navigate = useNavigate();
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={land.url}
          alt="Illustrative aerial landscape of green land parcels in Tamil Nadu"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="container-wide hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Rooted in trust. Built for tomorrow.</div>
            <h1>
              Find the Right Land.
              <br />
              Build Your <em>Future.</em>
            </h1>
            <p className="hero-description">
              A place to call your own. A future to look forward to.
              <br />
              {company.name} connects you to land and homes
              <br className="hidden sm:block" /> in the heart of Tamil Nadu.
            </p>
            <div className="hero-actions">
              <Button variant="gold" size="lg" asChild>
                <Link to="/projects">
                  Explore Projects <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Contact Us <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="hero-location">
            <MapPin size={13} className="shrink-0" />
            <span>Dharmapuri & beyond, Tamil Nadu</span>
          </div>
          <div className="hero-media">
            <video
              className="hero-media-preview w-full border-0"
              src={aerialVideo.url}
              poster={aerialCover.url}
              aria-label="Residential plots aerial video"
              controls
              playsInline
              preload="metadata"
            />
            <div className="hero-media-caption">
              <span>Residential plots · Aerial view</span>
              <Link to="/videos" aria-label="Explore land videos">
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="search-strip">
        <form
          className="container-wide search-inner"
          onSubmit={(e) => {
            e.preventDefault();
            void navigate({ to: "/projects", search: { town, locality } });
          }}
        >
          <div className="search-label">
            Where does your future begin?<span>Find a place that feels right for you.</span>
          </div>
          <div className="search-field">
            <label htmlFor="search-town">Your preferred town</label>
            <select
              id="search-town"
              value={town}
              onChange={(e) => {
                setTown(e.target.value);
                setLocality("");
              }}
            >
              {towns.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="search-field">
            <label htmlFor="search-locality">Explore a locality</label>
            <select
              id="search-locality"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
            >
              <option value="">All localities</option>
              {locations
                .filter((l) => l.town === town && l.locality)
                .map((l) => (
                  <option key={l.id}>{l.locality}</option>
                ))}
            </select>
          </div>
          <Button type="submit" size="lg">
            Find a Property <ArrowUpRight />
          </Button>
        </form>
      </section>
      <div className="services-line">
        <span>
          <ShieldCheck size={15} />
          DTCP-approved plot services
        </span>
        <span>
          <LandPlot size={15} />
          Residential plots
        </span>
        <span>
          <Sprout size={15} />
          Agricultural land
        </span>
        <span>
          <House size={15} />
          Homes & budget housing
        </span>
      </div>
      <section className="section container-wide">
        <div className="section-heading">
          <div>
            <div className="eyebrow text-primary">A place for every possibility</div>
            <h2 className="section-title">Local roots. New horizons.</h2>
          </div>
          <Link to="/projects" className="text-link">
            Explore all locations <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="location-grid">
          {towns.map((t, i) => (
            <Link
              key={t}
              to="/projects"
              search={{ town: t }}
              className={`location-item location-scene-${i}`}
            >
              <img
                src={locationImages[i] ?? land.url}
                alt="Illustrative land landscape"
                loading="lazy"
              />
              <span className="location-index">0{i + 1} / TAMIL NADU</span>
              <div className="location-caption">
                <div>
                  <h3>{t}</h3>
                  <p>Explore possibilities</p>
                </div>
                <ArrowUpRight size={19} />
              </div>
            </Link>
          ))}
        </div>
        <p className="text-[9px] text-muted-foreground mt-3">
          Landscape imagery is illustrative, not a photograph of an available project.
        </p>
      </section>
      <section className="about-band section">
        <div className="container-wide about-grid">
          <div className="about-photo">
            <img
              src={fields.url}
              alt="Illustrative aerial view of land and greenery"
              loading="lazy"
            />
            <span className="photo-note">A vision of possibilities · Illustrative landscape</span>
          </div>
          <div>
            <div className="eyebrow text-primary">Your land. Your story.</div>
            <h2 className="section-title">
              More than a property.
              <br />
              The beginning of something.
            </h2>
            <p className="section-intro">{company.introduction}</p>
            <div className="mt-7">
              <div className="value-row">
                <HeartHandshake size={20} strokeWidth={1.3} />
                <div>
                  <h3>A personal approach</h3>
                  <p>Your plans come first. We help you explore land that fits them.</p>
                </div>
              </div>
              <div className="value-row">
                <Navigation size={20} strokeWidth={1.3} />
                <div>
                  <h3>Closer to the places you know</h3>
                  <p>Local opportunities across Dharmapuri and the surrounding region.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="text-link w-fit mt-5">
              Get to know City Pin Builders <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container-wide">
        <div className="section-heading">
          <div>
            <div className="eyebrow text-primary">Find your next chapter</div>
            <h2 className="section-title">Land worth looking into.</h2>
          </div>
          <Link to="/projects" className="text-link">
            View all projects <ArrowUpRight size={15} />
          </Link>
        </div>
        <ProjectGrid projects={projects.slice(0, 3)} />
      </section>
      <section className="section bg-secondary">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="eyebrow text-primary">See it for yourself</div>
              <h2 className="section-title">A closer look, from the ground.</h2>
            </div>
            <Link to="/videos" className="text-link">
              All videos <ArrowRight size={15} />
            </Link>
          </div>
          <VideoGallery limit={3} />
        </div>
      </section>
      {Boolean(testimonials.length) && (
        <section className="section container-wide">
          <div className="eyebrow">Our customers</div>
          <h2 className="section-title">Stories from our community.</h2>
          <div className="grid sm:grid-cols-3 gap-8 mt-8">
            {testimonials.map((t) => (
              <blockquote className="border-t border-border py-6" key={t.id}>
                <p className="font-display text-2xl">“{t.quote}”</p>
                <cite className="text-xs not-italic block mt-4">{t.name}</cite>
              </blockquote>
            ))}
          </div>
        </section>
      )}
      <ContactBand />
    </>
  );
}
