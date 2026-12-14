import 'server-only';
import { App, cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const SERVICE_ACCOUNT_ENV = 'FIREBASE_SERVICE_ACCOUNT_KEY';

function getAdminApp(): App {
    const existing = getApps()[0];
    if (existing) {
        return existing;
    }

    const serviceAccount = process.env[SERVICE_ACCOUNT_ENV];
    if (!serviceAccount) {
        throw new Error(`Missing required environment variable: ${SERVICE_ACCOUNT_ENV}`);
    }

    return initializeApp({ credential: cert(JSON.parse(serviceAccount)) });
}

export const adminAuth = () => getAuth(getAdminApp());
export const adminDb = () => getFirestore(getAdminApp());
