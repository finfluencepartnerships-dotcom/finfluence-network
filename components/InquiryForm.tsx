"use client";

import { FormEvent, useState } from "react";

type Props = { kind: "brand" | "creator" | "contact" };

export default function InquiryForm({ kind }: Props) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const isBrand = kind === "brand";
  const isCreator = kind === "creator";
  const fields = isBrand ? [
    ["company_name", "Company name", "text", true], ["contact_person", "Contact person", "text", true],
    ["email", "Business email", "email", true], ["phone", "Phone / WhatsApp", "tel", true],
    ["website", "Company website", "url", false], ["industry", "Industry", "text", true],
    ["objective", "Campaign objective", "textarea", true], ["platform", "Preferred platforms", "text", false],
    ["budget", "Estimated campaign budget", "text", false], ["details", "Additional details", "textarea", false],
  ] : isCreator ? [
    ["full_name", "Full name", "text", true], ["email", "Email address", "email", true],
    ["phone", "WhatsApp number", "tel", true], ["instagram_url", "Instagram profile URL", "url", false],
    ["youtube_url", "YouTube channel URL", "url", false], ["telegram_url", "Telegram channel URL", "url", false],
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
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const endpoint = isBrand ? "brand-inquiry" : isCreator ? "creator-application" : "contact";
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setMessage(isCreator ? `Application received. Reference: ${data.applicationId}` : "Thank you. Your message has been received.");
      form.reset();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      {fields.map(([name, label, type, required]) => (
        <label className={type === "textarea" ? "field full" : "field"} key={name as string}>
          <span>{label as string}{required ? <i> *</i> : null}</span>
          {type === "textarea"
            ? <textarea name={name as string} required={!!required} rows={4} />
            : <input name={name as string} type={type as string} required={!!required} min={type === "number" ? 0 : undefined} />}
        </label>
      ))}
      <div className="field full consent">
        <label><input type="checkbox" required /> I agree to be contacted by Finfluence Network regarding this inquiry.</label>
      </div>
      <div className="field full">
        <button className="button dark" disabled={busy}>{busy ? "Submitting…" : isBrand ? "Submit campaign inquiry" : isCreator ? "Apply to join" : "Send message"}</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </div>
    </form>
  );
}
