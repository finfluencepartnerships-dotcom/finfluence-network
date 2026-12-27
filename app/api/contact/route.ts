import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { createServerClient } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const parsed = contactSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = createServerClient();
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) throw error;
    await sendNotification(`Website enquiry: ${parsed.data.subject}`, `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone || "Not provided"}\n\n${parsed.data.message}`);
    return NextResponse.json({ received: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not receive your message. Please try again." }, { status: 500 });
  }
}
