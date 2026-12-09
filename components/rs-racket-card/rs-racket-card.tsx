import './rs-racket-card.scss';

interface RsRacketCardProps {
    brand: string;
    name: string;
    number: string;
    user: string;
}

export default function RsRacketCard({ brand, name, number, user }: RsRacketCardProps) {
    return (
        <li className="racket-card">
            <div className="racket-card-content">
                <span className="racket-card-image">
                    <svg width="40" height="68" viewBox="0 0 40 68" fill="none" aria-hidden="true">
                        <ellipse
                            cx="20"
                            cy="22"
                            rx="16"
                            ry="20"
                            stroke="var(--accent)"
                            strokeWidth="4"
                        />
                        <path
                            d="M12 8v28M20 4v36M28 8v28M6 14h28M5 22h30M6 30h28"
                            stroke="var(--border)"
                        />
                        <path d="M11 39l9 11 9-11M20 50v4" stroke="var(--accent)" strokeWidth="3" />
                        <rect x="16" y="52" width="8" height="15" rx="2" fill="var(--ink)" />
                    </svg>
                </span>
                <span className="racket-card-details">
                    <span className="racket-card-brand">{brand}</span>
                    <span className="racket-card-name">{name}</span>
                    <span className="racket-card-meta">
                        <span className="racket-card-number">No. {number}</span>
                        <span className="racket-card-user">
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="8" r="4" />
                                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                            </svg>
                            {user}
                        </span>
                    </span>
                </span>
            </div>
            <button
                type="button"
                className="racket-card-favorite"
                aria-label="Favorite racket"
                aria-pressed="false"
            >
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                </svg>
            </button>
            <button type="button" className="racket-card-open" aria-label="Open racket">
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </li>
    );
}
