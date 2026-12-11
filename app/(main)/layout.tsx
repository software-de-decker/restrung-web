import RsPageHeader from '@/components/rs-page-header/rs-page-header';
import './main-layout.scss';

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="main-layout">
            <RsPageHeader />
            {children}
        </div>
    );
}
