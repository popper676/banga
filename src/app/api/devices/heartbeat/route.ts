import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { checkKillswitch, killswitchResponse } from '@/lib/killswitch';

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

    const { data: device, error: findError } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('machine_id', machineId)
      .single();

    if (findError || !device) {
      return NextResponse.json(
        { error: 'Device not found' },
        { status: 404 }
      );
    }

    const { error: updateError } = await supabaseAdmin
      .from('devices')
      .update({ last_seen: Date.now() })
      .eq('id', device.id);

    if (updateError) {
      console.error('Error updating heartbeat:', updateError);
      return NextResponse.json(
        { error: 'Failed to update heartbeat' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      remainingSessions: device.remaining_sessions,
      activated: device.activated,
    });
  } catch (error) {
    console.error('Error in heartbeat:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
