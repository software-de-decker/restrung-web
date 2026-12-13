import { IRacketCard } from '@/models/racket';

export const RACKET_SORT_OPTIONS = [
    { value: 'strung-desc', label: 'Strung date, newest first' },
    { value: 'strung-asc', label: 'Strung date, oldest first' },
    { value: 'brand-asc', label: 'Brand A-Z' },
    { value: 'brand-desc', label: 'Brand Z-A' },
    { value: 'name-asc', label: 'Racket A-Z' },
    { value: 'name-desc', label: 'Racket Z-A' },
    { value: 'player-asc', label: 'Player A-Z' },
    { value: 'player-desc', label: 'Player Z-A' },
] as const;

export type RacketSort = (typeof RACKET_SORT_OPTIONS)[number]['value'];

export const DEFAULT_RACKET_SORT: RacketSort = 'strung-desc';

export function parseRacketSort(value: string | Array<string> | undefined): RacketSort {
    const option = RACKET_SORT_OPTIONS.find((sortOption) => sortOption.value === value);
    return option?.value ?? DEFAULT_RACKET_SORT;
}

type RacketComparator = (a: IRacketCard, b: IRacketCard) => number;

function strungAt(racket: IRacketCard): number | undefined {
    return racket.lastStringing?.strungAt.toMillis();
}

function byStrung(direction: 1 | -1): RacketComparator {
    return (a, b) => {
        const strungA = strungAt(a);
        const strungB = strungAt(b);
        if (strungA === strungB) return 0;
        if (strungA === undefined) return 1;
        if (strungB === undefined) return -1;
        return direction * (strungA - strungB);
    };
}

function byText(text: (racket: IRacketCard) => string, direction: 1 | -1): RacketComparator {
    return (a, b) => direction * text(a).localeCompare(text(b)) || byStrung(-1)(a, b);
}

const name = (racket: IRacketCard) => `${racket.line} ${racket.model}`;

const COMPARATORS: Record<RacketSort, RacketComparator> = {
    'strung-desc': byStrung(-1),
    'strung-asc': byStrung(1),
    'brand-asc': byText((racket) => racket.brand, 1),
    'brand-desc': byText((racket) => racket.brand, -1),
    'name-asc': byText(name, 1),
    'name-desc': byText(name, -1),
    'player-asc': byText((racket) => racket.player, 1),
    'player-desc': byText((racket) => racket.player, -1),
};

export function sortRackets(rackets: Array<IRacketCard>, sort: RacketSort): Array<IRacketCard> {
    return [...rackets].sort(COMPARATORS[sort]);
}
