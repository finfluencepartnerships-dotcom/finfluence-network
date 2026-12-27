export async function sendNotification(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BUSINESS_EMAIL;
  if (!apiKey || !to) return;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.NOTIFICATION_FROM || "Finfluence Network <notifications@finfluencenetwork.com>",
      to: [to],
      subject,
      ...(text.trim().startsWith("<") ? { html: text } : { text }),
    }),
  });
}
