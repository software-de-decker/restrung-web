import { Entity } from '@/models/state-entity';
import { collection, doc, DocumentReference, getDoc, getDocs } from 'firebase/firestore';
import { db } from '../config';

export const USERS_COLLECTION = 'users';

export async function getEntityByReference<T extends Entity>(
    docRef: DocumentReference
): Promise<T | null> {
    const snap = await getDoc(docRef);
    return snap.exists() ? ({ ...snap.data(), reference: snap.ref } as T) : null;
}

export async function getEntityById<T extends Entity>(path: string, id: string): Promise<T | null> {
    return getEntityByReference<T>(doc(db, path, id));
}

export async function getEntityList<T extends Entity>(path: string): Promise<Array<T>> {
    const snap = await getDocs(collection(db, path));
    return snap.docs.map((doc) => ({ ...doc.data(), reference: doc.ref }) as T);
}
