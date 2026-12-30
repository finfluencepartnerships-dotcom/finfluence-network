import { NextResponse } from "next/server";
import { creatorSchema, getValidationErrorMessage } from "@/lib/validation";
import { supabaseAdmin } from "@/lib/supabase/server";
import { formatNotification, sendNotification } from "@/lib/email";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form response." }, { status: 400 });
  }

  const parsed = creatorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: getValidationErrorMessage(parsed.error) }, { status: 400 });
  }

  try {
    const supabase = supabaseAdmin();
    const application = {
      ...parsed.data,
      instagram_url: parsed.data.instagram_url || null,
      youtube_url: parsed.data.youtube_url || null,
      telegram_url: parsed.data.telegram_url || null,
    };
    const { data, error } = await supabase.from("creator_applications").insert(application).select("id").single();
    if (error) throw error;
    await sendNotification(
      "New creator application — Finfluence Network",
      formatNotification("New creator application", { ...parsed.data, application_id: data.id }),
    );
    return NextResponse.json({ success: true, applicationId: data.id });
  } catch (e) {
    console.error("Creator application could not be stored:", e instanceof Error ? e.message : "Unknown error");
    return NextResponse.json({ error: "Application could not be submitted. Please try again." }, { status: 500 });
  }
}
