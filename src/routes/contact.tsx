import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { PageHero } from "@/components/media";
import { Reveal } from "@/components/reveal";
import { EnquiryForm } from "@/components/enquiry-form";
import { Button } from "@/components/ui/button";
import { useSite, whatsappUrl, pageHead, safeHttpsUrl } from "@/lib/site";
import { pageMedia } from "@/lib/page-media";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact us",
      "Contact City Pin Builders at +91 96777 95110 to enquire about land, plots or a site visit in Dharmapuri and surrounding towns.",
    ),
  component: Contact,
});

function Contact() {
  const { company } = useSite();
  const tel = `tel:${company.phone.replace(/\s/g, "")}`;
  return (
    <>
      <PageHero
        banner
        scrollTo="#enquiry"
        media={pageMedia.contact}
        actions={
          <>
            <Button variant="gold" size="lg" asChild>
              <a href={tel}>
                <Phone /> Call Now
              </a>
            </Button>
            <Button variant="hero" size="lg" asChild>
              <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp Us
              </a>
            </Button>
          </>
        }
        eyebrow="Contact us"
        title={
          <>
            Let’s Find the Right
            <br />
            Land <em>for You.</em>
          </>
        }
      >
        Call, message or send an enquiry. Our team will help you take the next step.
      </PageHero>

      <section id="enquiry" className="section container-wide contact-grid">
        <Reveal>
          <div className="eyebrow text-primary">Get in touch</div>
          <h2 className="section-title">We’re a message away.</h2>
          <p className="section-intro wide">
            Tell us what you’re looking for. Your enquiry opens in WhatsApp so you can send it to
            our team directly.
          </p>
          <div className="mt-8 value-row">
            <Phone size={20} className="shrink-0" />
            <div>
              <h3>Call our team</h3>
              <a href={tel} className="text-sm block mt-2">
                {company.phone}
              </a>
            </div>
          </div>
          <div className="value-row">
            <MapPin size={20} className="shrink-0" />
            <div>
              <h3>Visit us</h3>
              <p>{company.address}</p>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap mt-6">
            <Button asChild>
              <a href={tel}>
                <Phone /> Call Now
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> WhatsApp Us <ArrowUpRight />
              </a>
            </Button>
          </div>
          <div className="social-row">
            {[
              [company.instagram, Instagram, "Instagram"],
              [company.facebook, Facebook, "Facebook"],
              [company.youtube, Youtube, "YouTube"],
            ].map(([url, Icon, label]) => {
              if (
                typeof url !== "string" ||
                !Icon ||
                typeof Icon === "string" ||
                typeof label !== "string"
              )
                return null;
              return (
                <a key={label} href={safeHttpsUrl(url)} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} /> {label}
                </a>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-display text-4xl mb-8">Send an enquiry</h2>
          <EnquiryForm />
        </Reveal>
      </section>
    </>
  );
}
