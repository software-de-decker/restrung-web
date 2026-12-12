import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifyIdToken } from '@/lib/firebase/auth/session';

const LOGIN_PATH = '/login';

export async function authGuard(request: NextRequest): Promise<NextResponse> {
    const { pathname } = request.nextUrl;
    const isAuthenticated = await verifyIdToken(request.cookies.get(SESSION_COOKIE_NAME)?.value);
    const isLoginRoute = pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`);

    if (!isAuthenticated && !isLoginRoute) {
        return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
    }

    if (isAuthenticated && isLoginRoute) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}
