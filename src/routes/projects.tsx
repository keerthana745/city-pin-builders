import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSite, towns, filterProjects, pageHead } from "@/lib/site";
import { PageHeading, ContactBand } from "@/components/site-shell";
import { ProjectGrid } from "@/components/project-grid";
export const Route = createFileRoute("/projects")({
  validateSearch: (s: Record<string, unknown>): { town?: string; locality?: string } => ({
    ...(typeof s["town"] === "string" ? { town: s["town"] } : {}),
    ...(typeof s["locality"] === "string" ? { locality: s["locality"] } : {}),
  }),
  head: () =>
    pageHead(
      "Our projects",
      "Explore published land and housing projects by town and locality with City Pin Builders.",
    ),
  component: Projects,
});
function Projects() {
  const { projects, locations } = useSite();
  const { town = "", locality = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/projects" });
  const shown = filterProjects(projects, locations, town, locality);
  return (
    <>
      <PageHeading
        eyebrow="Find your place"
        title="Land for your next chapter."
        description="Explore our published properties. Confirm the latest availability and arrange a site visit with our team."
      />
      <section className="section container-wide">
        <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-5 items-end mb-10">
          <label className="form-label">
            Town
            <select
              className="field"
              value={town}
              onChange={(e) => void navigate({ search: { town: e.target.value } })}
            >
              <option value="">All towns</option>
              {towns.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="form-label">
            Locality
            <select
              className="field"
              value={locality}
              onChange={(e) =>
                void navigate({ search: (prev) => ({ ...prev, locality: e.target.value }) })
              }
            >
              <option value="">All localities</option>
              {locations
                .filter((l) => (!town || l.town === town) && l.locality)
                .map((l) => (
                  <option key={l.id}>{l.locality}</option>
                ))}
            </select>
          </label>
          <p className="text-xs text-muted-foreground pb-3">
            {shown.length} published {shown.length === 1 ? "project" : "projects"}
          </p>
        </div>
        <ProjectGrid projects={shown} />
      </section>
      <ContactBand />
    </>
  );
}
