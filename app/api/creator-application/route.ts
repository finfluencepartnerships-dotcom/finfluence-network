import { NextResponse } from "next/server";
import { creatorSchema } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const parsed = creatorSchema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = supabaseAdmin();
    const { data, error } = await supabase.from("creator_applications").insert(parsed.data).select("id").single();
    if (error) throw error;
    await sendNotification("New creator application — Finfluence Network",
      `<h2>New creator application</h2><p>Name: ${safe(parsed.data.full_name)}</p><p>Email: ${safe(parsed.data.email)}</p><p>Niche: ${safe(parsed.data.niche)}</p><p>Application ID: ${data.id}</p>`);
    return NextResponse.json({ success: true, applicationId: data.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Application could not be submitted. Please try again." }, { status: 500 });
  }
}

function safe(v: string) { return v.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]!)); }
