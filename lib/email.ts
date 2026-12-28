export function formatNotification(
  title: string,
  details: Record<string, string | number | undefined>,
): string {
  const rows = Object.entries(details)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key.replaceAll("_", " ")}: ${value}`);
  return `${title}\n\n${rows.join("\n")}`;
}

export async function sendNotification(subject: string, text: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BUSINESS_EMAIL;
  if (!apiKey || !to) {
    console.error("Email notification not sent: RESEND_API_KEY or BUSINESS_EMAIL is not configured.");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: process.env.NOTIFICATION_FROM || "Finfluence Network <notifications@finfluencenetwork.com>",
        to: [to],
        subject,
        text,
      }),
    });
    if (!response.ok) {
      console.error(`Email notification failed with Resend status ${response.status}.`);
      return false;
    }
    return true;
  } catch {
    console.error("Email notification failed due to a network error.");
    return false;
  }
}
