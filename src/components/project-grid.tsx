import { Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/site";
export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (!projects.length)
    return (
      <div className="empty-projects">
        <div>
          <h3>Good things are taking shape.</h3>
          <p>
            Our project collection is being updated. Speak with our team for confirmed availability,
            property details and a personal site visit.
          </p>
        </div>
        <Button variant="outline" size="lg" asChild>
          <Link to="/contact">
            Enquire about a property <ArrowUpRight />
          </Link>
        </Button>
      </div>
    );
  return (
    <div className="project-grid">
      {projects.map((p) => (
        <article className="project-card" key={p.id}>
          <Link to="/projects/$projectId" params={{ projectId: p.id }} className="project-image">
            {p.images[0] ? (
              <img src={p.images[0]} alt={p.name} loading="lazy" />
            ) : (
              <div className="text-center">
                <ImageIcon size={28} className="mx-auto mb-2" />
                <span className="text-[10px]">Project photographs coming soon</span>
              </div>
            )}
          </Link>
          <div className="project-card-content">
            <span className="eyebrow text-muted-foreground">{p.category}</span>
            <h3 className="mt-3">{p.name}</h3>
            <p className="flex gap-1 items-center">
              <MapPin size={13} />
              {p.address}
            </p>
            {p.price && <p>{p.price}</p>}
            <Link
              to="/projects/$projectId"
              params={{ projectId: p.id }}
              className="text-link justify-between"
            >
              View project <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
