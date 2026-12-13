import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import './rs-menu-button.scss';

interface RsMenuButtonProps {
    className?: string;
    open: boolean;
    controls: string;
    onToggle: () => void;
}

export default function RsMenuButton({
    className = '',
    open,
    controls,
    onToggle,
}: RsMenuButtonProps) {
    return (
        <button
            type="button"
            className={`rs-menu-button ${className}`}
            onClick={onToggle}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls={controls}
        >
            <FontAwesomeIcon icon={open ? faXmark : faBars} />
        </button>
    );
}
