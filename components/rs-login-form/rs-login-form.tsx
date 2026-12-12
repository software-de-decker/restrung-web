'use client';

import RsInput from '@/components/rs-input/rs-input';
import { IResetPasswordState } from '@/models/forms';
import { initialLoginFormState } from '@/utils/constants/forms';
import { loginFormAction, requestPasswordReset } from '@/actions/auth';
import { useActionState, useState } from 'react';
import RsButton from '@/components/rs-button/rs-button';
import { isValidEmail } from '@/utils/validation/email';
import './rs-login-form.scss';

export default function RsLoginForm() {
    const [formState, formAction, isLoggingIn] = useActionState(
        loginFormAction,
        initialLoginFormState
    );
    const [resetState, setResetState] = useState<IResetPasswordState | null>(null);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailHasError, setEmailHasError] = useState<boolean>(false);
    const [isSendingReset, setIsSendingReset] = useState(false);

    const isEmailValid = isValidEmail(email);
    const canLogIn = isEmailValid && password.length > 0 && !isLoggingIn;

    const handleForgotPassword = async () => {
        setIsSendingReset(true);
        setResetState(null);
        setResetState(await requestPasswordReset(email));
        setIsSendingReset(false);
    };

    const handleEmailOnChange = (value: string) => {
        setEmail(value);

        if (!isValidEmail(value)) setEmailHasError(true);
        else setEmailHasError(false);
    };

    return (
        <div className="form-container">
            <div className="form-header">
                <h3 className="form-title">Welcome back</h3>
                <span className="form-subtitle">
                    Sign in to see your rackets, string jobs and stock.
                </span>
            </div>
            <form className="login-form" action={formAction}>
                <RsInput
                    inputName="email"
                    inputType="email"
                    labelText="E-mail"
                    placeholder="name@example.com"
                    required
                    value={email}
                    hasError={(!isEmailValid && emailHasError) || !!formState.error}
                    errorMessage={
                        !isEmailValid ? 'Enter a valid email, like name@example.com.' : ''
                    }
                    onValueChange={handleEmailOnChange}
                />
                <RsInput
                    inputName="password"
                    inputType="password"
                    labelText="Password"
                    required
                    value={password}
                    hasError={!!formState.error}
                    onValueChange={setPassword}
                />
                <RsButton variant="primary" text="log in" type="submit" disabled={!canLogIn} />
                <RsButton
                    variant="secondary"
                    outlined={true}
                    text="Forgot password?"
                    disabled={!isEmailValid || isSendingReset}
                    onClick={handleForgotPassword}
                />
                {resetState && (
                    <p
                        className={`form-message ${resetState.success ? '' : 'form-message-error'}`}
                        role="status"
                    >
                        {resetState.message}
                    </p>
                )}
                {formState.error && (
                    <p className="form-message-error" role="status">
                        {formState.error}
                    </p>
                )}
            </form>
        </div>
    );
}
