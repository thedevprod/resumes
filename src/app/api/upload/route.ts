import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const mimeType = file.type || 'image/jpeg';
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const key = `avatars/${session.user.id}-${Date.now()}.${ext}`;

    // 1. Check for Cloudflare R2 Bucket binding
    let bucket: any = null;
    try {
      const { getCloudflareContext } = require('@opennextjs/cloudflare');
      const cf = getCloudflareContext();
      bucket = cf?.env?.STORAGE_BUCKET;
    } catch {
      // Not OpenNext
    }
    if (!bucket) {
      bucket = (req as any).env?.STORAGE_BUCKET || (globalThis as any).__env?.STORAGE_BUCKET;
    }

    if (bucket) {
      await bucket.put(key, buffer, {
        httpMetadata: { contentType: mimeType },
      });
      // Store as base64 or public key
      const base64Data = `data:${mimeType};base64,${buffer.toString('base64')}`;
      return NextResponse.json({ url: base64Data, key });
    }

    // 2. Base64 fallback (works in any Edge / Serverless environment without filesystem)
    const base64Url = `data:${mimeType};base64,${buffer.toString('base64')}`;
    return NextResponse.json({ url: base64Url, key });
  } catch (err: any) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: err.message || 'Upload failed' }, { status: 500 });
  }
}
