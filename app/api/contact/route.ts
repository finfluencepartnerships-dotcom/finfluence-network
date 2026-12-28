import { NextResponse } from "next/server";
import { contactSchema, getValidationErrorMessage } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatNotification, sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form response." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: getValidationErrorMessage(parsed.error) }, { status: 400 });
  }

  try {
    const supabase = supabaseAdmin();
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) throw error;
    await sendNotification(
      "New website message — Finfluence Network",
      formatNotification("New website message", parsed.data),
    );
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Contact message could not be stored:", e instanceof Error ? e.message : "Unknown error");
    return NextResponse.json({ error: "Message could not be sent. Please try again." }, { status: 500 });
  }
}
