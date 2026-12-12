import './rs-button.scss';

interface RsButtonProps {
    variant: 'primary' | 'secondary' | 'cancel';
    text: string;
    type?: 'button' | 'submit' | 'reset';
    outlined?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}

export default function RsButton({
    variant,
    text,
    type = 'button',
    outlined = false,
    disabled = false,
    onClick,
}: RsButtonProps) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`btn ${outlined ? `${variant}-outlined` : variant}`}
        >
            {text}
        </button>
    );
}
