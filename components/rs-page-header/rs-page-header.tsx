'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './rs-page-header.scss';

interface NavItem {
    label: string;
    href?: string;
}

const navItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Rackets', href: '/rackets' },
    { label: 'Strings' },
    { label: 'Settings' },
];

function isActive(pathname: string, href: string) {
    return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export default function RsPageHeader() {
    const pathname = usePathname();

    return (
        <header className="page-header">
            <div className="page-header-brand">
                <Image
                    src="https://res.cloudinary.com/kjyi3o5l/image/upload/v1796669027/logo.png"
                    alt=""
                    width={44}
                    height={44}
                />
                <span>Restrung</span>
            </div>
            <nav className="page-header-nav" aria-label="Main">
                {navItems.map(({ label, href }) =>
                    href ? (
                        <Link
                            key={label}
                            href={href}
                            aria-current={isActive(pathname, href) ? 'page' : undefined}
                        >
                            {label}
                        </Link>
                    ) : (
                        <span key={label}>{label}</span>
                    )
                )}
            </nav>
        </header>
    );
}
