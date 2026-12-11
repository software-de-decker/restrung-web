import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as faStarOutline, faUser } from '@fortawesome/free-regular-svg-icons';
import {
    faChevronRight,
    faStar as faStarFilled,
    faTableTennisPaddleBall,
} from '@fortawesome/free-solid-svg-icons';
import './rs-racket-card.scss';

interface RsRacketCardProps {
    brand: string;
    name: string;
    number: string;
    user: string;
    isFavorite?: boolean;
}

export default function RsRacketCard({
    brand,
    name,
    number,
    user,
    isFavorite = false,
}: RsRacketCardProps) {
    return (
        <li className="racket-card">
            <div className="racket-card-content">
                <span className="racket-card-image">
                    <FontAwesomeIcon
                        icon={faTableTennisPaddleBall}
                        className="racket-card-image-icon"
                    />
                </span>
                <span className="racket-card-details">
                    <span className="racket-card-brand">{brand}</span>
                    <span className="racket-card-name">{name}</span>
                    <span className="racket-card-meta">
                        <span className="racket-card-number">No. {number}</span>
                        <span className="racket-card-user">
                            <FontAwesomeIcon icon={faUser} />
                            {user}
                        </span>
                    </span>
                </span>
            </div>
            <button
                type="button"
                className="racket-card-favorite"
                aria-label="Favorite racket"
                aria-pressed={isFavorite}
            >
                <FontAwesomeIcon icon={isFavorite ? faStarFilled : faStarOutline} />
            </button>
            <button type="button" className="racket-card-open" aria-label="Open racket">
                <FontAwesomeIcon icon={faChevronRight} />
            </button>
        </li>
    );
}
