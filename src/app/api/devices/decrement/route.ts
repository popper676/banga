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

    if (device.remaining_sessions <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'No sessions remaining',
          remainingSessions: 0
        },
        { status: 400 }
      );
    }

    const newRemainingSessions = device.remaining_sessions - 1;
    const shouldBeActivated = newRemainingSessions > 0;

    const { data: updatedDevice, error: updateError } = await supabaseAdmin
      .from('devices')
      .update({
        remaining_sessions: newRemainingSessions,
        activated: shouldBeActivated,
        last_seen: Date.now(),
      })
      .eq('id', device.id)
      .select()
      .single();

    if (updateError) {
      console.error('Error decrementing sessions:', updateError);
      return NextResponse.json(
        { error: 'Failed to decrement sessions' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      remainingSessions: updatedDevice.remaining_sessions,
      message: 'Session decremented successfully',
    });
  } catch (error) {
    console.error('Error in decrement:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
