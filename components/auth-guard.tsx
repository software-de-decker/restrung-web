'use client';

import { useAuthState } from '@/hooks/auth-hooks';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthGuard({ children }: Readonly<{ children: React.ReactNode }>) {
    const { user, loading } = useAuthState();
    const pathname = usePathname();
    const router = useRouter();
    const isLoginPage = pathname === '/login';

    useEffect(() => {
        if (loading) return;

        if (!user && !isLoginPage) {
            router.replace('/login');
        } else if (user && isLoginPage) {
            router.replace('/');
        }
    }, [user, loading, isLoginPage, router]);

    if (loading || (isLoginPage ? !!user : !user)) return null;

    return children;
}
