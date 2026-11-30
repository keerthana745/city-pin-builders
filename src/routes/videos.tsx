import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageHero, VideoCard, YouTubePlayer } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { pageHead, safeHttpsUrl, useSite } from "@/lib/site";
import { useVideoLibrary } from "@/lib/videos";
import { pageMedia } from "@/lib/page-media";

export const Route = createFileRoute("/videos")({
  head: () =>
    pageHead(
      "Videos & walkthroughs",
      "Watch City Pin Builders Instagram reels, YouTube shorts and property walkthroughs of land and plots in Dharmapuri.",
    ),
  component: Videos,
});

type Tab = "all" | "instagram" | "youtube";
const tabs: [string, Tab][] = [
  ["All videos", "all"],
  ["Instagram", "instagram"],
  ["YouTube", "youtube"],
];

function Videos() {
  const { company } = useSite();
  const { instagram, youtube } = useVideoLibrary();
  const [tab, setTab] = useState<Tab>("all");
  const featured = youtube[0];
  const rest = youtube.slice(1);
  const interleaved = Array.from({ length: Math.max(instagram.length, rest.length) }, (_, i) => [
    instagram[i],
    rest[i],
  ])
    .flat()
    .filter((v): v is NonNullable<typeof v> => Boolean(v));
  const shown = tab === "instagram" ? instagram : tab === "youtube" ? rest : interleaved;
  return (
    <>
      <PageHero
        media={pageMedia.videos}
        eyebrow="Videos"
        title={
          <>
            From the land.
            <br />
            In <em>our own words.</em>
          </>
        }
      >
        Property walkthroughs, land tours and straight talk from the City Pin Builders team.
      </PageHero>

      {featured && (
        <section className="meet section">
          <div className="container-wide teaser-grid">
            <Reveal>
              <div className="eyebrow text-gold">Meet City Pin Builders</div>
              <h2 className="section-title">Real People. Real Properties. Real Guidance.</h2>
              <p className="section-intro on-dark">
                Watch our team explain how we work and what to look for when buying land. This video
                plays muted; use the player controls to turn the sound on.
              </p>
              <div className="hero-actions">
                <Button variant="gold" asChild>
                  <a
                    href={safeHttpsUrl(company.instagram)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram /> Follow on Instagram
                  </a>
                </Button>
                <Button variant="hero" asChild>
                  <a href={safeHttpsUrl(company.youtube)} target="_blank" rel="noopener noreferrer">
                    <Youtube /> Visit Our YouTube Channel
                  </a>
                </Button>
              </div>
            </Reveal>
            <Reveal delay={120} className="teaser-video">
              <YouTubePlayer
                id={featured.id}
                title={featured.title}

                className="is-short"
              />
            </Reveal>
          </div>
        </section>
      )}

      <section className="section container-wide">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow text-primary">Video library</div>
            <h2 className="section-title">Explore Our Properties</h2>
            <p className="section-intro">
              Watch our latest property walkthroughs, land tours, and project updates.
            </p>
          </div>
        </Reveal>
        <div className="chip-row" role="tablist" aria-label="Filter videos">
          {tabs.map(([label, v]) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={tab === v}
              className={`pill${tab === v ? " is-active" : ""}`}
              onClick={() => setTab(v)}
            >
              {label}
            </button>
          ))}
        </div>
        <div key={tab} className="video-library project-swap">
          {shown.map((v, i) => (
            <VideoCard key={v.key} item={v} index={i} delay={(i % 5) * 60} />
          ))}
        </div>
        <p className="img-note">
          Videos play automatically while they are on screen (YouTube videos are muted; use the
          player controls for sound). Instagram controls playback inside its own player, so a reel
          may need a tap to start. If an embed is blocked by your browser, use the “Open on
          Instagram” link beneath it.
        </p>
      </section>
      <ContactBand />
    </>
  );
}
