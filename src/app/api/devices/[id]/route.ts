import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Disable caching for this route
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const { data: device, error } = await supabaseAdmin
      .from('devices')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !device) {
      return NextResponse.json(
        { error: 'Device not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      device: {
        id: device.id,
        name: device.name,
        machineId: device.machine_id,
        remainingSessions: device.remaining_sessions,
        activated: device.activated,
        createdAt: device.created_at,
        lastSeen: device.last_seen,
      },
    });
  } catch (error) {
    console.error('Error fetching device:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const { error } = await supabaseAdmin
      .from('devices')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting device:', error);
      return NextResponse.json(
        { error: 'Failed to delete device' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Device deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting device:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updateData: Record<string, unknown> = {};
    if (body.name !== undefined) updateData.name = body.name;
    if (body.remainingSessions !== undefined) updateData.remaining_sessions = body.remainingSessions;
    if (body.activated !== undefined) updateData.activated = body.activated;

    const { data: device, error } = await supabaseAdmin
      .from('devices')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating device:', error);
      return NextResponse.json(
        { error: 'Failed to update device' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      device: {
        id: device.id,
        name: device.name,
        machineId: device.machine_id,
        remainingSessions: device.remaining_sessions,
        activated: device.activated,
        createdAt: device.created_at,
        lastSeen: device.last_seen,
      },
    });
  } catch (error) {
    console.error('Error updating device:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
