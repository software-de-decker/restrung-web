import Image from 'next/image';
import Link from 'next/link';
import './rs-page-header.scss';

export default function RsPageHeader() {
    return (
        <header className="rackets-header">
            <div className="rackets-header-brand">
                <Image
                    src="https://res.cloudinary.com/kjyi3o5l/image/upload/v1796669027/logo.png"
                    alt=""
                    width={44}
                    height={44}
                />
                <span>Restrung</span>
            </div>
            <nav className="rackets-header-nav" aria-label="Main">
                <Link href="/">Home</Link>
                <Link href="/rackets" aria-current="page">
                    Rackets
                </Link>
                <span>Strings</span>
                <span>Settings</span>
            </nav>
        </header>
    );
}
