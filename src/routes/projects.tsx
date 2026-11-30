import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageHero } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { ProjectGrid, TownChips, useProjectCards } from "@/components/project-cards";
import { useSite, pageHead, whatsappUrl } from "@/lib/site";
import { pageMedia } from "@/lib/page-media";

export const Route = createFileRoute("/projects")({
  validateSearch: (s: Record<string, unknown>): { town?: string; locality?: string } => ({
    ...(typeof s["town"] === "string" ? { town: s["town"] } : {}),
    ...(typeof s["locality"] === "string" ? { locality: s["locality"] } : {}),
  }),
  head: () =>
    pageHead(
      "Our projects",
      "Explore City Pin Builders plot layouts and housing projects in Dharmapuri: Divyam Nagar, Santhi Garden, Gunavathi Nagar, Sai Nagar and Oddapatti.",
    ),
  component: Projects,
});

function Projects() {
  const { company } = useSite();
  const cards = useProjectCards();
  const { town = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/projects" });
  const active = town || "All";
  const shown = active === "All" ? cards : cards.filter((c) => c.town === active);
  return (
    <>
      <PageHero
        media={pageMedia.projects}
        eyebrow="Our projects"
        title={
          <>
            Land for your
            <br />
            next <em>chapter.</em>
          </>
        }
      >
        Named plot layouts and housing projects. Choose a location to see what we have there.
      </PageHero>

      <section className="finder finder-compact">
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow text-primary mb-5">Filter by location</div>
            <TownChips
              value={active}
              cards={cards}
              onChange={(t) =>
                void navigate({ search: t === "All" ? {} : { town: t }, replace: true })
              }
            />
          </Reveal>
        </div>
      </section>

      <section className="section container-wide">
        <div className="section-heading">
          <div>
            <div className="eyebrow text-primary">
              {shown.length} {shown.length === 1 ? "project" : "projects"}
            </div>
            <h2 className="section-title">
              {active === "All" ? "All our projects" : `Projects in ${active}`}
            </h2>
          </div>
        </div>
        <div key={active} className="project-swap" aria-live="polite">
          {shown.length ? (
            <ProjectGrid cards={shown} />
          ) : (
            <div className="empty-projects">
              <div>
                <h3>Opportunities in {active}</h3>
                <p>
                  We don’t have a named project listed for {active} on this website yet. Our team
                  can share the latest land and plot options in the area.
                </p>
              </div>
              <Button size="lg" asChild>
                <a
                  href={whatsappUrl(
                    company.phone,
                    `Hello City Pin Builders, I'm looking for land in ${active}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle /> Ask about {active}
                </a>
              </Button>
            </div>
          )}
        </div>
        <div className="note-box">
          <p>
            Photographs shown are illustrative landscapes, not pictures of the projects. Plot sizes,
            prices, approval status and availability are confirmed by our team for each property.
          </p>
          <Link to="/locations" className="text-link">
            Other localities we serve <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
