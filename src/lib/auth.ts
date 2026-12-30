import { createHash, createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const ADMIN_COOKIE = 'admin_session';
export const ADMIN_SESSION_SECONDS = 60 * 60 * 24;

function safeEqual(a: string, b: string): boolean {
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

// Signed with the admin password, so changing it logs out every session.
function sign(expires: string, password: string): string {
  return createHmac('sha256', password).update(`admin-session:${expires}`).digest('hex');
}

export function isCorrectPassword(input: unknown): boolean {
  const password = process.env.ADMIN_PASSWORD;
  return Boolean(password) && typeof input === 'string' && safeEqual(input, password!);
}

export function createAdminToken(): string {
  const expires = String(Date.now() + ADMIN_SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, process.env.ADMIN_PASSWORD!)}`;
}

export function isAdmin(): boolean {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  const password = process.env.ADMIN_PASSWORD;
  if (!token || !password) return false;

  const [expires, signature] = token.split('.');
  if (!expires || !signature || !safeEqual(signature, sign(expires, password))) return false;
  return Number(expires) > Date.now();
}

/** Returns a 401 response when the caller is not a logged-in admin, otherwise null. */
export function requireAdmin(): NextResponse | null {
  return isAdmin() ? null : NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
