import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { deleteFile } from '@/lib/r2';

const CRON_SECRET = process.env.CRON_SECRET || 'banga-janitor-secret-2024';
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const cutoffTime = Date.now() - SESSION_MAX_AGE_MS;

    const { data: oldSessions, error: fetchError } = await supabaseAdmin
      .from('sessions')
      .select('id, files')
      .lt('created_at', cutoffTime);

    if (fetchError) {
      console.error('Error fetching old sessions:', fetchError);
      return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
    }

    if (!oldSessions || oldSessions.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No old sessions to clean up',
        deleted: 0,
      });
    }

    let filesDeleted = 0;
    for (const session of oldSessions) {
      const files = session.files as { key: string }[] || [];
      for (const file of files) {
        if (file.key) {
          try {
            await deleteFile(file.key);
            filesDeleted++;
          } catch (e) {
            console.error(`Failed to delete file ${file.key}:`, e);
          }
        }
      }
    }

    const sessionIds = oldSessions.map(s => s.id);
    const { error: deleteError } = await supabaseAdmin
      .from('sessions')
      .delete()
      .in('id', sessionIds);

    if (deleteError) {
      console.error('Error deleting sessions:', deleteError);
      return NextResponse.json({ error: 'Failed to delete sessions' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Cleaned up ${oldSessions.length} sessions older than 7 days`,
      deleted: oldSessions.length,
      filesDeleted,
    });
  } catch (error) {
    console.error('Janitor error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
