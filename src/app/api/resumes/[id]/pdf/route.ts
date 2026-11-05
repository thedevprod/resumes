import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';

const INTERNAL_SECRET = process.env.INTERNAL_SECRET || 'dev-secret-cf-render-token-98765';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await getRequestSession(req);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Enforce: Guests cannot download/export PDF
  if (session.user.isGuest || session.user.id === 'guest' || id === 'guest') {
    return NextResponse.json(
      {
        error: 'Guests cannot export PDF. Please sign in with Google to download your high-resolution resume.',
        isGuest: true,
      },
      { status: 403 }
    );
  }

  const db = getDb();
  // Ensure user owns this resume
  const existing = await db
    .select()
    .from(resumes)
    .where(and(eq(resumes.id, id), eq(resumes.userId, session.user.id)));

  if (existing.length === 0) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
  }

  const resume = existing[0];
  const host = req.headers.get('host') || 'localhost:3000';
  const protocol = req.headers.get('x-forwarded-proto') || 'http';
  const renderUrl = `${protocol}://${host}/render/${id}?token=${INTERNAL_SECRET}`;

  // Check if Cloudflare Browser Rendering binding is available
  let browserBinding: any = null;
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    browserBinding = cf?.env?.MY_BROWSER || cf?.env?.BROWSER;
  } catch {
    // Not OpenNext
  }
  if (!browserBinding) {
    const cfEnv = (req as any).env || (globalThis as any).__env;
    browserBinding = cfEnv?.MY_BROWSER || cfEnv?.BROWSER;
  }

  if (browserBinding) {
    try {
      const puppeteer = await import('@cloudflare/puppeteer');
      const browser = await puppeteer.launch(browserBinding);
      const page = await browser.newPage();

      // Set viewport: 1240 x 1754 (A4 ratio at 150 DPI)
      await page.setViewport({ width: 1240, height: 1754 });

      // Wait condition: networkidle0 to ensure Arabic web fonts and styles fully hydrate
      await page.goto(renderUrl, { waitUntil: 'networkidle0', timeout: 30000 });

      // Generate PDF with options: { format: 'A4', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } }
      const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: { top: '0', bottom: '0', left: '0', right: '0' },
      });

      await browser.close();

      const safeTitle = encodeURIComponent(resume.title.replace(/[/\\?%*:|"<>]/g, '-'));
      return new NextResponse(new Uint8Array(pdf), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${safeTitle}.pdf"`,
          'Cache-Control': 'no-store',
        },
      });
    } catch (err: any) {
      console.error('Cloudflare Browser Rendering Puppeteer error:', err);
      // Fallback instruction
      return NextResponse.json(
        {
          error: 'Cloudflare Browser Rendering encountered an issue',
          fallbackUrl: `/render/${id}?token=${INTERNAL_SECRET}&action=print`,
        },
        { status: 502 }
      );
    }
  }

  // When running locally or without Cloudflare Browser Rendering paid add-on,
  // return redirect instruction or renderUrl for client-side print
  return NextResponse.json({
    status: 'client_fallback',
    message: 'Cloudflare Browser Rendering binding MY_BROWSER is available when deployed to Cloudflare with Browser Rendering enabled.',
    renderUrl: `/render/${id}?token=${INTERNAL_SECRET}&action=print`,
  });
}
