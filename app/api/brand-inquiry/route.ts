import { NextResponse } from "next/server";
import { brandInquirySchema } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const parsed = brandInquirySchema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = supabaseAdmin();
    const { data, error } = await supabase.from("brand_inquiries").insert(parsed.data).select("id").single();
    if (error) throw error;
    await sendNotification("New brand inquiry — Finfluence Network",
      `<h2>New brand inquiry</h2><p>Company: ${escapeHtml(parsed.data.company_name)}</p><p>Contact: ${escapeHtml(parsed.data.contact_person)}</p><p>Email: ${escapeHtml(parsed.data.email)}</p><p>Phone: ${escapeHtml(parsed.data.phone)}</p>`);
    return NextResponse.json({ success: true, reference: data.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Submission could not be completed. Please try again or contact us on WhatsApp." }, { status: 500 });
  }
}

function escapeHtml(value: string) { return value.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]!)); }
