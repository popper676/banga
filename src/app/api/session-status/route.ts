import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET() {
  try {
    const { data: settings, error } = await supabaseAdmin
      .from('settings')
      .select('remaining_sessions')
      .eq('id', 'security')
      .single();

    if (error) {
      return NextResponse.json({ remainingSessions: 0 });
    }

    return NextResponse.json({ remainingSessions: settings?.remaining_sessions || 0 });
  } catch (error) {
    return NextResponse.json({ remainingSessions: 0 }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "decrement") {
      const { data: settings, error: findError } = await supabaseAdmin
        .from('settings')
        .select('remaining_sessions')
        .eq('id', 'security')
        .single();

      if (findError || !settings) {
        return NextResponse.json({ ok: false }, { status: 404 });
      }

      const newValue = Math.max(0, (settings.remaining_sessions || 0) - 1);

      const { error: updateError } = await supabaseAdmin
        .from('settings')
        .update({
          remaining_sessions: newValue,
          updated_at: Date.now(),
        })
        .eq('id', 'security');

      if (updateError) {
        return NextResponse.json({ ok: false }, { status: 500 });
      }

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
