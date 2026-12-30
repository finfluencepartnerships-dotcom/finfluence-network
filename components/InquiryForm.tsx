"use client";

import { FormEvent, useState } from "react";

type Props = { kind: "brand" | "creator" | "contact" };
type Field = [name: string, label: string, type: "text" | "email" | "tel" | "url" | "number" | "textarea", required: boolean];

export default function InquiryForm({ kind }: Props) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const isBrand = kind === "brand";
  const isCreator = kind === "creator";
  const fields: Field[] = isBrand ? [
    ["company_name", "Company name", "text", true], ["contact_person", "Contact person", "text", true],
    ["email", "Business email", "email", true], ["phone", "Phone / WhatsApp", "tel", true],
    ["website", "Company website", "url", false], ["industry", "Industry", "text", true],
    ["objective", "Campaign objective", "textarea", true], ["platform", "Preferred platforms", "text", false],
    ["budget", "Estimated campaign budget", "text", false], ["details", "Additional details", "textarea", false],
  ] : isCreator ? [
    ["full_name", "Full name", "text", true], ["email", "Email address", "email", true],
    ["phone", "WhatsApp number", "tel", true], ["instagram_url", "Instagram Profile URL (Optional)", "url", false],
    ["youtube_url", "YouTube Channel URL (Optional)", "url", false], ["telegram_url", "Telegram Channel URL (Optional)", "url", false],
    ["niche", "Primary niche", "text", true], ["instagram_followers", "Instagram followers", "number", false],
    ["youtube_subscribers", "YouTube subscribers", "number", false], ["telegram_members", "Telegram members", "number", false],
    ["audience_location", "Audience location", "text", false], ["languages", "Languages", "text", false],
    ["collaboration_details", "Tell us about your content", "textarea", false],
  ] : [
    ["name", "Your name", "text", true], ["email", "Email address", "email", true],
    ["phone", "Phone number", "tel", false], ["subject", "Subject", "text", true],
    ["message", "Message", "textarea", true],
  ];

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setSubmitted(false);
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const endpoint = isBrand ? "brand-inquiry" : isCreator ? "creator-application" : "contact";
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { success?: boolean; error?: string; applicationId?: string; reference?: string } | null =
        await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "We couldn’t submit your message. Please try again.");
      }
      const reference = isCreator ? data.applicationId : isBrand ? data.reference : undefined;
      setMessage(reference
        ? `${isCreator ? "Application" : "Inquiry"} received. Reference: ${reference}`
        : "Thank you. Your message has been received.");
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "We couldn’t submit your message. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      {fields.map(([name, label, type, required]) => (
        <label className={type === "textarea" ? "field full" : "field"} key={name}>
          <span>{label}{required ? <i> *</i> : null}</span>
          {type === "textarea"
            ? <textarea name={name} required={required} rows={4} />
            : <input name={name} type={type} required={required} min={type === "number" ? 0 : undefined} />}
        </label>
      ))}
      <div className="field full consent">
        <label><input type="checkbox" required /> I agree to be contacted by Finfluence Network regarding this inquiry.</label>
        <p className="consent-note">See our <a href="/privacy">privacy policy</a>.</p>
      </div>
      <div className="field full">
        <button className="button dark" disabled={busy}>{busy ? "Submitting…" : isBrand ? "Submit campaign inquiry" : isCreator ? "Apply to join" : "Send message"}</button>
        {message && <p className={submitted ? "form-message" : "form-message error"} role={submitted ? "status" : "alert"}>{message}</p>}
      </div>
    </form>
  );
}
