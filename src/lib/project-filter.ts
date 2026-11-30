import type { Database } from "@/integrations/supabase/types";
type Project = Database["public"]["Tables"]["projects"]["Row"];
type Location = Database["public"]["Tables"]["locations"]["Row"];
export function filterProjects(
  projects: Project[],
  locations: Location[],
  town: string,
  locality: string,
) {
  return projects.filter((project) => {
    const location = locations.find((location) => location.id === project.location_id);
    return (
      project.published &&
      (!town || location?.town === town) &&
      (!locality || location?.locality === locality)
    );
  });
}
