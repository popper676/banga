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
    const { machineId, name } = await request.json();

    if (!machineId) {
      return NextResponse.json(
        { error: 'Machine ID is required' },
        { status: 400 }
      );
    }

    const deviceName = name || `Device-${machineId.substring(0, 8)}`;

    const { data: existingDevice, error: findError } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('machine_id', machineId)
      .single();

    if (existingDevice) {
      return NextResponse.json({
        ok: true,
        isNew: false,
        deviceId: existingDevice.id,
        deviceName: existingDevice.name,
        remainingSessions: existingDevice.remaining_sessions,
        activated: existingDevice.activated,
      });
    }

    const { data: newDevice, error: insertError } = await supabaseAdmin
      .from('devices')
      .insert({
        name: deviceName,
        machine_id: machineId,
        remaining_sessions: 0,
        activated: false,
        created_at: Date.now(),
      })
      .select()
      .single();

    if (insertError) {
      console.error('Error creating device:', insertError);
      return NextResponse.json(
        { error: 'Failed to register device' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      isNew: true,
      deviceId: newDevice.id,
      deviceName: newDevice.name,
      remainingSessions: newDevice.remaining_sessions,
      activated: newDevice.activated,
    });
  } catch (error) {
    console.error('Error in device registration:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
