import { z } from "zod";

const optionalText = z.union([z.string().trim().max(500), z.literal("")]).optional();
const optionalUrl = z.union([
  z.literal(""),
  z.string().trim().url().max(500).refine((value) => /^https?:\/\//i.test(value)),
]).optional();
const optionalSocialUrl = z.preprocess(
  (value) => value === undefined || (typeof value === "string" && value.trim() === "") ? undefined : value,
  optionalUrl,
);
const optionalNumber = z.preprocess(
  (value) => value === undefined || value === "" ? 0 : typeof value === "string" ? Number(value) : value,
  z.number().int().min(0).max(10_000_000_000),
);

export const creatorApplicationSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(6).max(30),
  instagram_url: optionalSocialUrl,
  youtube_url: optionalSocialUrl,
  telegram_url: optionalSocialUrl,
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
  website: optionalUrl,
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

const fieldLabels: Record<string, string> = {
  company_name: "company name",
  contact_person: "contact person",
  email: "email address",
  phone: "phone number",
  website: "website URL",
  industry: "industry",
  objective: "campaign objective",
  full_name: "full name",
  instagram_url: "Instagram URL",
  youtube_url: "YouTube URL",
  telegram_url: "Telegram URL",
  niche: "primary niche",
  instagram_followers: "Instagram follower count",
  youtube_subscribers: "YouTube subscriber count",
  telegram_members: "Telegram member count",
  audience_location: "audience location",
  collaboration_details: "content details",
  name: "name",
  subject: "subject",
  message: "message",
};

export function getValidationErrorMessage(error: z.ZodError): string {
  const issue = error.issues[0];
  if (!issue) return "Please check the information you entered.";
  if (issue.path[0] === "email" && issue.code === "invalid_string" && issue.validation === "email") {
    return "Please enter a valid email address.";
  }
  const field = fieldLabels[String(issue.path[0])] ?? "submitted information";
  if (issue.code === "too_small") return `Please complete the ${field} field.`;
  return `Please check the ${field} field.`;
}
