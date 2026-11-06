import { NextResponse } from 'next/server';

export async function POST() {
  const host = 'cvlyom.online';
  const key = 'c0f99ab71e4e488da1b9885bf6866b57';
  const keyLocation = `https://${host}/${key}.txt`;
  const urlList = [
    `https://${host}`,
    `https://${host}/privacy`,
    `https://${host}/terms`,
    `https://${host}/refund`,
    `https://${host}/cookies`,
  ];

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key,
        keyLocation,
        urlList,
      }),
    });

    return NextResponse.json({
      success: res.ok,
      status: res.status,
      submittedUrls: urlList,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}

