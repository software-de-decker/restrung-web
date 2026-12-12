'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './rs-header.scss';

interface RsHeaderProps {
    userName?: string;
    onLogout?: () => void;
}

interface NavItem {
    href: string;
    label: string;
}

interface PillPosition {
    left: number;
    width: number;
}

const NAV_ITEMS: NavItem[] = [
    { href: '/rackets', label: 'Rackets' },
    { href: '/strings', label: 'Strings' },
];

function isActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z" />
        </svg>
    );
}

function CloseIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
            <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
        </svg>
    );
}

function AvatarIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
        >
            <circle cx="12" cy="9" r="4" />
            <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
        </svg>
    );
}

interface ProfileMenuProps {
    className: string;
    userName: string;
    open: boolean;
    onToggle: () => void;
    onLogout?: () => void;
}

function ProfileMenu({ className, userName, open, onToggle, onLogout }: ProfileMenuProps) {
    return (
        <div className={`profile ${className}`}>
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
                        <AvatarIcon />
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

export default function RsHeader({ userName = 'Account', onLogout }: RsHeaderProps) {
    const pathname = usePathname();
    const headerRef = useRef<HTMLElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [pill, setPill] = useState<PillPosition | null>(null);
    const [pillAnimated, setPillAnimated] = useState(false);

    // Slide the desktop pill under the active link.
    useLayoutEffect(() => {
        const nav = navRef.current;
        const active = nav?.querySelector<HTMLAnchorElement>('a.current');

        if (!active) {
            setPill(null);
            setPillAnimated(false);
            return;
        }

        setPill((previous) => {
            setPillAnimated(previous !== null);
            return { left: active.offsetLeft, width: active.offsetWidth };
        });
    }, [pathname]);

    const [lastPathname, setLastPathname] = useState(pathname);

    // Close menus on navigation.
    if (pathname !== lastPathname) {
        setLastPathname(pathname);
        setMenuOpen(false);
        setProfileOpen(false);
    }

    // Close menus on outside click or Escape.
    useEffect(() => {
        if (!menuOpen && !profileOpen) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (!headerRef.current?.contains(event.target as Node)) {
                setMenuOpen(false);
                setProfileOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                setProfileOpen(false);
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen, profileOpen]);

    const toggleProfile = () => setProfileOpen((open) => !open);

    return (
        <header ref={headerRef} className="rs-header">
            <Link href="/" className="header-brand">
                Restrung
            </Link>

            <div className="header-actions">
                <ProfileMenu
                    className="profile-desktop"
                    userName={userName}
                    open={profileOpen}
                    onToggle={toggleProfile}
                    onLogout={onLogout}
                />
                <button
                    type="button"
                    className="menu-button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    aria-controls="main-nav"
                >
                    {menuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
            </div>

            <nav
                ref={navRef}
                id="main-nav"
                aria-label="Main"
                className={`header-nav ${menuOpen ? 'open' : ''} ${pill ? 'pilled' : ''}`}
            >
                <span
                    className={`nav-pill ${pillAnimated ? 'animated' : ''}`}
                    aria-hidden="true"
                    style={{ left: pill?.left ?? 0, width: pill?.width ?? 0 }}
                />
                {NAV_ITEMS.map(({ href, label }) => {
                    const active = isActive(pathname, href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`nav-link ${active ? 'current' : ''}`}
                            aria-current={active ? 'page' : undefined}
                        >
                            {label}
                        </Link>
                    );
                })}
                <ProfileMenu
                    className="profile-mobile"
                    userName={userName}
                    open={profileOpen}
                    onToggle={toggleProfile}
                    onLogout={onLogout}
                />
            </nav>
        </header>
    );
}
