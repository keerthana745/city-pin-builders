import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { LoopVideo, PageHero } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { pageHead } from "@/lib/site";
import { youtubeThumb } from "@/lib/videos";
import { constructionVideo, galleryClips, pageMedia } from "@/lib/page-media";
import { landscape, fields, plots, heroPoster } from "@/lib/media";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Gallery",
      "Photographs and cinematic footage of land, plot layouts, aerial views and site visits from City Pin Builders.",
    ),
  component: Gallery,
});

type Cat = "land" | "visit";
type Item = { src: string; alt: string; caption: string; cat: Cat; href?: string };
const yt = (id: string, alt: string, caption: string): Item => ({
  src: youtubeThumb(id),
  alt,
  caption,
  cat: "visit",
  href: `https://www.youtube.com/watch?v=${id}`,
});
// Arranged so the 4-column layout in CSS reads: tall/wide per column.
const items: Item[] = [
  yt(
    "hSWfLCuhRZI",
    "Land for sale in Dharmapuri, from our YouTube channel",
    "Site visit · Dharmapuri",
  ),
  {
    src: landscape.url,
    alt: "Illustrative green landscape of land parcels",
    caption: "Green landscapes",
    cat: "land",
  },
  {
    src: plots.url,
    alt: "Illustrative plotted layout with roads",
    caption: "Plotted layouts & roads",
    cat: "land",
  },
  yt("jHbAz432Hz4", "Plots in Pennagaram, from our YouTube channel", "Plots · Pennagaram"),
  yt("aHCNiKn1uKk", "Plot for sale in Dharmapuri, from our YouTube channel", "Open plots"),
  {
    src: fields.url,
    alt: "Illustrative aerial view of fields and farm land",
    caption: "Agricultural land",
    cat: "land",
  },
  {
    src: heroPoster.url,
    alt: "Aerial view of residential plots",
    caption: "Aerial views",
    cat: "land",
  },
  yt(
    "8UOVBwmAnCo",
    "Plot near the new bus stand, from our YouTube channel",
    "Near the new bus stand",
  ),
];

const filters: [string, Cat | "all"][] = [
  ["All", "all"],
  ["Land & layouts", "land"],
  ["Site visits", "visit"],
];

function Gallery() {
  const [f, setF] = useState<Cat | "all">("all");
  const shown = items.filter((i) => f === "all" || i.cat === f);
  return (
    <>
      <PageHero
        media={pageMedia.gallery}
        eyebrow="Gallery"
        title={
          <>
            Land, plots &amp;
            <br />
            <em>site visits.</em>
          </>
        }
      >
        Aerial views, plotted layouts and on-site moments from City Pin Builders.
      </PageHero>

      <section className="section container-wide">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow text-primary">Cinematic land footage</div>
            <h2 className="section-title">See the land in motion.</h2>
          </div>
        </Reveal>
        <div className="clip-grid">
          {galleryClips.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="clip-card zoom">
              <LoopVideo video={c.video} label={c.title} />
              <span>{c.title}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="gallery-band section">
        <div className="container-wide">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow text-primary">Photographs</div>
              <h2 className="section-title">Layouts, landscapes &amp; visits</h2>
            </div>
          </Reveal>
          <div className="chip-row" role="tablist" aria-label="Filter gallery">
            {filters.map(([label, v]) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={f === v}
                className={`pill${f === v ? " is-active" : ""}`}
                onClick={() => setF(v)}
              >
                {label}
              </button>
            ))}
          </div>
          <div key={f} className={`gallery-grid project-swap${f === "all" ? "" : " is-filtered"}`}>
            {shown.map((g, i) => {
              const inner = (
                <>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                  <figcaption>{g.caption}</figcaption>
                </>
              );
              return (
                <figure key={g.src + i} className="gallery-item zoom">
                  {g.href ? (
                    <a
                      href={g.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${g.caption}, watch on YouTube`}
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </figure>
              );
            })}
          </div>
          <p className="img-note">
            Landscape images are illustrative. Stills linked to YouTube are from City Pin Builders’
            own videos.
          </p>
        </div>
      </section>

      {constructionVideo && (
        <section className="section container-wide">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow text-primary">Construction</div>
              <h2 className="section-title">Building progress</h2>
            </div>
          </Reveal>
          <Reveal className="clip-card zoom wide-clip">
            <LoopVideo video={constructionVideo} label="Construction progress" />
          </Reveal>
        </section>
      )}
      <ContactBand />
    </>
  );
}
