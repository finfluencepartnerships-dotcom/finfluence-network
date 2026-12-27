import { NextRequest, NextResponse } from "next/server";
import { creatorApplicationSchema } from "@/lib/validation";
import { createServerClient } from "@/lib/supabase/server";
import { sendNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const parsed = creatorApplicationSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
    const supabase = createServerClient();
    const { data, error } = await supabase.from("creator_applications").insert(parsed.data).select("id").single();
    if (error) throw error;
    await sendNotification("New creator application", `Name: ${parsed.data.full_name}\nEmail: ${parsed.data.email}\nNiche: ${parsed.data.niche}\nReference: ${data.id}`);
    return NextResponse.json({ applicationId: data.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not receive your application. Please try again." }, { status: 500 });
  }
}
