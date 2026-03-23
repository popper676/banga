import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { otp, machineId, sessions } = await request.json();

    if (!otp || !machineId) {
      return NextResponse.json(
        { error: 'OTP and Machine ID are required' },
        { status: 400 }
      );
    }

    const { data: settings, error: settingsError } = await supabaseAdmin
      .from('settings')
      .select('*')
      .eq('id', 'security')
      .single();

    if (settingsError || !settings || settings.otp !== otp) {
      return NextResponse.json(
        { error: 'Invalid OTP' },
        { status: 401 }
      );
    }

    const otpAge = Date.now() - (settings.generated_at || 0);
    const OTP_EXPIRY = 10 * 60 * 1000;
    if (otpAge > OTP_EXPIRY) {
      return NextResponse.json(
        { error: 'OTP has expired' },
        { status: 401 }
      );
    }

    const { data: device, error: findError } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('machine_id', machineId)
      .single();

    if (findError || !device) {
      return NextResponse.json(
        { error: 'Device not found. Please register first.' },
        { status: 404 }
      );
    }

    const sessionsToAdd = sessions || settings.remaining_sessions || 100;
    const newSessions = device.remaining_sessions + sessionsToAdd;

    const { data: updatedDevice, error: updateError } = await supabaseAdmin
      .from('devices')
      .update({
        remaining_sessions: newSessions,
        activated: true,
        last_seen: Date.now(),
      })
      .eq('id', device.id)
      .select()
      .single();

    if (updateError) {
      console.error('Error activating device:', updateError);
      return NextResponse.json(
        { error: 'Failed to activate device' },
        { status: 500 }
      );
    }

    await supabaseAdmin
      .from('settings')
      .update({
        otp: null,
        generated_at: null,
        updated_at: Date.now(),
      })
      .eq('id', 'security');

    return NextResponse.json({
      success: true,
      device: {
        id: updatedDevice.id,
        name: updatedDevice.name,
        machineId: updatedDevice.machine_id,
        remainingSessions: updatedDevice.remaining_sessions,
        activated: updatedDevice.activated,
      },
      sessionsAdded: sessionsToAdd,
      message: 'Device activated successfully',
    });
  } catch (error) {
    console.error('Error in activation:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
