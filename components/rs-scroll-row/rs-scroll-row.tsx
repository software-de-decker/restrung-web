'use client';

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import RsRowScrollButton from '@/components/rs-row-scroll-button/rs-row-scroll-button';
import './rs-scroll-row.scss';

interface RsScrollRowProps {
    itemName: string;
    children: ReactNode;
}

export default function RsScrollRow({ itemName, children }: RsScrollRowProps) {
    const stripRef = useRef<HTMLUListElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateEdges = useCallback(() => {
        const strip = stripRef.current;
        if (!strip) return;
        setCanScrollLeft(strip.scrollLeft > 4);
        setCanScrollRight(strip.scrollLeft + strip.clientWidth < strip.scrollWidth - 2);
    }, []);

    useEffect(() => {
        updateEdges();
        window.addEventListener('resize', updateEdges);
        return () => window.removeEventListener('resize', updateEdges);
    }, [updateEdges, children]);

    const scrollButtonOnClickHandler = (direction: -1 | 1) => {
        const strip = stripRef.current;
        const item = strip?.querySelector('li');
        if (!strip || !item) return;
        const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
        strip.scrollBy({ left: direction * (item.offsetWidth + gap), behavior: 'smooth' });
    };

    return (
        <div className="scroll-row">
            <div className="scroll-row-viewport">
                <ul className="scroll-row-strip" ref={stripRef} onScroll={updateEdges}>
                    {children}
                </ul>
                {canScrollLeft && (
                    <>
                        <div className="scroll-row-fade scroll-row-fade-left" />
                        <RsRowScrollButton
                            className="scroll-row-button"
                            direction="left"
                            label={`Scroll left 1 ${itemName}`}
                            onClick={() => scrollButtonOnClickHandler(-1)}
                        />
                    </>
                )}
                {canScrollRight && (
                    <>
                        <div className="scroll-row-fade scroll-row-fade-right" />
                        <RsRowScrollButton
                            className="scroll-row-button"
                            direction="right"
                            label={`Scroll right 1 ${itemName}`}
                            onClick={() => scrollButtonOnClickHandler(1)}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
