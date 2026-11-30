import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/site-shell";
import { EnquiryForm } from "@/components/enquiry-form";
import { Button } from "@/components/ui/button";
import { useSite, pageHead, safeHttpsUrl, siteQuery } from "@/lib/site";
export const Route = createFileRoute("/projects_/$projectId")({
  loader: async ({ context, params }) => {
    const site = await context.queryClient.ensureQueryData(siteQuery);
    return site.projects.find((project) => project.id === params.projectId) ?? null;
  },
  head: ({ loaderData }) => {
    const metadata = pageHead(
      loaderData?.name ?? "Project unavailable",
      loaderData?.description ||
        (loaderData
          ? `Explore ${loaderData.name} in ${loaderData.address} with City Pin Builders.`
          : "This project is not currently published. Contact City Pin Builders for current opportunities."),
    );
    const image = loaderData?.images[0];
    return {
      meta: [
        ...metadata.meta,
        ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
        ...(image?.startsWith("https://")
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
    };
  },
  component: ProjectDetail,
});
function ProjectDetail() {
  const { projectId } = Route.useParams();
  const { projects } = useSite();
  const p = projects.find((p) => p.id === projectId);
  if (!p)
    return (
      <>
        <PageHeading
          eyebrow="City Pin Builders"
          title="This project is unavailable."
          description="It may be unpublished or no longer listed. Please speak with our team for current opportunities."
        />
        <div className="container-wide section">
          <Button asChild>
            <Link to="/projects">
              <ArrowLeft />
              Back to projects
            </Link>
          </Button>
        </div>
      </>
    );
  return (
    <>
      <PageHeading eyebrow={p.category} title={p.name} description={p.address} />
      <section className="section container-wide">
        <Link to="/projects" className="text-link w-fit mb-8">
          <ArrowLeft size={15} />
          All projects
        </Link>
        {p.images.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {p.images.map((image, i) => (
              <img
                key={image}
                src={image}
                alt={`${p.name} photograph ${i + 1}`}
                className="w-full aspect-[4/3] object-cover rounded-sm"
                loading="lazy"
              />
            ))}
          </div>
        )}
        <div className="contact-grid">
          <div>
            <h2 className="section-title mt-0">A closer look.</h2>
            {p.description && <p className="section-intro">{p.description}</p>}
            <dl className="mt-8">
              {[
                ["Location", p.address],
                ["Property category", p.category],
                ["Plot sizes", p.plot_sizes],
                ["Price", p.price],
                ["Availability", p.availability],
                ["Approval information", p.approval],
              ].map(([label, value]) => (
                <div className="border-t border-border py-4" key={label}>
                  <dt className="text-[10px] text-muted-foreground uppercase">{label}</dt>
                  <dd className="text-sm mt-2">
                    {value || "Please contact our team for confirmed details."}
                  </dd>
                </div>
              ))}
            </dl>
            {safeHttpsUrl(p.map_url) && (
              <Button variant="outline" asChild>
                <a href={safeHttpsUrl(p.map_url)} target="_blank" rel="noopener noreferrer">
                  <MapPin />
                  View map
                  <ArrowUpRight />
                </a>
              </Button>
            )}
          </div>
          <div>
            <div className="eyebrow mb-5">Let’s make it yours</div>
            <h2 className="font-display text-4xl mb-8">Enquire about {p.name}.</h2>
            <EnquiryForm projectId={p.id} />
          </div>
        </div>
      </section>
    </>
  );
}
