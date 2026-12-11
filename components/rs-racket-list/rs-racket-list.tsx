import RsRacketCard from '@/components/rs-racket-card/rs-racket-card';
import './rs-racket-list.scss';

export default function RsRacketList() {
    return (
        <ul className="rackets-list">
            <RsRacketCard brand="" name="" number="" user="" />
            <RsRacketCard brand="" name="" number="" user="" />
            <RsRacketCard brand="" name="" number="" user="" />
            <RsRacketCard brand="" name="" number="" user="" />
            <RsRacketCard brand="" name="" number="" user="" />
        </ul>
    );
}
