'use server';

import { refresh } from 'next/cache';
import { getCurrentUser } from '@/lib/firebase/auth/current-user';
import { USERS_COLLECTION } from '@/lib/firebase/collections';
import { updateEntityById } from '@/lib/firebase/firestore/entity-store';
import { IUserDto, UnitOfMeasurement } from '@/models/user';

export async function updateUnitOfMeasurement(unit: UnitOfMeasurement): Promise<void> {
    if (!Object.values(UnitOfMeasurement).includes(unit)) {
        return;
    }

    const sessionUser = await getCurrentUser();
    if (!sessionUser) {
        return;
    }

    await updateEntityById<IUserDto>(USERS_COLLECTION, sessionUser.uid, {
        unitOfMeasurement: unit,
    });
    refresh();
}
