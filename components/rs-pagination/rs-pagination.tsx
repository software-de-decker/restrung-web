import RsButton from '@/components/rs-button/rs-button';
import './rs-pagination.scss';

export default function RsPagination() {
    return (
        <nav className="rackets-pagination" aria-label="Pages">
            <RsButton variant="secondary" outlined text="Previous" disabled />
            <span></span>
            <RsButton variant="secondary" outlined text="Next" />
        </nav>
    );
}
