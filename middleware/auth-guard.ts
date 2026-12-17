import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/firebase/auth/session';

const LOGIN_PATH = '/login';

export function authGuard(request: NextRequest): NextResponse {
    const { pathname } = request.nextUrl;
    const hasSessionCookie = request.cookies.has(SESSION_COOKIE_NAME);
    const isLoginRoute = pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`);

    if (!hasSessionCookie && !isLoginRoute) {
        return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
    }

    return NextResponse.next();
}
