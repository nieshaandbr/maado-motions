import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    return z
      .object({
        name: z.string().min(1).max(100),
        email: z.string().email().max(255),
        phone: z.string().max(50).optional(),
        service_type: z.string().min(1).max(100),
        preferred_date: z.string().optional(),
        budget_range: z.string().max(100).optional(),
        location: z.string().max(200).optional(),
        notes: z.string().max(2000).optional(),
        inspiration_urls: z.array(z.string().url().max(500)).max(10).optional(),
      })
      .parse(input);
  })
  .handler(async ({ data }) => {
    const { data: result, error } = await supabaseAdmin
      .from("enquiries")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
        service_type: data.service_type,
        preferred_date: data.preferred_date ?? null,
        budget_range: data.budget_range ?? null,
        location: data.location ?? null,
        notes: data.notes ?? null,
        inspiration_urls: data.inspiration_urls ?? [],
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to submit enquiry: ${error.message}`);
    }

    return { success: true, enquiry: result };
  });

export const getEnquiries = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabaseAdmin
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch enquiries: ${error.message}`);
    }

    return { enquiries: data ?? [] };
  }
);

export const updateEnquiryStatus = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    return z
      .object({
        id: z.string().uuid(),
        status: z.enum(["new", "contacted", "in_progress", "completed", "cancelled"]),
      })
      .parse(input);
  })
  .handler(async ({ data }) => {
    const { error } = await supabaseAdmin
      .from("enquiries")
      .update({ status: data.status })
      .eq("id", data.id);

    if (error) {
      throw new Error(`Failed to update enquiry: ${error.message}`);
    }

    return { success: true };
  });
