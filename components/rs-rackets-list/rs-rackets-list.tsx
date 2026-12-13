import RsRacketCard from '@/components/rs-racket-card/rs-racket-card';
import RsScrollRow from '@/components/rs-scroll-row/rs-scroll-row';
import RsSortMenu from '@/components/rs-sort-menu/rs-sort-menu';
import { IRacketCard } from '@/models/racket';
import { RACKET_SORT_OPTIONS, RacketSort, sortRackets } from '@/utils/sorting/racket-sort';
import './rs-rackets-list.scss';

interface RsRacketsListProps {
    title: 'My rackets' | 'Client rackets';
    rackets: Array<IRacketCard>;
    sort: RacketSort;
    sortParam: string;
}

export default function RsRacketsList({ title, rackets, sort, sortParam }: RsRacketsListProps) {
    return (
        <section className="rackets-list">
            <div className="rackets-list-header">
                <h2 className="rackets-list-title">{title}</h2>
                <RsSortMenu options={RACKET_SORT_OPTIONS} selected={sort} param={sortParam} />
            </div>
            <RsScrollRow itemName="racket">
                {sortRackets(rackets, sort).map((racket) => (
                    <li className="rackets-list-item" key={racket.number}>
                        <RsRacketCard racket={racket} href={`/rackets/${racket.number}`} />
                    </li>
                ))}
            </RsScrollRow>
        </section>
    );
}
