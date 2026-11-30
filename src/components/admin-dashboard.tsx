import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "@tanstack/react-router";
import { useSuspenseQuery, useQuery, useQueryClient, queryOptions } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  LayoutDashboard,
  LandPlot,
  MapPin,
  ImageIcon,
  Video,
  MessageSquare,
  Building2,
  Star,
  ArrowUp,
  ArrowDown,
  Loader2,
  X,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Brand } from "./site-shell";
import { supabase } from "@/integrations/supabase/client";
import { getAdmin, saveContent, deleteContent, updateEnquiry } from "@/lib/admin.functions";
import { type ContentTable } from "@/lib/admin-schema";
import { enquiryStatuses } from "@/lib/enquiry";
import { whatsappUrl, propertyTypes } from "@/lib/site";
export const adminQuery = queryOptions({
  queryKey: ["admin"],
  queryFn: () => getAdmin(),
  staleTime: 0,
});
type AdminData = Awaited<ReturnType<typeof getAdmin>>;
type Row = Record<string, unknown>;
type Section = ContentTable | "overview" | "enquiries" | "photos";
const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: LandPlot },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "photos", label: "Photographs", icon: ImageIcon },
  { id: "videos", label: "Video gallery", icon: Video },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "company_info", label: "Company & contact", icon: Building2 },
  { id: "enquiries", label: "Enquiries", icon: MessageSquare },
] as const;
const fieldSets: Record<
  ContentTable,
  {
    key: string;
    label: string;
    type?: "textarea" | "location" | "category" | "number" | "images";
  }[]
