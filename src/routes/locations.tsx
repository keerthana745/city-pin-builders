import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { useProjectCards } from "@/components/project-cards";
import { useSite, pageHead, whatsappUrl, towns } from "@/lib/site";
import { serviceLocalities } from "@/lib/content";
import { pageMedia } from "@/lib/page-media";
import { landscape, fields, plots } from "@/lib/media";

export const Route = createFileRoute("/locations")({
  head: () =>
    pageHead(
      "Locations",
      "City Pin Builders serves Dharmapuri, Hosur, Krishnagiri and Pennagaram, with plot layouts and land across Dharmapuri district localities.",
    ),
  component: Locations,
});

const townImages: Record<string, string> = {
  Dharmapuri: plots.url,
  Hosur: landscape.url,
  Krishnagiri: fields.url,
  Pennagaram: landscape.url,
};
const townIntro: Record<string, string> = {
  Dharmapuri:
    "Our home base. City Pin Builders works from Virupakshipuram, Dharmapuri, with plot layouts across the town and nearby localities.",
  Hosur: "Ask us about residential plots and land opportunities in and around Hosur.",
  Krishnagiri: "Ask us about residential plots and land opportunities in and around Krishnagiri.",
  Pennagaram:
    "Ask us about residential plots and land opportunities in and around Pennagaram, including DTCP-approved options.",
};

function Locations() {
  const { company } = useSite();
  const cards = useProjectCards();
  return (
    <>
      <PageHero
        media={pageMedia.locations}
        eyebrow="Where we work"
        title={
          <>
            Four towns.
            <br />
            One <em>trusted</em> team.
          </>
        }
      >
        Explore the locations we serve across Dharmapuri and the surrounding region.
      </PageHero>

      <section className="section container-wide">
        <div className="location-blocks">
          {towns.map((t, i) => {
            const projects = cards.filter((c) => c.town === t);
            const others = serviceLocalities[t] ?? [];
            return (
              <Reveal key={t} className={`location-block${i % 2 ? " is-flipped" : ""}`}>
                <div className="location-photo zoom">
                  <img
                    src={townImages[t] ?? landscape.url}
                    alt={`Illustrative landscape for ${t}`}
                    loading="lazy"
                  />
                  <span className="photo-note">Illustrative landscape</span>
                </div>
                <div className="location-text">
                  <div className="eyebrow text-primary">0{i + 1} · Tamil Nadu</div>
                  <h2 className="section-title">{t}</h2>
                  <p className="section-intro wide">{townIntro[t]}</p>

                  {projects.length > 0 ? (
                    <div className="loc-list">
                      <h3>Projects</h3>
                      <ul>
                        {projects.map((p) => (
                          <li key={p.id}>
                            <MapPin size={13} /> <strong>{p.name}</strong> · {p.locality}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="loc-none">No named project is listed here yet. Ask our team.</p>
                  )}

                  {others.length > 0 && (
                    <div className="loc-list">
                      <h3>Also serving (localities, not listed projects)</h3>
                      <ul className="loc-tags">
                        {others.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="hero-actions mt-6">
                    <Button asChild>
                      <Link to="/projects" search={{ town: t }}>
                        View projects <ArrowUpRight />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <a
                        href={whatsappUrl(
                          company.phone,
                          `Hello City Pin Builders, I'm looking for land in ${t}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle /> Ask about {t}
                      </a>
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
