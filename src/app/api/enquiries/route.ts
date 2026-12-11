import { NextRequest, NextResponse } from 'next/server';

const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 8;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'local';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 },
      );
    }

    const body = await req.json();
    const { name, email, phone, category, preferredMethod, message, consent, website } = body ?? {};

    // Honeypot check
    if (website) {
      return NextResponse.json({ ok: true, referenceId: 'ENQ-IGNORED' }, { status: 200 });
    }

    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json({ error: 'Please provide a valid name.' }, { status: 400 });
    }
    if (
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      email.length > 160
    ) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 1500) {
      return NextResponse.json(
        { error: 'Please provide a brief enquiry message (10–1500 characters).' },
        { status: 400 },
      );
    }
    if (consent !== true) {
      return NextResponse.json(
        { error: 'Privacy consent confirmation is required.' },
        { status: 400 },
      );
    }

    const referenceId = `TLR-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        mode: 'demo-validated',
        received: {
          name: name.trim(),
          category: typeof category === 'string' ? category : 'General Question',
          preferredMethod: typeof preferredMethod === 'string' ? preferredMethod : 'Email',
          hasPhone: Boolean(typeof phone === 'string' && phone.trim()),
        },
        note: 'Enquiry validated by server endpoint. Connect an email/CRM provider (e.g. Resend) in production to deliver notifications.',
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
