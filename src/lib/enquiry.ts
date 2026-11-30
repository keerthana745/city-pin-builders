import { z } from "zod";
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{10,20}$/, "Please enter a valid phone number.")
    .refine((s) => s.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  preferred_location: z.string().max(100),
  project_id: z.string().uuid().nullable(),
  property_type: z.string().max(100),
  message: z.string().trim().max(2000, "Please keep your message under 2,000 characters."),
});
export const enquiryStatuses = ["New", "Contacted", "Converted", "Closed"] as const;
