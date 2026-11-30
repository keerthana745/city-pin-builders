import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, ContactBand } from "@/components/site-shell";
import { VideoGallery } from "@/components/video-gallery";
import { pageHead } from "@/lib/site";
export const Route = createFileRoute("/videos")({
  head: () =>
    pageHead(
      "Videos & walkthroughs",
      "Watch City Pin Builders Instagram Reels and YouTube videos, land walkthroughs and company updates.",
    ),
  component: Videos,
});
function Videos() {
  return (
    <>
      <PageHeading
        eyebrow="A closer look"
        title="From the land. In the moment."
        description="Walkthroughs, updates and stories from City Pin Builders, on Instagram and YouTube."
      />
      <section className="section container-wide">
        <VideoGallery />
      </section>
      <ContactBand />
    </>
  );
}
