import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import path from 'path';
import fs from 'fs';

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
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const key = `avatars/${session.user.id}-${Date.now()}.${ext}`;

    // 1. Check for Cloudflare R2 Bucket binding in edge runtime
    const cfEnv = (req as any).env || (globalThis as any).__env;
    if (cfEnv?.STORAGE_BUCKET) {
      await cfEnv.STORAGE_BUCKET.put(key, buffer, {
        httpMetadata: { contentType: file.type || 'image/jpeg' },
      });
      // Return public R2 CDN url or asset route
      const r2Url = `/api/assets/${key}`;
      return NextResponse.json({ url: r2Url, key });
    }

    // 2. Local development fallback: store in public/uploads or encode as base64 data URL
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const filename = `${session.user.id}-${Date.now()}.${ext}`;
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    const localUrl = `/uploads/${filename}`;
    return NextResponse.json({ url: localUrl, key: filename });
  } catch (err: any) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: err.message || 'Upload failed' }, { status: 500 });
  }
}

