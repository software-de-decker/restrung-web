export const SESSION_COOKIE_NAME = 'rs-session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60;

export async function verifyIdToken(idToken: string | undefined): Promise<boolean> {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!idToken || !apiKey) {
        return false;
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
        return response.ok;
    } catch {
        return false;
    }
}
