'use client';

import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faSort } from '@fortawesome/free-solid-svg-icons';
import './rs-sort-menu.scss';

interface RsSortMenuOption {
    value: string;
    label: string;
}

interface RsSortMenuProps {
    options: ReadonlyArray<RsSortMenuOption>;
    selected: string;
    param: string;
}

export default function RsSortMenu({ options, selected, param }: RsSortMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // NOTE: Change to popover/CSS Anchor combo when fully supported by majority of browsers
    useEffect(() => {
        if (!open) return;
        const pointerDownHandler = (event: PointerEvent) => {
            if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('pointerdown', pointerDownHandler);
        return () => document.removeEventListener('pointerdown', pointerDownHandler);
    }, [open]);

    const keyDownHandler = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setOpen(false);
    };

    const optionHref = (value: string) => {
        const query = new URLSearchParams(searchParams);
        query.set(param, value);
        return `${pathname}?${query}`;
    };

    return (
        <div className="sort-menu" ref={menuRef} onKeyDown={keyDownHandler}>
            <div className={open ? 'sort-menu-card sort-menu-card-open' : 'sort-menu-card'}>
                <button
                    type="button"
                    className="sort-menu-toggle"
                    aria-haspopup="menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    <FontAwesomeIcon icon={faSort} />
                    Sort
                </button>
                <div className="sort-menu-body">
                    <div className="sort-menu-options" role="menu">
                        {options.map(({ value, label }) => (
                            <Link
                                key={value}
                                className="sort-menu-option"
                                role="menuitemradio"
                                aria-checked={value === selected}
                                href={optionHref(value)}
                                replace
                                scroll={false}
                                onClick={() => setOpen(false)}
                            >
                                {label}
                                <FontAwesomeIcon className="sort-menu-check" icon={faCheck} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
