import 'server-only';
import {
    DocumentReference as AdminDocumentReference,
    Timestamp as AdminTimestamp,
} from 'firebase-admin/firestore';
import { doc, DocumentReference, Timestamp } from 'firebase/firestore';
import { db } from '../config';
import { adminDb } from './app';

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return (
        value !== null &&
        typeof value === 'object' &&
        Object.getPrototypeOf(value) === Object.prototype
    );
}

function mapValue(value: unknown, map: (value: unknown) => unknown): unknown {
    if (Array.isArray(value)) {
        return value.map(map);
    }
    if (isPlainObject(value)) {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, map(item)]));
    }
    return value;
}

// Admin SDK values -> client SDK values, so DTO types stay on 'firebase/firestore'.
export function toClientData(value: unknown): unknown {
    if (value instanceof AdminTimestamp) {
        return new Timestamp(value.seconds, value.nanoseconds);
    }
    if (value instanceof AdminDocumentReference) {
        return doc(db, value.path);
    }
    return mapValue(value, toClientData);
}

// Client SDK values -> admin SDK values, for writes through the admin SDK.
export function toAdminData(value: unknown): unknown {
    if (value instanceof Timestamp) {
        return new AdminTimestamp(value.seconds, value.nanoseconds);
    }
    if (value instanceof DocumentReference) {
        return adminDb().doc(value.path);
    }
    return mapValue(value, toAdminData);
}
