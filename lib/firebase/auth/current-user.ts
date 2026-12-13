import { cache } from 'react';
import { cookies } from 'next/headers';
import { IUserDto } from '@/models/user';
import { USERS_COLLECTION } from '../collections';
import { getEntityById } from '../firestore/entity-store';
import { lookupUser, SESSION_COOKIE_NAME } from './session';

export const getCurrentUser = cache(async () => {
    const idToken = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
    return lookupUser(idToken);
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
