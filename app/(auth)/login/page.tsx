import './login-page.scss';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { VERSION_NUMBER } from '@/utils/constants/version';
import RsLoginForm from '@/components/rs-login-form/rs-login-form';
import { getCurrentUser } from '@/lib/firebase/admin/current-user';

export default async function LoginPage() {
    if (await getCurrentUser()) {
        redirect('/');
    }

    return (
        <div className="page-container">
            <div className="info-column">
                <div className="brand-row">
                    <Image
                        src="https://res.cloudinary.com/kjyi3o5l/image/upload/v1796669027/logo.png"
                        alt="Restrung Logo"
                        loading="eager"
                        width={48}
                        height={48}
                    />
                    <span className="brand-title">Restrung</span>
                </div>
                <div className="brand-pitch-column">
                    <span className="brand-pitch-caption">Racket &amp; string tracker</span>
                    <span className="brand-pitch-header">Every string job, logged.</span>
                    <p className="brand-pitch-text">
                        Your rackets, their restring history and the strings on hand to use next -
                        in one place.
                    </p>
                </div>
                <span className="version-number">version {VERSION_NUMBER}</span>
            </div>
            <div className="form-column">
                <RsLoginForm />
                <span className="version-number">version {VERSION_NUMBER}</span>
            </div>
        </div>
    );
}
