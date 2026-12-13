import RsRacketsList from '@/components/rs-rackets-list/rs-rackets-list';
import { mockRackets } from '@/utils/constants/mock-rackets';
import { parseRacketSort } from '@/utils/sorting/racket-sort';

interface HomeProps {
    searchParams: Promise<{ [key: string]: string | Array<string> | undefined }>;
}

// MUDO: Replace mock with real data
export default async function Home({ searchParams }: HomeProps) {
    const { sort } = await searchParams;

    return (
        <main style={{ padding: 'var(--space-8)' }}>
            <RsRacketsList
                title="My rackets"
                rackets={mockRackets}
                sort={parseRacketSort(sort)}
                sortParam="sort"
            />
        </main>
    );
}
