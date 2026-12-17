import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { IUserDto } from '@/models/user';
import { SESSION_COOKIE_NAME } from '../auth/session';
import { USERS_COLLECTION } from '../collections';
import { getEntityById } from './entity-store';
import { getSessionUser } from './session';

export const getCurrentUser = cache(async () => {
    const sessionCookie = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
    return getSessionUser(sessionCookie);
});

export const getCurrentUserDto = cache(async (): Promise<IUserDto | null> => {
    const sessionUser = await getCurrentUser();
    if (!sessionUser) {
        return null;
    }

    try {
        return await getEntityById<IUserDto>(USERS_COLLECTION, sessionUser.uid);
    } catch {
        return null;
    }
});
