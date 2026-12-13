import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import './rs-row-scroll-button.scss';

interface RsRowScrollButtonProps {
    direction: 'left' | 'right';
    label: string;
    className?: string;
    onClick: () => void;
}

export default function RsRowScrollButton({
    direction,
    label,
    className = '',
    onClick,
}: RsRowScrollButtonProps) {
    return (
        <button
            type="button"
            className={`row-scroll-button row-scroll-button-${direction} ${className}`}
            aria-label={label}
            onClick={onClick}
        >
            <FontAwesomeIcon icon={direction === 'left' ? faChevronLeft : faChevronRight} />
        </button>
    );
}
