import { Entity } from '@/models/state-entity';
import {
    collection,
    doc,
    DocumentData,
    DocumentReference,
    getDoc,
    getDocs,
    updateDoc,
    UpdateData,
} from 'firebase/firestore';
import { db } from '../config';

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

export async function updateEntityById<T extends Entity>(
    path: string,
    id: string,
    data: Partial<Omit<T, 'reference'>>
): Promise<void> {
    await updateDoc(doc(db, path, id), data as UpdateData<DocumentData>);
}
