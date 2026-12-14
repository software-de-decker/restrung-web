import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/firebase/auth/session';
import { getSessionUser } from '@/lib/firebase/admin/session';

const LOGIN_PATH = '/login';

export async function authGuard(request: NextRequest): Promise<NextResponse> {
    const { pathname } = request.nextUrl;
    const isAuthenticated =
        (await getSessionUser(request.cookies.get(SESSION_COOKIE_NAME)?.value)) !== null;
    const isLoginRoute = pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`);

    if (!isAuthenticated && !isLoginRoute) {
        return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
    }

    if (isAuthenticated && isLoginRoute) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}
