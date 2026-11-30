import { z } from "zod";
export const contentTables = [
  "projects",
  "locations",
  "videos",
  "testimonials",
  "company_info",
] as const;
export type ContentTable = (typeof contentTables)[number];
const text = z.string().max(10000).default("");
const base = {
  id: z
    .string()
    .uuid()
    .default(() => crypto.randomUUID()),
};
export const projectSchema = z
  .object({
    ...base,
    name: z.string().trim().min(2).max(150),
    address: text,
    description: text,
    category: text,
    location_id: z.string().uuid().nullable().default(null),
    plot_sizes: text,
    price: text,
    availability: text,
    approval: text,
    map_url: z
      .string()
      .refine((v) => !v || v.startsWith("https://"), "Use an HTTPS map link.")
      .default(""),
    images: z.array(z.string()).default([]),
    published: z.boolean().default(false),
  })
  .refine(
    (p) => !p.published || Boolean(p.availability.trim()),
    "Confirm availability before publishing a project.",
  );
export const locationSchema = z.object({
  ...base,
  town: z.string().min(2),
  locality: text,
  published: z.boolean().default(true),
});
export const videoSchema = z.object({
  ...base,
  title: z.string().min(2),
  url: z
    .string()
    .url()
    .refine((v) => {
      try {
        const u = new URL(v);
        return (
          u.protocol === "https:" &&
          [
            "www.instagram.com",
            "instagram.com",
            "youtube.com",
            "www.youtube.com",
            "youtu.be",
          ].includes(u.hostname)
        );
      } catch {
        return false;
      }
    }, "Use an Instagram or YouTube HTTPS link."),
  category: text,
  sort_order: z.coerce.number().int().default(0),
  published: z.boolean().default(true),
});
export const testimonialSchema = z.object({
  ...base,
  name: z.string().min(2),
  quote: z.string().min(2),
  published: z.boolean().default(false),
});
export const companySchema = z.object({
  id: z.literal("main"),
  name: z.string().min(2),
  introduction: text,
  mission: text,
  leadership: text,
  experience: text,
  phone: z.string().min(10),
  address: text,
  instagram: text,
  facebook: text,
  youtube: text,
});
export function canManage(isAdmin: boolean) {
  return isAdmin === true;
}
