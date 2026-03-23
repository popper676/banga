import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Disable caching for this route
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { sessions } = await request.json();

    if (typeof sessions !== 'number' || sessions <= 0) {
      return NextResponse.json(
        { error: 'Invalid sessions count' },
        { status: 400 }
      );
    }

    const { data: device, error: findError } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('id', id)
      .single();

    if (findError || !device) {
      return NextResponse.json(
        { error: 'Device not found' },
        { status: 404 }
      );
    }

    const newSessions = device.remaining_sessions + sessions;

    const { data: updatedDevice, error: updateError } = await supabaseAdmin
      .from('devices')
      .update({
        remaining_sessions: newSessions,
        activated: true,
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('Error adding sessions:', updateError);
      return NextResponse.json(
        { error: 'Failed to add sessions' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      success: true,
      device: {
        id: updatedDevice.id,
        name: updatedDevice.name,
        machineId: updatedDevice.machine_id,
        remainingSessions: updatedDevice.remaining_sessions,
        activated: updatedDevice.activated,
        createdAt: updatedDevice.created_at,
        lastSeen: updatedDevice.last_seen,
      },
      message: `Added ${sessions} sessions successfully`,
    });
  } catch (error) {
    console.error('Error adding sessions:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
