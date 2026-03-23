import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkKillswitch, killswitchResponse } from '@/lib/killswitch';

// Disable caching for this route
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(request: Request) {
  // Killswitch check
  if (checkKillswitch()) {
    return killswitchResponse();
  }

  try {
    const { machineId } = await request.json();

    if (!machineId) {
      return NextResponse.json(
        { error: 'Machine ID is required' },
        { status: 400 }
      );
    }

    const { data: device, error } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('machine_id', machineId)
      .single();

    if (error || !device) {
      return NextResponse.json(
        { error: 'Device not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      deviceId: device.id,
      deviceName: device.name,
      remainingSessions: device.remaining_sessions,
      activated: device.activated,
    });
  } catch (error) {
    console.error('Error checking device status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
