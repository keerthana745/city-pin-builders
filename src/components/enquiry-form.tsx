import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useSite, towns, whatsappUrl } from "@/lib/site";
import { interestOptions } from "@/lib/content";
import { enquirySchema } from "@/lib/enquiry";
export function EnquiryForm({ projectId = "" }: { projectId?: string }) {
  const { projects, company } = useSite();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const parsed = enquirySchema.safeParse({
      name: form.get("name"),
      phone: form.get("phone"),
      preferred_location: form.get("preferred_location"),
      project_id: form.get("project_id") || null,
      property_type: form.get("property_type"),
      message: form.get("message"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setBusy(true);
    const d = parsed.data;
    const text = [
      "Hello City Pin Builders, I'd like to enquire about a property.",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.preferred_location ? `Preferred location: ${d.preferred_location}` : "",
      d.property_type ? `Interested in: ${d.property_type}` : "",
      d.message ? `Message: ${d.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    // Open WhatsApp first (inside the click gesture) so pop-up blockers allow it.
    const opened = window.open(whatsappUrl(company.phone, text), "_blank", "noopener,noreferrer");
    // Keep the existing database record of the enquiry as a best-effort backup.
    void supabase
      .from("enquiries")
      .insert(d)
      .then(() => undefined);
    setBusy(false);
    if (!opened) {
      setError("Your browser blocked WhatsApp. Please use the “Chat on WhatsApp” button below.");
    }
    setSuccess(true);
  }
  if (success)
    return (
      <div className="success-message" role="status">
        <CheckCircle2 size={38} className="text-primary" />
        <h3>Your enquiry is ready in WhatsApp.</h3>
        <p className="section-intro mt-0">
          Please press send in WhatsApp to deliver your message. City Pin Builders will reply on the
          number you provided.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Button asChild>
            <a href={whatsappUrl(company.phone)} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Chat on WhatsApp
            </a>
          </Button>
          <Button variant="outline" onClick={() => setSuccess(false)}>
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  return (
    <form className="enquiry-form" onSubmit={submit}>
      <label className="form-label">
        Your name *
        <input
          className="field"
          name="name"
          autoComplete="name"
          placeholder="Full name"
          required
          minLength={2}
          maxLength={100}
        />
      </label>
      <label className="form-label">
        Phone number *
        <input
          className="field"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Your mobile number"
          required
          maxLength={20}
        />
      </label>
      <label className="form-label">
        Preferred location
        <select className="field" name="preferred_location">
          <option value="">Select a town</option>
          {towns.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="form-label">
        Property type
        <select className="field" name="property_type">
          <option value="">Select property type</option>
          {interestOptions.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      {projects.length > 0 && (
        <label className="form-label form-full">
          Project of interest
          <select className="field" name="project_id" defaultValue={projectId}>
            <option value="">Help me find a suitable project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="form-label form-full">
        Your message
        <textarea
          className="field min-h-28 resize-y"
          name="message"
          maxLength={2000}
          placeholder="Tell us about the land or home you’re looking for…"
        />
      </label>
      {error && (
        <p className="form-error form-full" role="alert">
          {error}
        </p>
      )}
      <div className="form-full flex items-center justify-between flex-wrap gap-4">
        <p className="text-[10px] text-muted-foreground">
          Opens WhatsApp with your enquiry ready to send.
        </p>
        <Button size="lg" type="submit" disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <ArrowUpRight />}
          {busy ? "Opening…" : "Send via WhatsApp"}
        </Button>
      </div>
    </form>
  );
}