> = {
  projects: [
    { key: "name", label: "Project name" },
    { key: "location_id", label: "Location", type: "location" },
    { key: "address", label: "Address" },
    { key: "category", label: "Property category", type: "category" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "plot_sizes", label: "Plot sizes" },
    { key: "price", label: "Price" },
    { key: "availability", label: "Confirmed availability" },
    { key: "approval", label: "Approval information" },
    { key: "map_url", label: "Map link (HTTPS)" },
    { key: "images", label: "Project photographs", type: "images" },
  ],
  locations: [
    { key: "town", label: "Town" },
    { key: "locality", label: "Locality" },
  ],
  videos: [
    { key: "title", label: "Video title" },
    { key: "url", label: "Instagram or YouTube link" },
    { key: "category", label: "Category" },
    { key: "sort_order", label: "Display order", type: "number" },
  ],
  testimonials: [
    { key: "name", label: "Customer name" },
    { key: "quote", label: "Verified customer testimonial", type: "textarea" },
  ],
  company_info: [
    { key: "name", label: "Company name" },
    { key: "introduction", label: "Introduction", type: "textarea" },
    { key: "mission", label: "Mission", type: "textarea" },
    { key: "leadership", label: "Leadership introduction" },
    { key: "experience", label: "Confirmed company experience" },
    { key: "phone", label: "Phone / WhatsApp" },
    { key: "address", label: "Business address", type: "textarea" },
    { key: "instagram", label: "Instagram profile" },
    { key: "facebook", label: "Facebook profile" },
    { key: "youtube", label: "YouTube channel" },
  ],
};
export function AdminDashboard() {
  const { data } = useSuspenseQuery(adminQuery);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>("overview");
  const [editor, setEditor] = useState<{ table: ContentTable; row: Row } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    table: Exclude<ContentTable, "company_info">;
    id: string;
    name: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  async function refresh() {
    await Promise.all([
      qc.invalidateQueries({ queryKey: ["admin"] }),
      qc.invalidateQueries({ queryKey: ["site"] }),
    ]);
  }
  async function remove() {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await deleteContent({ data: { table: deleteTarget.table, id: deleteTarget.id } });
      await refresh();
      setDeleteTarget(null);
      toast.success("Content deleted.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Unable to delete.");
    } finally {
      setBusy(false);
    }
  }
  async function reorder(row: AdminData["videos"][number], delta: number) {
    try {
      await saveContent({
        data: { table: "videos", payload: { ...row, sort_order: row.sort_order + delta } },
      });
      await refresh();
    } catch {
      toast.error("Unable to reorder this video.");
    }
  }
  const active = sections.find((s) => s.id === section);
  const table: ContentTable =
    section === "photos"
      ? "projects"
      : section === "projects" ||
          section === "locations" ||
          section === "videos" ||
          section === "testimonials" ||
          section === "company_info"
        ? section
        : "projects";
  const rows = data[table];
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Brand />
        <nav className="admin-nav" aria-label="Administrator sections">
          {sections.map((s) => (
            <Button
              key={s.id}
              variant="navigation"
              className="text-xs h-11 shrink-0"
              data-selected={s.id === section}
              onClick={() => setSection(s.id)}
            >
              <s.icon />
              {s.label}
            </Button>
          ))}
        </nav>
        <div className="mt-8">
          <Button variant="navigation" asChild className="text-xs">
            <Link to="/">View website</Link>
          </Button>
        </div>
      </aside>
      <div className="admin-main">
        <div className="admin-top">
          <div>
            <div className="eyebrow">City Pin Builders / Administration</div>
            <h1 className="mt-3">{active?.label}</h1>
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Sign out"
            title="Sign out"
            onClick={async () => {
              await supabase.auth.signOut();
              await navigate({ to: "/auth" });
            }}
          >
            <LogOut />
          </Button>
        </div>
        {section === "overview" ? (
          <>
            <div className="stat-grid">
              {[
                ["Total enquiries", data.enquiries.length],
                ["New enquiries", data.enquiries.filter((e) => e.status === "New").length],
                ["Published projects", data.projects.filter((p) => p.published).length],
                ["Draft projects", data.projects.filter((p) => !p.published).length],
              ].map(([label, value]) => (
                <div key={label} className="stat">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <h2 className="font-display text-3xl mb-4">Latest enquiries</h2>
            {data.enquiries.slice(0, 5).map((e) => (
              <div className="admin-row" key={e.id}>
                <div>
                  <h3>{e.name}</h3>
                  <p>
                    {e.preferred_location || "No preferred location"} · {e.phone}
                  </p>
                </div>
                <span className="badge-status">{e.status}</span>
              </div>
            ))}
            {!data.enquiries.length && (
              <p className="text-sm text-muted-foreground py-6">No enquiries yet.</p>
            )}
            <div className="mt-10 border-t border-border pt-6">
              <h2 className="font-display text-3xl">Your project collection</h2>
              <p className="section-intro">
                {data.projects.length} projects · {data.locations.length} locations ·{" "}
                {data.videos.length} videos
              </p>
              <Button className="mt-5" onClick={() => setSection("projects")}>
                Manage projects
              </Button>
            </div>
          </>
        ) : section === "enquiries" ? (
          <>
            <div className="grid sm:grid-cols-[1fr_auto] gap-4 mb-6 items-center">
              <h2 className="text-sm">{data.enquiries.length} customer enquiries</h2>
              <select
                className="field"
                aria-label="Filter enquiry status"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">All statuses</option>
                {enquiryStatuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            {data.enquiries
              .filter((e) => !filter || e.status === filter)
              .map((e) => (
                <div className="admin-row" key={e.id}>
                  <div>
                    <h3>{e.name}</h3>
                    <p>
                      {e.phone} · {e.preferred_location || "Any location"} ·{" "}
                      {e.property_type || "Any property"}
                    </p>
                    {e.project_id && (
                      <p>{data.projects.find((p) => p.id === e.project_id)?.name}</p>
                    )}
                    {e.message && <p className="max-w-2xl">{e.message}</p>}
                    <p>{new Date(e.created_at).toLocaleString("en-IN")}</p>
                  </div>
                  <div className="grid gap-2">
                    <select
                      className="field text-xs"
                      aria-label={`Status for ${e.name}`}
                      value={e.status}
                      onChange={async (event) => {
                        try {
                          await updateEnquiry({
                            data: {
                              id: e.id,
                              status: event.target.value as (typeof enquiryStatuses)[number],
                            },
                          });
                          await refresh();
                          toast.success("Enquiry updated.");
                        } catch {
                          toast.error("Unable to update enquiry.");
                        }
                      }}
                    >
                      {enquiryStatuses.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" asChild>
                        <a href={`tel:${e.phone}`} aria-label={`Call ${e.name}`}>
                          <Phone />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" asChild>
                        <a
                          href={whatsappUrl(e.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${e.name}`}
                        >
                          <MessageSquare />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            {!data.enquiries.length && (
              <p className="text-muted-foreground py-8 text-sm">No customer enquiries yet.</p>
            )}
          </>
        ) : (
          <>
            <div className="flex justify-between items-center gap-4 mb-7">
              <p className="text-xs text-muted-foreground">
                {rows.length} {section === "photos" ? "project galleries" : "records"}
              </p>
              {section !== "photos" && table !== "company_info" && (
                <Button onClick={() => setEditor({ table, row: {} })}>
                  <Plus />
                  Add{" "}
                  {table === "projects"
                    ? "project"
                    : table === "locations"
                      ? "location"
                      : table === "videos"
                        ? "video"
                        : "testimonial"}
                </Button>
              )}
            </div>
            {rows.map((row) => {
              const r: Row = row;
              const id = String(r["id"]);
              const title = String(
                r["name"] ?? r["title"] ?? `${r["town"] ?? ""} ${r["locality"] ?? ""}`,
              );
              return (
                <div className="admin-row" key={id}>
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3>{title}</h3>
                      {table !== "company_info" && (
                        <span className="badge-status">
                          {r["published"] ? "Published" : "Draft"}
                        </span>
                      )}
                    </div>
                    <p>
                      {String(r["address"] ?? r["url"] ?? r["quote"] ?? r["locality"] ?? "")}
                      {table === "projects" && section === "photos"
                        ? ` · ${Array.isArray(r["images"]) ? r["images"].length : 0} photographs`
                        : ""}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {table === "videos" && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Move earlier"
                          aria-label={`Move ${title} earlier`}
                          onClick={() => {
                            const video = data.videos.find((v) => v.id === id);
                            if (video) void reorder(video, -1);
                          }}
                        >
                          <ArrowUp />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Move later"
                          aria-label={`Move ${title} later`}
                          onClick={() => {
                            const video = data.videos.find((v) => v.id === id);
                            if (video) void reorder(video, 1);
                          }}
                        >
                          <ArrowDown />
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Edit"
                      aria-label={`Edit ${title}`}
                      onClick={() => setEditor({ table, row: r })}
                    >
                      {section === "photos" ? <ImageIcon /> : <Pencil />}
                    </Button>
                    {table !== "company_info" && section !== "photos" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Delete"
                        aria-label={`Delete ${title}`}
                        onClick={() => setDeleteTarget({ table, id, name: title })}
                      >
                        <Trash2 />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
            {!rows.length && <p className="text-sm text-muted-foreground py-8">No records yet.</p>}
          </>
        )}
        <Dialog
          open={Boolean(editor)}
          onOpenChange={(open) => {
            if (!open) setEditor(null);
          }}
        >
          <DialogContent className="max-w-2xl dialog-scroll">
            <DialogTitle className="font-display text-3xl">
              {editor?.row["id"] ? "Edit" : "Add"}{" "}
              {editor?.table === "company_info"
                ? "company information"
                : editor?.table?.replace("_", " ")}
            </DialogTitle>
            <DialogDescription>
              Only publish confirmed information. Leave unknown details empty.
            </DialogDescription>
            {editor && (
              <ContentEditor
                key={`${editor.table}-${editor.row["id"] ?? "new"}`}
                table={editor.table}
                row={editor.row}
                locations={data.locations}
                onDone={async () => {
                  await refresh();
                  setEditor(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>
        <Dialog
          open={Boolean(deleteTarget)}
          onOpenChange={(open) => {
            if (!open) setDeleteTarget(null);
          }}
        >
          <DialogContent>
            <DialogTitle>Delete {deleteTarget?.name}?</DialogTitle>
            <DialogDescription>
              This removes the record. This action cannot be undone.
            </DialogDescription>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => void remove()} disabled={busy}>
                {busy ? "Deleting…" : "Delete"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
function ContentEditor({
  table,
  row,
  locations,
  onDone,
}: {
  table: ContentTable;
  row: Row;
  locations: AdminData["locations"];
  onDone: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState<string[]>(
    Array.isArray(row["images"])
      ? row["images"].filter((v): v is string => typeof v === "string")
      : [],
  );
  const [uploading, setUploading] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const payload: Row = {
      ...(typeof row["id"] === "string" ? { id: row["id"] } : {}),
      ...Object.fromEntries(f.entries()),
    };
    if (table !== "company_info") payload["published"] = f.get("published") === "on";
    if (table === "projects") {
      payload["location_id"] = f.get("location_id") || null;
      payload["images"] = images;
    }
    if (table === "company_info") payload["id"] = "main";
    setBusy(true);
    try {
      await saveContent({ data: { table, payload } });
      toast.success("Changes saved.");
      await onDone();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save changes.");
    } finally {
      setBusy(false);
    }
  }
  async function upload(file: File | undefined) {
    if (!file) return;
    setError("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 20 * 1024 * 1024
    ) {
      setError("Choose a JPEG, PNG or WebP image under 20 MB.");
      return;
    }
    setUploading(true);
    const ext = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
    const path = `properties/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("property-media").upload(path, file);
    if (error) setError("Photograph upload failed. Please try again.");
    else setImages((prev) => [...prev, path]);
    setUploading(false);
  }
  return (
    <form onSubmit={submit} className="editor-grid mt-4">
      {fieldSets[table].map((field) =>
        field.type === "images" ? (
          <div key={field.key} className="form-full">
            <label className="form-label mb-3">
              {field.label}
              <input
                className="field"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                disabled={uploading}
                onChange={(e) => void upload(e.target.files?.[0])}
              />
            </label>
            {uploading && <p className="text-xs text-muted-foreground">Uploading photograph…</p>}
            <div className="grid grid-cols-3 gap-3">
              {images.map((path) => (
                <div key={path} className="relative">
                  <PhotoPreview path={path} />
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute top-1 right-1 h-7 w-7"
                    aria-label="Remove photograph"
                    title="Remove photograph"
                    type="button"
                    onClick={() => setImages((prev) => prev.filter((p) => p !== path))}
                  >
                    <X />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <label
            className={`form-label ${field.type === "textarea" ? "form-full" : ""}`}
            key={field.key}
          >
            {field.label}
            {field.type === "textarea" ? (
              <textarea
                aria-label={field.label}
                className="field min-h-24"
                name={field.key}
                defaultValue={String(row[field.key] ?? "")}
              />
            ) : field.type === "location" ? (
              <select
                aria-label={field.label}
                className="field"
                name={field.key}
                defaultValue={String(row[field.key] ?? "")}
              >
                <option value="">Choose a location</option>
                {locations.map((l) => (
                  <option value={l.id} key={l.id}>
                    {l.town}
                    {l.locality ? ` · ${l.locality}` : ""}
                  </option>
                ))}
              </select>
            ) : field.type === "category" ? (
              <select
                aria-label={field.label}
                className="field"
                name={field.key}
                defaultValue={String(row[field.key] ?? "Residential plots")}
              >
                {propertyTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            ) : (
              <input
                aria-label={field.label}
                className="field"
                type={field.type === "number" ? "number" : "text"}
                name={field.key}
                required={["name", "town", "title", "url", "quote", "phone"].includes(field.key)}
                defaultValue={String(row[field.key] ?? "")}
              />
            )}
          </label>
        ),
      )}
      {table !== "company_info" && (
        <label className="form-full flex items-center gap-3 text-xs">
          <input type="checkbox" name="published" defaultChecked={Boolean(row["published"])} />
          Published on the website
        </label>
      )}
      {error && (
        <p className="form-error form-full" role="alert">
          {error}
        </p>
      )}
      <div className="form-full flex justify-end pt-4 border-t border-border">
        <Button type="submit" disabled={busy || uploading}>
          {busy ? <Loader2 className="animate-spin" /> : null}
          {busy ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
function PhotoPreview({ path }: { path: string }) {
  const { data } = useQuery({
    queryKey: ["admin", "photo", path],
    queryFn: async () => {
      if (path.startsWith("https://")) return path;
      const { data, error } = await supabase.storage
        .from("property-media")
        .createSignedUrl(path, 3600);
      if (error) throw error;
      return data.signedUrl;
    },
  });
  return data ? (
    <img
      src={data}
      alt="Project photograph"
      className="w-full aspect-square object-cover rounded-sm"
    />
  ) : (
    <div className="project-image aspect-square">
      <ImageIcon />
    </div>
  );
}
