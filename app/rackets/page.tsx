import RsPageHeader from '@/components/rs-page-header/rs-page-header';
import RsRacketFilters from '@/components/rs-racket-filters/rs-racket-filters';
import RsRacketList from '@/components/rs-racket-list/rs-racket-list';
import RsPagination from '@/components/rs-pagination/rs-pagination';
import './rackets-page.scss';

export default function RacketsPage() {
    return (
        <div className="rackets-container">
            <RsPageHeader />

            <main className="rackets-main">
                <div className="rackets-title">
                    <h1>Rackets</h1>
                    <span aria-live="polite"></span>
                </div>

                <RsRacketFilters />
                <RsRacketList />
                <RsPagination />
            </main>
        </div>
    );
}
