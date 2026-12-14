import 'server-only';
import { ISessionUser } from '@/models/session-user';
import { SESSION_MAX_AGE_SECONDS } from '../auth/session';
import { adminAuth } from './app';

export async function createSessionCookie(idToken: string): Promise<string> {
    return adminAuth().createSessionCookie(idToken, {
        expiresIn: SESSION_MAX_AGE_SECONDS * 1000,
    });
}

export async function getSessionUser(
    sessionCookie: string | undefined
): Promise<ISessionUser | null> {
    if (!sessionCookie) {
        return null;
    }

    try {
        const decoded = await adminAuth().verifySessionCookie(sessionCookie);
        return { uid: decoded.uid, email: decoded.email ?? '', displayName: decoded.name ?? '' };
    } catch {
        return null;
    }
}
