import { z } from "zod";

const optionalText = z.union([z.string().trim().max(500), z.literal("")]).optional();
const optionalNumber = z.union([z.string().trim(), z.number()]).optional().transform((value) => {
  if (value === undefined || value === "") return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
});

export const creatorApplicationSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(6).max(30),
  instagram_url: optionalText,
  youtube_url: optionalText,
  telegram_url: optionalText,
  niche: z.string().trim().min(2).max(120),
  instagram_followers: optionalNumber,
  youtube_subscribers: optionalNumber,
  telegram_members: optionalNumber,
  audience_location: optionalText,
  languages: optionalText,
  collaboration_details: optionalText,
});

export const creatorSchema = creatorApplicationSchema;

export const brandInquirySchema = z.object({
  company_name: z.string().trim().min(2).max(160),
  contact_person: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(6).max(30),
  website: optionalText,
  industry: z.string().trim().min(2).max(120),
  objective: z.string().trim().min(10).max(2000),
  platform: optionalText,
  budget: optionalText,
  details: optionalText,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: optionalText,
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(5000),
});
