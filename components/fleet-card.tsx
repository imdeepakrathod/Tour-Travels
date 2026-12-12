import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Luggage, Snowflake, Users } from 'lucide-react';
import type { fleet } from '../lib/content';

type Vehicle = (typeof fleet)[number];

type FleetCardProps = {
  vehicle: Vehicle;
};

export function FleetCard({ vehicle }: FleetCardProps) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {vehicle.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-slate-950">{vehicle.name}</h3>
            <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {vehicle.price}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
              <Users size={13} className="text-brand-600" />
              {vehicle.seats}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
              <Luggage size={13} className="text-brand-600" />
              {vehicle.luggage}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
              <Snowflake size={13} className="text-brand-600" />
              {vehicle.ac}
            </span>
          </div>

          <p className="text-sm leading-6 text-slate-600">{vehicle.description}</p>
        </div>

        <Link
          href={`/contact?vehicle=${encodeURIComponent(vehicle.name)}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Book This Car
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
