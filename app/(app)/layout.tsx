import RsHeader from '@/components/rs-header/rs-header';
import { getCurrentUser } from '@/lib/firebase/auth/current-user';

export default async function AppLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const user = await getCurrentUser();
    const userName = user?.displayName || user?.email || 'Account';

    return (
        <>
            <RsHeader userName={userName} />
            <main className="app-main">{children}</main>
        </>
    );
}
