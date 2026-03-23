import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { uploadFile } from '@/lib/r2';
import { randomUUID } from 'crypto';
import { checkKillswitch, killswitchResponse } from '@/lib/killswitch';

export async function POST(request: Request) {
  // Killswitch check
  if (checkKillswitch()) {
    return killswitchResponse();
  }

  try {
    const formData = await request.formData();

    // Accept files from multiple possible field names:
    // - 'files' (array from web/generic clients)
    // - 'photo_original' and 'photo_ai' (from C# desktop app)
    let files: File[] = [];

    // Check for 'files' field (array)
    const filesFromArray = formData.getAll('files') as File[];
    if (filesFromArray && filesFromArray.length > 0) {
      files = filesFromArray;
    } else {
      // Check for individual photo fields from C# app
      const photoOriginal = formData.get('photo_original') as File | null;
      const photoAi = formData.get('photo_ai') as File | null;

      if (photoOriginal) files.push(photoOriginal);
      if (photoAi) files.push(photoAi);
    }

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      );
    }

    const sessionId = randomUUID().substring(0, 8).toUpperCase();
    const uploadedFiles: { key: string; label: string; type: string }[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const buffer = Buffer.from(await file.arrayBuffer());
      const key = `sessions/${sessionId}/${i + 1}.jpg`;
      await uploadFile(key, buffer, file.type || 'image/jpeg');
      uploadedFiles.push({
        key,
        label: `Photo ${i + 1}`,
        type: 'photo',
      });
    }

    const { error } = await supabaseAdmin
      .from('sessions')
      .insert({
        id: sessionId,
        created_at: Date.now(),
        files: uploadedFiles,
      });

    if (error) {
      console.error('Error saving session:', error);
      return NextResponse.json(
        { error: 'Failed to save session' },
        { status: 500 }
      );
    }

    // Generate the download link for this session
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://72.62.246.151';
    const downloadLink = `${baseUrl}/view/${sessionId}`;

    return NextResponse.json({
      ok: true,
      success: true,
      sessionId,
      link: downloadLink,
      fileCount: uploadedFiles.length,
    });
  } catch (error) {
    console.error('Error creating session:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
