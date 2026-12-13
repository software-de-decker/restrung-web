import Image from 'next/image';
import Link from 'next/link';
import { IRacketCard } from '@/models/racket';
import './rs-racket-card.scss';

interface RsRacketCardProps {
    racket: IRacketCard;
    href: string;
}

export default function RsRacketCard({ racket, href }: RsRacketCardProps) {
    const name = `${racket.line} ${racket.model}`;
    const specs = [
        { label: 'Mains', value: racket.lastStringing?.mains ?? '-' },
        { label: 'Crosses', value: racket.lastStringing?.crosses ?? '-' },
        {
            label: 'Strung',
            value: racket.lastStringing?.strungAt.toDate().toLocaleDateString('en-GB') ?? '-',
        },
    ];

    return (
        <div className="racket-card">
            <Link
                className="racket-card-link"
                href={href}
                aria-label={`Open ${racket.brand} ${name} number ${racket.number}`}
            >
                <Image
                    className="racket-card-image"
                    src={racket.image}
                    alt={`${racket.brand} ${name}`}
                    width={800}
                    height={600}
                    sizes="(min-width: 704px) 25vw, 85vw"
                />
                <div className="racket-card-body">
                    <p className="racket-card-brand">{racket.brand}</p>
                    <div className="racket-card-title-row">
                        <h3 className="racket-card-title">
                            {name}
                            <span className="racket-card-year">{racket.year}</span>
                        </h3>
                        <p className="racket-card-player">{racket.player}</p>
                    </div>
                    <div className="racket-card-specs">
                        {specs.map(({ label, value }) => (
                            <div className="racket-card-spec" key={label}>
                                <span className="racket-card-spec-label">{label}</span>
                                <span className="racket-card-spec-value">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Link>
        </div>
    );
}
