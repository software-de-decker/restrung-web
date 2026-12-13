import { logoutAction } from '@/actions/auth';

interface RsLogoutFormProps {
    className?: string;
}

export default function RsLogoutForm({ className = '' }: RsLogoutFormProps) {
    return (
        <form action={logoutAction}>
            <button type="submit" role="menuitem" className={className}>
                Log out
            </button>
        </form>
    );
}
