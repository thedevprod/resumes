import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

function validateImageMagicBytes(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;

  // JPEG: FF D8 FF
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (isJpeg) return true;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  if (isPng) return true;

  // WebP: 'RIFF' .... 'WEBP'
  const isWebp =
    buffer.subarray(0, 4).toString('latin1') === 'RIFF' &&
    buffer.subarray(8, 12).toString('latin1') === 'WEBP';
  if (isWebp) return true;

  return false;
}

export async function POST(req: NextRequest) {
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Guests cannot upload assets
  if (session.user.isGuest || session.user.id === 'guest') {
    return NextResponse.json(
      { error: 'Guests cannot upload custom photos. Please sign in.' },
      { status: 403 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File too large. Maximum allowed size is ${MAX_FILE_SIZE / (1024 * 1024)}MB.` },
        { status: 413 }
      );
    }

    const mimeType = (file.type || '').toLowerCase();
    const rawExt = (file.name.split('.').pop() || '').toLowerCase();

    if (!ALLOWED_MIME_TYPES.has(mimeType) || !ALLOWED_EXTENSIONS.has(rawExt)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, and WebP images are permitted.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Deep validation of file header magic bytes
    if (!validateImageMagicBytes(buffer)) {
      return NextResponse.json(
        { error: 'Uploaded file content does not match a valid image signature.' },
        { status: 400 }
      );
    }

    const safeExt = rawExt === 'jpeg' ? 'jpg' : rawExt;
    const key = `avatars/${session.user.id}-${Date.now()}.${safeExt}`;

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
