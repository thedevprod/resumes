import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { resumeDownloads, resumes } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';

function getInternalSecret(req?: NextRequest): string {
  let secret = process.env.INTERNAL_SECRET;
  try {
    const { getCloudflareContext } = require('@opennextjs/cloudflare');
    const cf = getCloudflareContext();
    if (cf?.env?.INTERNAL_SECRET) secret = cf.env.INTERNAL_SECRET;
  } catch {}
  if (!secret && req) {
    const cfEnv = (req as any).env || (globalThis as any).__env;
    if (cfEnv?.INTERNAL_SECRET) secret = cfEnv.INTERNAL_SECRET;
  }
  return secret || 'dev-secret-cf-render-token-98765';
}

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

  await db.insert(resumeDownloads).values({
    id: crypto.randomUUID(),
    userId: session.user.id,
    resumeId: id,
    downloadedAt: new Date(),
  });

  const resume = existing[0];
  const internalSecret = getInternalSecret(req);

  // SSRF prevention: strictly validate internal rendering host
  const rawHost = req.headers.get('host') || 'cvlyom.online';
  const allowedHosts = [
    'cvlyom.online',
    'multilingual-resume-builder.thedevmoses.workers.dev',
    'localhost:3000',
    '127.0.0.1:3000',
  ];
  const safeHost = allowedHosts.includes(rawHost.toLowerCase()) ? rawHost : 'cvlyom.online';
  const protocol = safeHost.includes('localhost') || safeHost.includes('127.0.0.1') ? 'http' : 'https';
  const renderUrl = `${protocol}://${safeHost}/render/${id}?token=${internalSecret}`;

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

      let customization: any = {};
      try {
        customization = JSON.parse(resume.customizationJson || '{}');
      } catch {}

      const isLetter = customization?.style?.paperFormat === 'letter';
      const customMargin = customization?.style?.customMarginMm;
      const pageMarginSetting = customization?.style?.pageMargin;

      const marginMm =
        customMargin !== undefined && customMargin !== null
          ? customMargin
          : pageMarginSetting === 'compact'
          ? 10
          : pageMarginSetting === 'spacious'
          ? 18
          : 14;

      const marginSideMm =
        customMargin !== undefined && customMargin !== null
          ? customMargin
          : pageMarginSetting === 'compact'
          ? 10
          : pageMarginSetting === 'spacious'
          ? 16
          : 12;

      // Generate PDF with explicit page margins matching @page CSS
      const pdf = await page.pdf({
        format: isLetter ? 'Letter' : 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        margin: {
          top: `${marginMm}mm`,
          bottom: `${marginMm}mm`,
          left: `${marginSideMm}mm`,
          right: `${marginSideMm}mm`,
        },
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
      // Fallback instruction (Never leak INTERNAL_SECRET to client)
      return NextResponse.json(
        {
          error: 'PDF rendering encountered a temporary issue',
          fallbackUrl: `/render/${id}?action=print`,
        },
        { status: 502 }
      );
    }
  }

  // Fallback to high-resolution vector print render (Never leak INTERNAL_SECRET to client)
  return NextResponse.json({
    status: 'client_fallback',
    message: 'Rendering PDF via High-Resolution Vector Export.',
    renderUrl: `/render/${id}?action=print`,
  });
}
