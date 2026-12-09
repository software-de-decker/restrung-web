import Image from 'next/image';
import Link from 'next/link';
import RsButton from '@/components/rs-button/rs-button';
import RsInput from '@/components/rs-input/rs-input';
import RsRacketCard from '@/components/rs-racket-card/rs-racket-card';
import './rs-rackets-page.scss';

export default function RsRacketsPage() {
    return (
        <div className="rackets-page">
            <header className="rackets-header">
                <div className="rackets-header-brand">
                    <Image
                        src="https://res.cloudinary.com/kjyi3o5l/image/upload/v1796669027/logo.png"
                        alt=""
                        width={44}
                        height={44}
                    />
                    <span>Restrung</span>
                </div>
                <nav className="rackets-header-nav" aria-label="Main">
                    <Link href="/">Home</Link>
                    <Link href="/rackets" aria-current="page">
                        Rackets
                    </Link>
                    <span>Strings</span>
                    <span>Settings</span>
                </nav>
            </header>

            <main className="rackets-main">
                <div className="rackets-title">
                    <h1>Rackets</h1>
                    <span aria-live="polite"></span>
                </div>

                <section className="rackets-filters" aria-label="Filters">
                    <div className="rackets-filter-fields">
                        <label className="rackets-brand-filter">
                            <span>Brand</span>
                            <select defaultValue="">
                                <option value="">All brands</option>
                                <option value="Babolat">Babolat</option>
                                <option value="Head">Head</option>
                                <option value="Wilson">Wilson</option>
                                <option value="Yonex">Yonex</option>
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
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-green" />
                            Green
                        </button>
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-blue" />
                            Blue
                        </button>
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-red" />
                            Red
                        </button>
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-black" />
                            Black
                        </button>
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-orange" />
                            Orange
                        </button>
                        <button type="button" aria-pressed="false">
                            <span className="rackets-colour-white" />
                            White
                        </button>
                    </div>
                </section>

                <ul className="rackets-list">
                    <RsRacketCard brand="" name="" number="" user="" />
                    <RsRacketCard brand="" name="" number="" user="" />
                    <RsRacketCard brand="" name="" number="" user="" />
                    <RsRacketCard brand="" name="" number="" user="" />
                    <RsRacketCard brand="" name="" number="" user="" />
                </ul>

                <nav className="rackets-pagination" aria-label="Pages">
                    <RsButton variant="secondary" outlined text="Previous" disabled />
                    <span></span>
                    <RsButton variant="secondary" outlined text="Next" />
                </nav>
            </main>
        </div>
    );
}
