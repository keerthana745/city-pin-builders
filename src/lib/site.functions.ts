import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
export const getSite = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Website content is temporarily unavailable.");
  const db = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const [projects, locations, videos, company, testimonials] = await Promise.all([
    db.from("projects").select("*").eq("published", true).order("created_at"),
    db.from("locations").select("*").eq("published", true).order("town"),
    db.from("videos").select("*").eq("published", true).order("sort_order"),
    db.from("company_info").select("*").eq("id", "main").single(),
    db.from("testimonials").select("*").eq("published", true),
  ]);
  for (const result of [projects, locations, videos, company, testimonials])
    if (result.error) throw new Error("Unable to load website content. Please try again.");
  if (!company.data) throw new Error("Company information is unavailable.");
  const publicUrl = import.meta.env["VITE_SUPABASE_URL"];
  const resolved = await Promise.all(
    (projects.data ?? []).map(async (p) => {
      const paths = p.images.filter((i) => !i.startsWith("https://"));
      const signed = paths.length
        ? await db.storage.from("property-media").createSignedUrls(paths, 3600)
        : null;
      const images = p.images
        .map((i) =>
          i.startsWith("https://")
            ? i
            : signed?.data?.find((s) => s.path === i)?.signedUrl?.replace(url, publicUrl),
        )
        .filter((i): i is string => Boolean(i));
      return { ...p, images };
    }),
  );
  return {
    projects: resolved,
    locations: locations.data ?? [],
    videos: videos.data ?? [],
    company: company.data,
    testimonials: testimonials.data ?? [],
  };
});
