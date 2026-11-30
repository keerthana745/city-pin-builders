import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  House,
  LandPlot,
  MessageCircle,
  ShieldCheck,
  Sprout,
  ClipboardList,
  ListChecks,
  MapPinned,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageHero, Timeline } from "@/components/media";
import { ContactBand } from "@/components/site-shell";
import { useSite, pageHead, whatsappUrl } from "@/lib/site";
import { services } from "@/lib/content";
import { pageMedia } from "@/lib/page-media";
import { landscape, fields, plots } from "@/lib/media";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Services",
      "Residential plots, DTCP-approved plots, agricultural land, land buying assistance, property guidance and budget housing from City Pin Builders, Dharmapuri.",
    ),
  component: Services,
});

const icons = {
  plot: LandPlot,
  shield: ShieldCheck,
  sprout: Sprout,
  handshake: HeartHandshake,
  compass: Compass,
  house: House,
} as const;
const images = [plots.url, plots.url, fields.url, landscape.url, landscape.url, plots.url];

const steps = [
  {
    icon: ClipboardList,
    title: "Tell us what you need",
    text: "Plot, farm land or home, your preferred town and your plans.",
  },
  {
    icon: ListChecks,
    title: "Shortlist options",
    text: "We share the properties that match, with details confirmed by our team.",
  },
  {
    icon: MapPinned,
    title: "Visit the site",
    text: "See the land in person with someone who knows the area.",
  },
  {
    icon: BadgeCheck,
    title: "Decide with confidence",
    text: "Ask every question you have before you move forward.",
  },
];

function Services() {
  const { company } = useSite();
  return (
    <>
      <PageHero
        media={pageMedia.services}
        eyebrow="Our services"
        title={
          <>
            Land first.
            <br />
            Guidance <em>always.</em>
          </>
        }
        actions={
          <Button variant="gold" size="lg" asChild>
            <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Ask about a service
            </a>
          </Button>
        }
      >
        From residential plots and agricultural land to buying assistance and budget housing.
      </PageHero>

      <section className="section container-wide">
        <div className="service-rows">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} className={`service-row${i % 2 ? " is-flipped" : ""}`}>
                <div className="service-photo zoom">
                  <img src={images[i]} alt="Illustrative landscape" loading="lazy" />
                </div>
                <div className="service-copy">
                  <span className="service-num">0{i + 1}</span>
                  <Icon size={26} strokeWidth={1.2} className="text-primary" />
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <Button variant="outline" asChild>
                    <a
                      href={whatsappUrl(
                        company.phone,
                        `Hello City Pin Builders, I'd like to know about: ${s.title}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle /> Ask about this
                    </a>
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="img-note">
          Landscape imagery is illustrative. DTCP approval is confirmed property by property; ask us
          which layouts are approved.
        </p>
      </section>

      <section className="section bg-secondary">
        <div className="container-wide">
          <Reveal className="section-heading">
            <div>
              <div className="eyebrow text-primary">How it works</div>
              <h2 className="section-title">From first call to site visit.</h2>
            </div>
          </Reveal>
          <Timeline steps={steps} />
          <Button asChild className="mt-10">
            <Link to="/contact">
              Start your enquiry <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
