'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons';
import './rs-input.scss';

interface RsInputProps<TForm> {
    inputName: Extract<keyof TForm, string>;
    inputType: 'text' | 'email' | 'password';
    labelText: string;
    placeholder?: string;
    required?: boolean;
    value?: string;
    hasError?: boolean;
    errorMessage?: string;
    onValueChange?: (value: string) => void;
    onBlur?: () => void;
}

export default function RsInput<TForm>({
    inputName,
    inputType,
    labelText,
    placeholder,
    required = false,
    value,
    hasError = false,
    errorMessage = '',
    onValueChange,
    onBlur,
}: RsInputProps<TForm>) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isTouched, setIsTouched] = useState(false);
    const showError = isTouched && hasError;
    const errorId = `${inputName}-error`;
    const isPassword = inputType === 'password';
    const resolvedType = isPassword && isPasswordVisible ? 'text' : inputType;

    return (
        <div className="input-container">
            <label className="input-label" htmlFor={inputName}>
                {labelText}
            </label>
            <div className="input-wrapper">
                <input
                    className={`input-field ${isPassword ? 'input-field--with-toggle' : ''} ${hasError ? 'input-field-error' : ''}`}
                    id={inputName}
                    name={inputName}
                    type={resolvedType}
                    placeholder={placeholder}
                    required={required}
                    value={value}
                    onChange={onValueChange && ((event) => onValueChange(event.target.value))}
                    onBlur={() => {
                        setIsTouched(true);
                        onBlur?.();
                    }}
                    aria-invalid={showError}
                    aria-describedby={showError ? errorId : undefined}
                    suppressHydrationWarning
                />
                {isPassword && (
                    <button
                        className="input-toggle"
                        type="button"
                        aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                        aria-controls={inputName}
                        aria-pressed={isPasswordVisible}
                        onClick={() => setIsPasswordVisible((visible) => !visible)}
                    >
                        <FontAwesomeIcon icon={isPasswordVisible ? faEyeSlash : faEye} />
                    </button>
                )}
            </div>
            {showError && (
                <span className="input-error" id={errorId}>
                    {errorMessage}
                </span>
            )}
        </div>
    );
}
