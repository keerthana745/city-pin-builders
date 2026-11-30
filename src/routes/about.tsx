import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, LandPlot, Sprout, House, ShieldCheck } from "lucide-react";
import { useSite, pageHead } from "@/lib/site";
import { PageHeading, ContactBand } from "@/components/site-shell";
import land from "@/assets/tamil-nadu-landscape.webp.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About us",
      "Meet City Pin Builders, a land and property business rooted in Dharmapuri, Tamil Nadu.",
    ),
  component: About,
});
function About() {
  const { company } = useSite();
  return (
    <>
      <PageHeading
        eyebrow="Rooted in Dharmapuri"
        title="City Pin Builders"
        description="Land. Home. The future you have in mind."
      />
      <section className="section container-wide about-grid">
        <div className="about-photo">
          <img src={land.url} alt="Illustrative aerial land landscape" />
          <span className="photo-note">Illustrative landscape</span>
        </div>
        <div>
          <div className="eyebrow">A local perspective</div>
          <h2 className="section-title">
            The right place.
            <br />A meaningful beginning.
          </h2>
          <p className="section-intro">{company.introduction}</p>
          <p className="section-intro">{company.mission}</p>
          {company.leadership && (
            <div className="value-row mt-6">
              <div>
                <h3>{company.leadership}</h3>
                <p>City Pin Builders · Public business profile</p>
              </div>
            </div>
          )}
          {company.experience && <p className="section-intro">{company.experience}</p>}
          <Link to="/contact" className="text-link mt-6 w-fit">
            Meet us and explore your possibilities <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="section bg-secondary">
        <div className="container-wide">
          <div className="eyebrow">What we do</div>
          <h2 className="section-title">Room for your ambitions.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {[
              [ShieldCheck, "DTCP-approved plot services"],
              [LandPlot, "Residential land"],
              [Sprout, "Agricultural land"],
              [House, "Homes & budget housing"],
            ].map(([Icon, title]) => {
              if (!Icon || typeof Icon === "string" || typeof title !== "string") return null;
              return (
                <div key={title} className="border-t border-border pt-6">
                  <Icon size={26} strokeWidth={1} />
                  <h3 className="font-display text-2xl mt-5">{title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
