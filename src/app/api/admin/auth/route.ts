import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';

const COOKIE_NAME = 'tlr_admin_session';

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'tlr-demo-signing-secret-change-in-prod';
}

function getDemoPasscode(): string {
  return process.env.ADMIN_DEMO_PASSCODE || 'ListeningRoom2026!';
}

function signToken(payload: string): string {
  const sig = createHmac('sha256', getSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = createHmac('sha256', getSecret()).update(payload).digest('hex');
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const authenticated = verifyToken(token);
  return NextResponse.json({ authenticated });
}

export async function POST(req: NextRequest) {
  try {
    const { passcode } = await req.json();
    if (typeof passcode !== 'string' || passcode !== getDemoPasscode()) {
      return NextResponse.json({ error: 'Invalid passcode.' }, { status: 401 });
    }

    const token = signToken(`admin:${Date.now()}`);
    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 4,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
