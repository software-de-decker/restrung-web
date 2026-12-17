import { redirect } from 'next/navigation';
import RsHeader from '@/components/rs-header/rs-header';
import { getCurrentUser, getCurrentUserDto } from '@/lib/firebase/admin/current-user';
import { UnitOfMeasurement } from '@/models/user';

export default async function AppLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [sessionUser, user] = await Promise.all([getCurrentUser(), getCurrentUserDto()]);
    if (!sessionUser) {
        redirect('/login');
    }

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
    const userName = fullName || sessionUser.email || 'Account';
    const unitOfMeasurement = user?.unitOfMeasurement ?? UnitOfMeasurement.IMPERIAL;

    return (
        <>
            <RsHeader userName={userName} unitOfMeasurement={unitOfMeasurement} />
            <main className="app-main">{children}</main>
        </>
    );
}
