import { NextRequest, NextResponse } from "next/server";
import { brandInquirySchema } from "@/lib/validation";
import { createServerClient } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const parsed = brandInquirySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = createServerClient();
    const { error } = await supabase.from("brand_inquiries").insert(parsed.data);
    if (error) throw error;
    await sendNotification("New brand inquiry", `Company: ${parsed.data.company_name}\nContact: ${parsed.data.contact_person}\nEmail: ${parsed.data.email}\nObjective: ${parsed.data.objective}`);
    return NextResponse.json({ received: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not receive your inquiry. Please try again." }, { status: 500 });
  }
}
