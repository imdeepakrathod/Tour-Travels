'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ExternalLink, RotateCcw } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { fleet, packages, site } from '../lib/content';

type LeadFormValues = {
  name: string;
  phone: string;
  service: string;
  preference: string;
  date: string;
  route: string;
  message: string;
};

const serviceOptions = [
  'Airport transfer',
  'Local rental',
  'Outstation trip',
  'Tour package',
  'Corporate travel',
  'Wedding transport'
];

function validatePhone(value: string): string | true {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, '');
  const normalized =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits;

  if (/^[6-9]\d{9}$/.test(normalized)) {
    return true;
  }

  if (trimmed.startsWith('+') && digits.length >= 10 && digits.length <= 15) {
    return true;
  }

  return 'Enter a valid 10-digit mobile number (with optional +91).';
}

function getFieldClasses(hasError: boolean, extra = '') {
  return [
    'w-full rounded-2xl border bg-slate-50 px-4 text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white',
    hasError
      ? 'border-rose-400 focus:border-rose-500'
      : 'border-slate-200 focus:border-brand-400',
    extra
  ]
    .filter(Boolean)
    .join(' ');
}

function LeadFormInner() {
  const searchParams = useSearchParams();
  const vehicleParam = searchParams.get('vehicle')?.trim() ?? '';
  const packageParam = searchParams.get('package')?.trim() ?? '';
  const serviceParam = searchParams.get('service')?.trim() ?? '';

  const [minDate, setMinDate] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const vehicleNames = useMemo(() => fleet.map((item) => item.name), []);
  const packageTitles = useMemo(() => packages.map((item) => item.title), []);
  const knownPreferences = useMemo(() => [...vehicleNames, ...packageTitles], [vehicleNames, packageTitles]);

  const initialPreference = vehicleParam || packageParam || '';
  const customPreference =
    initialPreference && !knownPreferences.includes(initialPreference) ? initialPreference : '';

  const matchedService = useMemo(() => {
    if (serviceParam) {
      const exact = serviceOptions.find((opt) => opt.toLowerCase() === serviceParam.toLowerCase());
      if (exact) return exact;
    }
    if (packageParam) return 'Tour package';
    if (vehicleParam) return 'Outstation trip';
    return serviceOptions[0];
  }, [packageParam, serviceParam, vehicleParam]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<LeadFormValues>({
    defaultValues: {
      service: matchedService,
      preference: initialPreference
    }
  });

  useEffect(() => {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().split('T')[0];
    setMinDate(localToday);
  }, []);

  useEffect(() => {
    setValue('service', matchedService);
    if (initialPreference) {
      setValue('preference', initialPreference);
    }
  }, [initialPreference, matchedService, setValue]);

  const onSubmit = async (values: LeadFormValues) => {
    const details = [
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service: ${values.service}`,
      values.preference ? `Preferred Vehicle / Package: ${values.preference}` : '',
      values.date ? `Travel Date: ${values.date}` : '',
      values.route.trim() ? `Pickup / Route: ${values.route.trim()}` : '',
      values.message.trim() ? `Trip Details: ${values.message.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(details)}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    reset({
      name: '',
      phone: '',
      service: serviceOptions[0],
      preference: '',
      date: '',
      route: '',
      message: ''
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Name *
          <input
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register('name', {
              required: 'Please enter your name.',
              minLength: { value: 2, message: 'Name must be at least 2 characters.' }
            })}
            className={getFieldClasses(Boolean(errors.name), 'h-12')}
            placeholder="Your full name"
          />
          {errors.name ? (
            <span role="alert" className="text-xs font-medium text-rose-600">
              {errors.name.message}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Phone *
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            {...register('phone', {
              required: 'Please enter your mobile number.',
              validate: validatePhone
            })}
            className={getFieldClasses(Boolean(errors.phone), 'h-12')}
            placeholder="+91 98765 43210"
          />
          {errors.phone ? (
            <span role="alert" className="text-xs font-medium text-rose-600">
              {errors.phone.message}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Service
          <select {...register('service')} className={getFieldClasses(false, 'h-12')}>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Travel date
          <input
            type="date"
            min={minDate || undefined}
            aria-invalid={Boolean(errors.date)}
            {...register('date', {
              validate: (value) =>
                !value || !minDate || value >= minDate ? true : 'Please choose today or a future date.'
            })}
            className={getFieldClasses(Boolean(errors.date), 'h-12')}
          />
          {errors.date ? (
            <span role="alert" className="text-xs font-medium text-rose-600">
              {errors.date.message}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        Preferred vehicle / package (optional)
        <select {...register('preference')} className={getFieldClasses(false, 'h-12')}>
          <option value="">Any / Not decided yet</option>
          {customPreference ? <option value={customPreference}>{customPreference}</option> : null}
          <optgroup label="Vehicles">
            {vehicleNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Tour Packages">
            {packageTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </optgroup>
        </select>
      </label>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        Pickup / route
        <input
          type="text"
          {...register('route')}
          className={getFieldClasses(false, 'h-12')}
          placeholder="e.g. Indore Airport to Ujjain"
        />
      </label>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        Trip details
        <textarea
          {...register('message')}
          rows={3}
          className={getFieldClasses(false, 'py-3')}
          placeholder="Passenger count, luggage, pickup time, or special request"
        />
      </label>

      {submittedUrl ? (
        <div
          role="status"
          className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
            <div className="space-y-2">
              <p className="font-semibold">WhatsApp enquiry prepared</p>
              <p className="text-xs leading-5 text-emerald-800">
                If WhatsApp did not open automatically, use the button below to send your trip details.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  Open WhatsApp again
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-4 py-1.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                >
                  <RotateCcw size={13} />
                  Reset form
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-60"
      >
        Send enquiry on WhatsApp
      </button>
    </form>
  );
}

function LeadFormFallback() {
  return (
    <div className="card p-6 sm:p-8" aria-busy="true">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-12 rounded-2xl bg-slate-100" />
        <div className="h-12 rounded-2xl bg-slate-100" />
        <div className="h-12 rounded-2xl bg-slate-100" />
        <div className="h-12 rounded-2xl bg-slate-100" />
      </div>
      <div className="mt-5 h-12 rounded-2xl bg-slate-100" />
      <div className="mt-5 h-12 rounded-2xl bg-slate-100" />
      <div className="mt-5 h-24 rounded-2xl bg-slate-100" />
      <div className="mt-6 h-12 rounded-full bg-slate-200" />
    </div>
  );
}

export function LeadForm() {
  return (
    <Suspense fallback={<LeadFormFallback />}>
      <LeadFormInner />
    </Suspense>
  );
}
