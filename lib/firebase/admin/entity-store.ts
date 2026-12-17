import 'server-only';
import { DocumentData, UpdateData } from 'firebase-admin/firestore';
import { Entity } from '@/models/state-entity';
import { adminDb } from './app';
import { toAdminData, toClientData } from './converters';

export async function getEntityById<T extends Entity>(path: string, id: string): Promise<T | null> {
    const snap = await adminDb().collection(path).doc(id).get();
    return snap.exists ? (toClientData({ ...snap.data(), reference: snap.ref }) as T) : null;
}

export async function updateEntityById<T extends Entity>(
    path: string,
    id: string,
    data: Partial<Omit<T, 'reference'>>
): Promise<void> {
    await adminDb()
        .collection(path)
        .doc(id)
        .update(toAdminData(data) as UpdateData<DocumentData>);
}
