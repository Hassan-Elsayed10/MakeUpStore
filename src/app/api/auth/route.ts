import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, ADMIN_SESSION_SECONDS, createAdminToken, isCorrectPassword } from '@/lib/auth';

export async function POST(request: NextRequest) {
  if (!process.env.ADMIN_PASSWORD) {
    console.error('[POST /api/auth] ADMIN_PASSWORD is not set');
    return NextResponse.json({ error: 'Admin login is not configured' }, { status: 500 });
  }

  try {
    const body = await request.json();
    const { password } = body;

    if (!isCorrectPassword(password)) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE, createAdminToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: ADMIN_SESSION_SECONDS,
      path: '/',
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
  return NextResponse.json({ success: true });
}
