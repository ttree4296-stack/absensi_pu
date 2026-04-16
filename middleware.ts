import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  // Cek apakah user sudah login
  const { data: { session } } = await supabase.auth.getSession();

  // Jika mencoba akses folder /app tapi belum login, lempar ke /login
  if (!session && req.nextUrl.pathname.startsWith('/app')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Jika sudah login, cek role (opsional: bisa dikembangkan untuk proteksi antar folder role)
  return res;
}

export const config = {
  matcher: ['/app/:path*'], // Proteksi semua yang ada di dalam folder /app
};
