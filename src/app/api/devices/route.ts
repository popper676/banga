import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// Disable caching for this route
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const { data: devices, error } = await supabaseAdmin
      .from('devices')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching devices:', error);
      return NextResponse.json(
        { error: 'Failed to fetch devices' },
        { status: 500 }
      );
    }

    const formattedDevices = devices.map((device) => ({
      id: device.id,
      name: device.name,
      machineId: device.machine_id,
      remainingSessions: device.remaining_sessions,
      activated: device.activated,
      createdAt: device.created_at,
      lastSeen: device.last_seen,
    }));

const response = NextResponse.json({
      ok: true,
      devices: formattedDevices,
    });
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    return response;
  } catch (error) {
    console.error('Error fetching devices:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
