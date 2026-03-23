import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getSignedObjectUrl } from '@/lib/r2';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;

    const { data: session, error } = await supabaseAdmin
      .from('sessions')
      .select('*')
      .eq('id', sessionId)
      .single();

    if (error || !session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      );
    }

    const files = session.files as { key: string; label: string; type: string }[] || [];

    const signedFiles = await Promise.all(
      files.map(async (file) => ({
        label: file.label,
        type: file.type,
        url: await getSignedObjectUrl(file.key),
      }))
    );

    return NextResponse.json({
      ok: true,
      success: true,
      session: {
        sessionId: session.id,
        createdAt: session.created_at,
        photos: signedFiles.filter((f) => f.type === 'photo'),
        zipUrl: signedFiles.find((f) => f.type === 'zip')?.url ?? null,
      },
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
