import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const parsed = contactSchema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = supabaseAdmin();
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) throw error;
    await sendNotification("New website message — Finfluence Network",
      `<h2>${safe(parsed.data.subject)}</h2><p>From: ${safe(parsed.data.name)} (${safe(parsed.data.email)})</p><p>${safe(parsed.data.message)}</p>`);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Message could not be sent. Please try again." }, { status: 500 });
  }
}

function safe(v: string) { return v.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]!)); }
