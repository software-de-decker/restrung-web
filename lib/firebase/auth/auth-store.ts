import { auth } from '../config';
import { signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';

export async function login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
}

export async function logOut() {
    return signOut(auth);
}

export async function resetPassword(email: string) {
    return sendPasswordResetEmail(auth, email);
}
