import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useSite, whatsappUrl, towns } from "@/lib/site";
import { confirmedProjects } from "@/lib/content";
import { landscape, fields, plots } from "@/lib/media";

const landImages = [plots.url, landscape.url, fields.url];
const ASK = "Ask our team";

export type ProjectCard = {
  id: string;
  name: string;
  locality: string;
  town: string;
  category: string;
  description: string;
  note?: string;
  price?: string;
  plotSizes?: string;
  approval?: string;
  availability?: string;
  image?: string;
  dbId?: string;
};

/** Confirmed projects (content.ts) merged with any published in the admin dashboard. */
export function useProjectCards() {
  const { projects, locations } = useSite();
  return useMemo<ProjectCard[]>(() => {
    const fromDb: ProjectCard[] = projects.map((p) => {
      const loc = locations.find((l) => l.id === p.location_id);
      return {
        id: p.id,
        dbId: p.id,
        name: p.name,
        locality: loc?.locality || p.address,
        town: loc?.town ?? "",
        category: p.category,
        description: p.description,
        price: p.price,
        plotSizes: p.plot_sizes,
        approval: p.approval,
        availability: p.availability,
        ...(p.images[0] ? { image: p.images[0] } : {}),
      };
    });
    const names = new Set(fromDb.map((c) => c.name.toLowerCase()));
    return [...fromDb, ...confirmedProjects.filter((c) => !names.has(c.name.toLowerCase()))];
  }, [projects, locations]);
}

export function TownChips({
  value,
  onChange,
  cards,
}: {
  value: string;
  onChange: (t: string) => void;
  cards: ProjectCard[];
}) {
  const countOf = (t: string) =>
    t === "All" ? cards.length : cards.filter((c) => c.town === t).length;
  return (
    <div className="town-chips" role="tablist" aria-label="Choose a location">
      {[...towns, "All"].map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={value === t}
          className={`town-chip${value === t ? " is-active" : ""}`}
          onClick={() => onChange(t)}
        >
          <MapPin size={15} />
          <span>{t === "All" ? "All locations" : t}</span>
          <small>
            {countOf(t)} {countOf(t) === 1 ? "project" : "projects"}
          </small>
        </button>
      ))}
    </div>
  );
}

export function ProjectGrid({ cards }: { cards: ProjectCard[] }) {
  const { company } = useSite();
  const [open, setOpen] = useState<ProjectCard | null>(null);
  const enquiry = (p: ProjectCard) =>
    whatsappUrl(
      company.phone,
      `Hello City Pin Builders, I'd like details about ${p.name}, ${p.locality}.`,
    );
  const rows = (p: ProjectCard): [string, string][] => [
    ["Location", `${p.locality}${p.town ? `, ${p.town}` : ""}`],
    ["Category", p.category],
    ...(p.note ? ([["Landmark", p.note]] as [string, string][]) : []),
    ["Plot sizes", p.plotSizes || ASK],
    ["Price", p.price || ASK],
    ["Approval status", p.approval || ASK],
    ["Availability", p.availability || ASK],
  ];
  return (
    <>
      <div className="project-grid">
        {cards.map((p, i) => (
          <article className="project-card lift" key={p.id} style={{ ["--i" as string]: i }}>
            <button type="button" className="project-image zoom" onClick={() => setOpen(p)}>
              <img
                src={p.image ?? landImages[i % landImages.length]}
                alt={p.image ? p.name : "Illustrative landscape, not a photograph of this project"}
                loading="lazy"
                width={600}
                height={400}
              />
              <span className="project-chip">{p.category}</span>
            </button>
            <div className="project-card-content">
              <h3>{p.name}</h3>
              <p className="flex gap-1 items-center project-loc">
                <MapPin size={13} className="shrink-0" />
                {p.locality}
                {p.town ? `, ${p.town}` : ""}
              </p>
              <p className="project-desc">{p.description}</p>
              <div className="flex gap-3 flex-wrap">
                <Button size="sm" onClick={() => setOpen(p)}>
                  View details <ArrowUpRight />
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href={enquiry(p)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> Enquire now
                  </a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-lg project-dialog">
          {open && (
            <>
              <img
                className="project-dialog-img"
                src={open.image ?? landImages[cards.indexOf(open) % landImages.length]}
                alt={open.image ? open.name : "Illustrative landscape"}
              />
              <DialogTitle className="font-display text-3xl">{open.name}</DialogTitle>
              <DialogDescription>{open.description}</DialogDescription>
              <dl className="detail-rows">
                {rows(open).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className={v === ASK ? "is-pending" : ""}>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[11px] text-muted-foreground">
                Photograph is illustrative. Please confirm plot sizes, price, approval and
                availability with our team before visiting.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button asChild>
                  <a href={enquiry(open)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle /> Enquire on WhatsApp
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
                    <Phone /> Call now
                  </a>
                </Button>
                {open.dbId && (
                  <Button variant="ghost" asChild>
                    <Link to="/projects/$projectId" params={{ projectId: open.dbId }}>
                      Full page <ArrowUpRight />
                    </Link>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
