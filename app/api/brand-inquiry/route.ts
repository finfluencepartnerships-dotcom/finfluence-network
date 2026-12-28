import { NextResponse } from "next/server";
import { brandInquirySchema, getValidationErrorMessage } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatNotification, sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form response." }, { status: 400 });
  }

  const parsed = brandInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: getValidationErrorMessage(parsed.error) }, { status: 400 });
  }

  try {
    const supabase = supabaseAdmin();
    const { data, error } = await supabase.from("brand_inquiries").insert(parsed.data).select("id").single();
    if (error) throw error;
    await sendNotification(
      "New brand inquiry — Finfluence Network",
      formatNotification("New brand inquiry", parsed.data),
    );
    return NextResponse.json({ success: true, reference: data.id });
  } catch (e) {
    console.error("Brand inquiry could not be stored:", e instanceof Error ? e.message : "Unknown error");
    return NextResponse.json({ error: "Submission could not be completed. Please try again or contact us on WhatsApp." }, { status: 500 });
  }
}
