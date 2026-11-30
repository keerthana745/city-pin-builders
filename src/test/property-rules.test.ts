import { describe, it, expect } from "vitest";
import { enquirySchema, enquiryStatuses } from "@/lib/enquiry";
import { projectSchema, canManage } from "@/lib/admin-schema";
import { filterProjects } from "@/lib/project-filter";
import type { Database } from "@/integrations/supabase/types";
// These business rules intentionally test actual records and validation, not page copy.
const project = (published: boolean): Database["public"]["Tables"]["projects"]["Row"] => ({
  id: "11111111-1111-4111-8111-111111111111",
  name: "Divyam Nagar",
  address: "Nallampalli",
  location_id: null,
  description: "",
  category: "Residential plots",
  plot_sizes: "",
  price: "",
  availability: "",
  approval: "",
  images: [],
  map_url: "",
  published,
  created_at: "2026-11-30T00:00:00Z",
});
describe("City Pin Builders content rules", () => {
  it("new projects remain unpublished drafts with unknown prices and approval information empty", () => {
    const draft = projectSchema.parse({ name: "Divyam Nagar" });
    expect(draft.published).toBe(false);
    expect(draft.price).toBe("");
    expect(draft.approval).toBe("");
  });
  it("publication requires confirmed availability rather than an invented default", () => {
    expect(projectSchema.safeParse({ ...project(false), published: true }).success).toBe(false);
    expect(
      projectSchema.safeParse({
        ...project(false),
        published: true,
        availability: "Available for enquiries",
      }).success,
    ).toBe(true);
  });
  it("only an administrator can manage content", () => {
    expect(canManage(false)).toBe(false);
    expect(canManage(true)).toBe(true);
  });
  it("enquiry states are New, Contacted, Converted and Closed", () => {
    expect(enquiryStatuses).toEqual(["New", "Contacted", "Converted", "Closed"]);
  });
  it("customer enquiries require a name and valid phone number", () => {
    const base = {
      name: "Keerthana",
      phone: "+91 96777 95110",
      preferred_location: "Dharmapuri",
      project_id: null,
      property_type: "Residential plots",
      message: "",
    };
    expect(enquirySchema.safeParse(base).success).toBe(true);
    expect(enquirySchema.safeParse({ ...base, phone: "123" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...base, name: "" }).success).toBe(false);
  });
});

describe("Published location search", () => {
  it("only includes actual published records for Dharmapuri and Nallampalli", () => {
    const location = {
      id: "22222222-2222-4222-8222-222222222222",
      town: "Dharmapuri",
      locality: "Nallampalli",
      published: true,
    };
    const published = { ...project(true), location_id: location.id };
    const draft = {
      ...project(false),
      location_id: location.id,
      id: "33333333-3333-4333-8333-333333333333",
    };
    expect(filterProjects([published, draft], [location], "Dharmapuri", "Nallampalli")).toEqual([
      published,
    ]);
    expect(filterProjects([published, draft], [location], "Hosur", "")).toEqual([]);
  });
});
