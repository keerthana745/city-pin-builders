import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/site-shell";
import { EnquiryForm } from "@/components/enquiry-form";
import { Button } from "@/components/ui/button";
import { useSite, whatsappUrl, pageHead } from "@/lib/site";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact & enquiries",
      "Contact City Pin Builders at +91 96777 95110 to enquire about land, homes or a site visit in Dharmapuri and surrounding towns.",
    ),
  component: Contact,
});
function Contact() {
  const { company } = useSite();
  return (
    <>
      <PageHeading
        eyebrow="Let’s start a conversation"
        title="Your future starts with hello."
        description="A question, a plan, or a place you have in mind. We’re here to talk."
      />
      <section className="section container-wide contact-grid">
        <div>
          <div className="eyebrow">City Pin Builders</div>
          <h2 className="section-title">
            Let’s find the
            <br />
            right place for you.
          </h2>
          <p className="section-intro">
            Tell us what you’re looking for and our team will help you explore the next step.
          </p>
          <div className="mt-8 value-row">
            <Phone size={20} />
            <div>
              <h3>Call our team</h3>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="text-sm block mt-2">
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
          <Button variant="outline" asChild className="mt-5">
            <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Chat on WhatsApp <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div>
          <h2 className="font-display text-4xl mb-8">Tell us about your plans.</h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
