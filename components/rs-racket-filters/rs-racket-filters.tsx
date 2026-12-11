import RsInput from '@/components/rs-input/rs-input';
import './rs-racket-filters.scss';

const brands = ['Babolat', 'Head', 'Wilson', 'Yonex'];
const colours = ['Green', 'Blue', 'Red', 'Black', 'Orange', 'White'];

export default function RsRacketFilters() {
    return (
        <section className="rackets-filters" aria-label="Filters">
            <div className="rackets-filter-fields">
                <label className="rackets-brand-filter">
                    <span>Brand</span>
                    <select defaultValue="">
                        <option value="">All brands</option>
                        {brands.map((brand) => (
                            <option key={brand} value={brand}>
                                {brand}
                            </option>
                        ))}
                    </select>
                </label>
                <div className="rackets-user-filter">
                    <RsInput<{ user: string }>
                        inputName="user"
                        inputType="text"
                        labelText="User"
                        placeholder="Type a name"
                    />
                </div>
                <button type="button" className="rackets-favorites" aria-pressed="false">
                    ★ Favorites
                </button>
            </div>
            <div className="rackets-colours" role="group" aria-label="Colour">
                {colours.map((colour) => (
                    <button key={colour} type="button" aria-pressed="false">
                        <span className={`rackets-colour-${colour.toLowerCase()}`} />
                        {colour}
                    </button>
                ))}
            </div>
        </section>
    );
}
