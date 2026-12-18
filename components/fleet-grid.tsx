'use client';

import { useMemo, useState } from 'react';
import type { FleetCategory, fleet } from '../lib/content';
import { FleetCard } from './fleet-card';

type Vehicle = (typeof fleet)[number];
type FilterValue = 'All' | FleetCategory;

const filterOptions: Array<{ value: FilterValue; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Hatchback', label: 'Hatchback' },
  { value: 'Sedan', label: 'Sedan' },
  { value: 'MPV', label: 'MPV / SUV' }
];

type FleetGridProps = {
  vehicles: Vehicle[];
};

export function FleetGrid({ vehicles }: FleetGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const counts = useMemo(() => {
    return {
      All: vehicles.length,
      Hatchback: vehicles.filter((v) => v.category === 'Hatchback').length,
      Sedan: vehicles.filter((v) => v.category === 'Sedan').length,
      MPV: vehicles.filter((v) => v.category === 'MPV').length
    };
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    if (activeFilter === 'All') return vehicles;
    return vehicles.filter((vehicle) => vehicle.category === activeFilter);
  }, [activeFilter, vehicles]);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter vehicles by category">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700'
                }`}
              >
                {option.label} ({counts[option.value]})
              </button>
            );
          })}
        </div>
        <p className="text-sm text-slate-500">
          Showing {filteredVehicles.length} of {vehicles.length} vehicles
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredVehicles.map((vehicle) => (
          <FleetCard key={vehicle.name} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}
