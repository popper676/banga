import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function GET() {
  try {
    const { data: settings, error: findError } = await supabaseAdmin
      .from('settings')
      .select('*')
      .eq('id', 'security')
      .single();

    if (findError && findError.code !== 'PGRST116') {
      console.error('Error fetching OTP:', findError);
      return NextResponse.json(
        { error: 'Failed to fetch OTP' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      otp: settings?.otp || null,
      generatedAt: settings?.generated_at || null,
    });
  } catch (error) {
    console.error('Error fetching OTP:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { action, code } = body;

    if (action === 'verify' && code) {
      const { data: settings, error: findError } = await supabaseAdmin
        .from('settings')
        .select('*')
        .eq('id', 'security')
        .single();

      if (findError || !settings || settings.otp !== code) {
        return NextResponse.json({ ok: false, error: 'Invalid OTP' });
      }

      const otpAge = Date.now() - (settings.generated_at || 0);
      const OTP_EXPIRY = 10 * 60 * 1000;
      if (otpAge > OTP_EXPIRY) {
        return NextResponse.json({ ok: false, error: 'OTP expired' });
      }

      return NextResponse.json({ ok: true });
    }

    const otp = generateOTP();
    const now = Date.now();

    const { error } = await supabaseAdmin
      .from('settings')
      .upsert({
        id: 'security',
        otp,
        generated_at: now,
        updated_at: now,
      });

    if (error) {
      console.error('Error generating OTP:', error);
      return NextResponse.json(
        { error: 'Failed to generate OTP' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      otp,
      generatedAt: now,
    });
  } catch (error) {
    console.error('Error generating OTP:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const { error } = await supabaseAdmin
      .from('settings')
      .update({
        otp: null,
        generated_at: null,
        updated_at: Date.now(),
      })
      .eq('id', 'security');

    if (error) {
      console.error('Error clearing OTP:', error);
      return NextResponse.json(
        { error: 'Failed to clear OTP' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'OTP cleared',
    });
  } catch (error) {
    console.error('Error clearing OTP:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
