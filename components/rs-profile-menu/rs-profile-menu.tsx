import RsProfileTrigger from '@/components/rs-profile-trigger/rs-profile-trigger';
import RsLogoutForm from '@/components/rs-logout-form/rs-logout-form';
import RsUnitToggle from '@/components/rs-unit-toggle/rs-unit-toggle';
import { UnitOfMeasurement } from '@/models/user';
import './rs-profile-menu.scss';

interface RsProfileMenuProps {
    className?: string;
    userName: string;
    unitOfMeasurement: UnitOfMeasurement;
    open: boolean;
    onToggle: () => void;
}

export default function RsProfileMenu({
    className = '',
    userName,
    unitOfMeasurement,
    open,
    onToggle,
}: RsProfileMenuProps) {
    return (
        <div className={`rs-profile-menu ${className}`}>
            <div className={`profile-card ${open ? 'open' : ''}`}>
                <RsProfileTrigger userName={userName} open={open} onToggle={onToggle} />
                <div className="profile-body">
                    <div role="menu">
                        <div className="profile-items">
                            <div className="profile-divider" />
                            <RsUnitToggle unit={unitOfMeasurement} />
                            <RsLogoutForm className="profile-item profile-item-danger" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
