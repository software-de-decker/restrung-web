import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import './rs-profile-trigger.scss';

interface RsProfileTriggerProps {
    userName: string;
    open: boolean;
    onToggle: () => void;
}

export default function RsProfileTrigger({ userName, open, onToggle }: RsProfileTriggerProps) {
    return (
        <button
            type="button"
            className="rs-profile-trigger"
            onClick={onToggle}
            aria-label="Account menu"
            aria-haspopup="menu"
            aria-expanded={open}
        >
            <span className="profile-avatar">
                <FontAwesomeIcon icon={faUser} />
            </span>
            <span className="profile-name">{userName}</span>
        </button>
    );
}
