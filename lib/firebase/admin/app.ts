import 'server-only';
// MUDO: Upgrade firebase-admin back to 14+ once it loads on Vercel. 14 depends on jwks-rsa 4,
// which require()s the ESM-only jose 6 and crashes with ERR_REQUIRE_ESM. Pinned to ^13.10.0 until then.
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
