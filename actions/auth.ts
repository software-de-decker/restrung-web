'use server';

import { FirebaseError } from 'firebase/app';
import { login, logOut, resetPassword } from '@/lib/firebase/auth/auth-store';
import { convertToLoginForm, ILoginFormState, IResetPasswordState } from '@/models/forms';
import { isValidEmail } from '@/utils/validation/email';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS } from '@/lib/firebase/auth/session';
import { getEntityById } from '@/lib/firebase/admin/entity-store';
import { createSessionCookie } from '@/lib/firebase/admin/session';
import { USERS_COLLECTION } from '@/lib/firebase/collections';
import { IUserDto } from '@/models/user';

export async function loginFormAction(
    _prevState: ILoginFormState,
    loginFormData: FormData
): Promise<ILoginFormState> {
    const { email, password } = convertToLoginForm(loginFormData);

    if (!email || !password) {
        return { error: 'E-mail and password are required.' };
    }

    if (!isValidEmail(email)) {
        return { error: 'Enter a valid e-mail address.' };
    }

    try {
        const credential = await login(email.trim(), password);
        const idToken = await credential.user.getIdToken();
        // The server-side client SDK is shared, so never keep it signed in.
        await logOut();

        const user = await getEntityById<IUserDto>(USERS_COLLECTION, credential.user.uid);
        if (!user) {
            return { error: 'No user profile found for this account.' };
        }

        const sessionCookie = await createSessionCookie(idToken);
        (await cookies()).set(SESSION_COOKIE_NAME, sessionCookie, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: SESSION_MAX_AGE_SECONDS,
        });
    } catch (err) {
        const code = err instanceof FirebaseError ? err.code : '';
        const error =
            code === 'auth/invalid-credential' || code === 'auth/invalid-email'
                ? 'E-mail or password is incorrect.'
                : code === 'auth/too-many-requests'
                  ? 'Too many attempts. Try again later.'
                  : 'Login failed. Please try again.';
        return { error };
    }

    redirect('/');
}

export async function requestPasswordReset(email: string): Promise<IResetPasswordState> {
    if (!isValidEmail(email)) {
        return { success: false, message: 'Enter a valid e-mail address.' };
    }

    try {
        await resetPassword(email.trim());
        return {
            success: true,
            message: `A reset link has been sent to ${email}`,
        };
    } catch (err) {
        const code = err instanceof FirebaseError ? err.code : '';
        const message =
            code === 'auth/invalid-email'
                ? 'Enter a valid e-mail address.'
                : code === 'auth/too-many-requests'
                  ? 'Too many attempts. Try again later.'
                  : 'Could not send the reset link. Please try again.';
        return { success: false, message };
    }
}

export async function logoutAction() {
    (await cookies()).delete(SESSION_COOKIE_NAME);
    redirect('/login');
}
