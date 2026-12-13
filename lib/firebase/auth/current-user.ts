import { cache } from 'react';
import { cookies } from 'next/headers';
import { lookupUser, SESSION_COOKIE_NAME } from './session';

export const getCurrentUser = cache(async () => {
    const idToken = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
    return lookupUser(idToken);
});
