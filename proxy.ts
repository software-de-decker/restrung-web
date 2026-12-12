import { NextRequest } from 'next/server';
import { authGuard } from '@/middleware/auth-guard';

export function proxy(request: NextRequest) {
    return authGuard(request);
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
    ],
};
