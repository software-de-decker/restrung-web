import RsHeader from '@/components/rs-header/rs-header';

export default function AppLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <RsHeader />
            <main className="app-main">{children}</main>
        </>
    );
}
