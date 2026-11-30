import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";
import {
  companySchema,
  contentTables,
  locationSchema,
  projectSchema,
  testimonialSchema,
  videoSchema,
} from "./admin-schema";
import { enquiryStatuses } from "./enquiry";
export const getAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: admin, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !admin) throw new Error("This account does not have administrator access.");
    const db = context.supabase;
    const [projects, locations, videos, testimonials, company, enquiries] = await Promise.all([
      db.from("projects").select("*").order("created_at"),
      db.from("locations").select("*").order("town"),
      db.from("videos").select("*").order("sort_order"),
      db.from("testimonials").select("*"),
      db.from("company_info").select("*").eq("id", "main"),
      db.from("enquiries").select("*").order("created_at", { ascending: false }).limit(1000),
    ]);
    for (const r of [projects, locations, videos, testimonials, company, enquiries])
      if (r.error) throw new Error(r.error.message);
    return {
      projects: projects.data ?? [],
      locations: locations.data ?? [],
      videos: videos.data ?? [],
      testimonials: testimonials.data ?? [],
      company_info: company.data ?? [],
      enquiries: enquiries.data ?? [],
    };
  });
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({ table: z.enum(contentTables), payload: z.record(z.string(), z.unknown()) }),
  )
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Administrator access required.");
    const db = context.supabase;
    let error;
    switch (data.table) {
      case "projects":
        ({ error } = await db.from("projects").upsert(projectSchema.parse(data.payload)));
        break;
      case "locations":
        ({ error } = await db.from("locations").upsert(locationSchema.parse(data.payload)));
        break;
      case "videos":
        ({ error } = await db.from("videos").upsert(videoSchema.parse(data.payload)));
        break;
      case "testimonials":
        ({ error } = await db.from("testimonials").upsert(testimonialSchema.parse(data.payload)));
        break;
      case "company_info":
        ({ error } = await db.from("company_info").upsert(companySchema.parse(data.payload)));
        break;
    }
    if (error) throw new Error(error.message);
    return { success: true };
  });
export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      table: z.enum(["projects", "locations", "videos", "testimonials"]),
      id: z.string().uuid(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Administrator access required.");
    const { error } = await context.supabase.from(data.table).delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { success: true };
  });
export const updateEnquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid(), status: z.enum(enquiryStatuses) }))
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!admin) throw new Error("Administrator access required.");
    const { error } = await context.supabase
      .from("enquiries")
      .update({ status: data.status })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { success: true };
  });
