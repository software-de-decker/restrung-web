'use client';

import { useOptimistic, useTransition } from 'react';
import { updateUnitOfMeasurement } from '@/actions/user';
import { UnitOfMeasurement } from '@/models/user';
import './rs-unit-toggle.scss';

interface RsUnitToggleProps {
    className?: string;
    unit: UnitOfMeasurement;
}

const UNIT_OPTIONS = [
    { value: UnitOfMeasurement.IMPERIAL, label: 'lb' },
    { value: UnitOfMeasurement.METRIC, label: 'kg' },
];

export default function RsUnitToggle({ className = '', unit }: RsUnitToggleProps) {
    const [optimisticUnit, setOptimisticUnit] = useOptimistic(unit);
    const [, startTransition] = useTransition();

    const handleToggle = () => {
        const next =
            optimisticUnit === UnitOfMeasurement.METRIC
                ? UnitOfMeasurement.IMPERIAL
                : UnitOfMeasurement.METRIC;

        startTransition(async () => {
            setOptimisticUnit(next);
            await updateUnitOfMeasurement(next);
        });
    };

    return (
        <div
            role="group"
            aria-label="Unit of measurement"
            className={`rs-unit-toggle ${className}`}
        >
            <span>Units</span>
            <button
                type="button"
                className="unit-switch"
                onClick={handleToggle}
                aria-label="Switch unit of measurement"
            >
                {UNIT_OPTIONS.map(({ value, label }) => (
                    <span
                        key={value}
                        className={`unit-option ${optimisticUnit === value ? 'active' : ''}`}
                    >
                        {label}
                    </span>
                ))}
            </button>
        </div>
    );
}
