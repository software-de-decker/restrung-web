import { ISessionUser } from '@/models/session-user';

export const SESSION_COOKIE_NAME = 'rs-session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60;

interface IAccountLookupResponse {
    users?: Array<{ localId: string; email?: string; displayName?: string }>;
}

export async function lookupUser(idToken: string | undefined): Promise<ISessionUser | null> {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!idToken || !apiKey) {
        return null;
    }

    try {
        const response = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken }),
                cache: 'no-store',
            }
        );
        if (!response.ok) {
            return null;
        }

        const user = ((await response.json()) as IAccountLookupResponse).users?.[0];
        if (!user) {
            return null;
        }

        return { uid: user.localId, email: user.email ?? '', displayName: user.displayName ?? '' };
    } catch {
        return null;
    }
}

export async function verifyIdToken(idToken: string | undefined): Promise<boolean> {
    return (await lookupUser(idToken)) !== null;
}
