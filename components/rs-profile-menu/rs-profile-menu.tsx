'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import './rs-profile-menu.scss';

interface RsProfileMenuProps {
    className?: string;
    userName: string;
    open: boolean;
    onToggle: () => void;
    onLogout?: () => void;
}

export default function RsProfileMenu({
    className = '',
    userName,
    open,
    onToggle,
    onLogout,
}: RsProfileMenuProps) {
    return (
        <div className={`rs-profile-menu ${className}`}>
            <div className={`profile-card ${open ? 'open' : ''}`}>
                <button
                    type="button"
                    className="profile-trigger"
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
                <div className="profile-body">
                    <div role="menu">
                        <div className="profile-items">
                            <div className="profile-divider" />
                            <Link role="menuitem" href="/settings" className="profile-item">
                                Settings
                            </Link>
                            <button
                                type="button"
                                role="menuitem"
                                className="profile-item profile-item-danger"
                                onClick={onLogout}
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
