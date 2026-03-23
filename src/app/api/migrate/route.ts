import { NextResponse } from 'next/server';
import { getAdminDb } from '@/lib/firebaseAdmin';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST() {
  try {
    const firebaseDb = getAdminDb();
    
    const devicesSnapshot = await firebaseDb.collection('devices').get();
    const migratedDevices: string[] = [];
    const skippedDevices: string[] = [];
    
    for (const doc of devicesSnapshot.docs) {
      const data = doc.data();
      
      const { data: existing } = await supabaseAdmin
        .from('devices')
        .select('id')
        .eq('machine_id', data.machineId)
        .single();
      
      if (existing) {
        skippedDevices.push(doc.id);
        continue;
      }
      
      const { error } = await supabaseAdmin
        .from('devices')
        .insert({
          name: data.name || `Device-${doc.id.substring(0, 8)}`,
          machine_id: data.machineId || null,
          remaining_sessions: data.remainingSessions || 0,
          activated: data.activated || false,
          created_at: data.createdAt || Date.now(),
          last_seen: data.lastSeen || null,
        });
      
      if (!error) {
        migratedDevices.push(doc.id);
      }
    }
    
    const sessionsSnapshot = await firebaseDb.collection('sessions').get();
    const migratedSessions: string[] = [];
    const skippedSessions: string[] = [];
    
    for (const doc of sessionsSnapshot.docs) {
      const data = doc.data();
      
      const { data: existing } = await supabaseAdmin
        .from('sessions')
        .select('id')
        .eq('id', doc.id)
        .single();
      
      if (existing) {
        skippedSessions.push(doc.id);
        continue;
      }
      
      let createdAtMs = Date.now();
      if (data.createdAt) {
        if (typeof data.createdAt === 'object' && data.createdAt._seconds) {
          createdAtMs = data.createdAt._seconds * 1000;
        } else if (typeof data.createdAt === 'number') {
          createdAtMs = data.createdAt;
        }
      }
      
      const { error } = await supabaseAdmin
        .from('sessions')
        .insert({
          id: doc.id,
          created_at: createdAtMs,
          files: data.files || [],
        });
      
      if (!error) {
        migratedSessions.push(doc.id);
      }
    }
    
    let settingsMigrated = false;
    try {
      const settingsDoc = await firebaseDb.collection('settings').doc('security').get();
      if (settingsDoc.exists) {
        const data = settingsDoc.data();
        await supabaseAdmin
          .from('settings')
          .upsert({
            id: 'security',
            otp: data?.otp || null,
            generated_at: data?.generatedAt || null,
            remaining_sessions: data?.remainingSessions || 0,
            updated_at: Date.now(),
          });
        settingsMigrated = true;
      }
    } catch (e) {
      console.log('No settings to migrate');
    }
    
    return NextResponse.json({
      success: true,
      devices: {
        migrated: migratedDevices.length,
        skipped: skippedDevices.length,
        ids: migratedDevices,
      },
      sessions: {
        migrated: migratedSessions.length,
        skipped: skippedSessions.length,
        ids: migratedSessions,
      },
      settingsMigrated,
    });
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json(
      { error: 'Migration failed', details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const firebaseDb = getAdminDb();
    
    const devicesSnapshot = await firebaseDb.collection('devices').get();
    const devices = devicesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    
    const sessionsSnapshot = await firebaseDb.collection('sessions').get();
    const sessions = sessionsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    
    return NextResponse.json({
      success: true,
      firebase: {
        devicesCount: devices.length,
        sessionsCount: sessions.length,
        devices,
        sessions,
      },
    });
  } catch (error) {
    console.error('Error fetching Firebase data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Firebase data', details: String(error) },
      { status: 500 }
    );
  }
}
