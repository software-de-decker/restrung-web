'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import RsProfileMenu from '@/components/rs-profile-menu/rs-profile-menu';
import { IPillPosition } from '@/models/navigation';
import { NAV_ITEMS } from '@/utils/constants/routes';
import './rs-header.scss';

interface RsHeaderProps {
    userName?: string;
    onLogout?: () => void;
}

function isActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function RsHeader({ userName = 'Account', onLogout }: RsHeaderProps) {
    const pathname = usePathname();
    const headerRef = useRef<HTMLElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [pill, setPill] = useState<IPillPosition | null>(null);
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
                <RsProfileMenu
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
                    <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
                </button>
            </div>

            <nav
                ref={navRef}
                id="main-nav"
                aria-label="Main"
                className={`header-nav ${menuOpen ? 'open' : ''} ${pill ? 'pilled' : ''}`}
            >
                <div className="header-nav-items">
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
                    <RsProfileMenu
                        className="profile-mobile"
                        userName={userName}
                        open={profileOpen}
                        onToggle={toggleProfile}
                        onLogout={onLogout}
                    />
                </div>
            </nav>
        </header>
    );
}
