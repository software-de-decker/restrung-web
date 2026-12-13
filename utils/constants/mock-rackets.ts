import { Timestamp } from 'firebase/firestore';
import { IRacketCard } from '@/models/racket';

const MOCK_IMAGE = 'https://colombosport.eu/wp-content/uploads/2026/03/Yonex-VCore-98-2026.jpg';

function mockRacket(
    number: number,
    brand: string,
    line: string,
    model: string,
    year: number,
    player: string,
    mains: string,
    crosses: string,
    strungAt: string
): IRacketCard {
    return {
        brand,
        image: MOCK_IMAGE,
        lastStringing: { mains, crosses, strungAt: Timestamp.fromDate(new Date(strungAt)) },
        line,
        model,
        number,
        player,
        year,
    };
}

export const mockRackets: Array<IRacketCard> = [
    mockRacket(
        1,
        'Yonex',
        'VCore',
        '98',
        2026,
        'Sean',
        'ALU 16L @ 52 lb',
        'ALU 16L @ 50 lb',
        '2026-09-12'
    ),
    mockRacket(
        2,
        'Yonex',
        'VCore',
        '98',
        2026,
        'Sean',
        'Hyper-G 17 @ 50 lb',
        'Hyper-G 17 @ 48 lb',
        '2026-08-03'
    ),
    mockRacket(
        3,
        'Babolat',
        'Pure',
        'Drive',
        2021,
        'Inya',
        'RPM Blast 17 @ 53 lb',
        'VS Touch 16 @ 51 lb',
        '2026-10-21'
    ),
    mockRacket(
        5,
        'Head',
        'Radical',
        'MP',
        2019,
        'Alex',
        'Tour Bite 17 @ 52 lb',
        'Tour Bite 17 @ 50 lb',
        '2026-11-02'
    ),
    mockRacket(
        6,
        'Yonex',
        'Ezone',
        '100',
        2022,
        'Alex',
        'Poly Tour Pro 16L @ 48 lb',
        'X-One 17 @ 50 lb',
        '2026-10-05'
    ),
    mockRacket(
        7,
        'Wilson',
        'Blade',
        '98',
        2021,
        'Sam',
        'Hyper-G 16L @ 51 lb',
        'Hyper-G 16L @ 49 lb',
        '2026-09-28'
    ),
    mockRacket(
        8,
        'Babolat',
        'Pure',
        'Aero',
        2023,
        'Sam',
        'RPM Rough 16 @ 50 lb',
        'RPM Rough 16 @ 48 lb',
        '2026-11-19'
    ),
];
