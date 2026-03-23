import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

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

    const { data: updatedDevice, error: updateError } = await supabaseAdmin
      .from('devices')
      .update({
        remaining_sessions: 0,
        activated: false,
        machine_id: null,
      })
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('Error resetting device:', updateError);
      return NextResponse.json(
        { error: 'Failed to reset device' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      device: {
        id: updatedDevice.id,
        name: updatedDevice.name,
        machineId: updatedDevice.machine_id,
        remainingSessions: updatedDevice.remaining_sessions,
        activated: updatedDevice.activated,
        createdAt: updatedDevice.created_at,
        lastSeen: updatedDevice.last_seen,
      },
      message: 'Device reset successfully',
    });
  } catch (error) {
    console.error('Error resetting device:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
