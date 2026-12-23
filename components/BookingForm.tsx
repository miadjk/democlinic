'use client';

import { CircleAlert, CircleCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { DOCTORS } from '@/lib/site';
import PrivacyPolicy from './PrivacyPolicy';
import { Arrow, buttonBase } from './ui';

type Errors = Record<string, string>;

/** Today's date in the visitor's own time zone, as YYYY-MM-DD. */
function today() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const get = (name: string) => String(data.get(name) ?? '').trim();

  if (!get('name')) errors.name = 'Please enter your full name.';

  const phone = get('phone');
  const digits = phone.replace(/\D/g, '').length;
  if (!phone) errors.phone = 'Please enter your phone number.';
  else if (!/^[\d\s()+.-]+$/.test(phone) || digits < 7 || digits > 15)
    errors.phone = 'Please enter a valid phone number.';

  const email = get('email');
  if (!email) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Please enter a valid email, like name@example.com.';

  if (!get('doctor')) errors.doctor = 'Please choose a doctor.';

  const date = get('date');
  if (!date) errors.date = 'Please choose a date.';
  else if (date < today()) errors.date = 'Please choose today or a later date.';
  else if (new Date(`${date}T00:00:00`).getDay() === 0)
    errors.date = 'We’re closed on Sundays. Please pick another day.';

  if (!get('time')) errors.time = 'Please choose a time.';
  if (!data.get('consent')) errors.consent = 'Please agree to the Privacy Policy to continue.';

  return errors;
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-danger">
      <CircleAlert size={18} className="mt-1 shrink-0" aria-hidden />
      {children}
    </p>
  );
}

function Field({
  name,
  label,
  error,
  optional,
  className = '',
  children,
}: {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={name} className="mb-1.5 block font-medium">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </div>
  );
}

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>();

  // Set after mount: the page is pre-built, so "today" must come from the visitor.
  useEffect(() => setMinDate(today()), []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setSent(false);
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Demo only: nothing is sent or stored.
    form.reset();
    setSent(true);
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    setSent(false);
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  };

  const props = (name: string) => ({
    id: name,
    name,
    className: 'field',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    // method="dialog" makes a submit before hydration a no-op, so data never reaches the URL.
    <form
      method="dialog"
      noValidate
      onSubmit={onSubmit}
      onChange={onChange}
      aria-labelledby="book-title"
      className="rounded-panel border border-sage bg-surface p-5 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="name" label="Full name" error={errors.name}>
          <input {...props('name')} type="text" autoComplete="name" required />
        </Field>
        <Field name="phone" label="Phone number" error={errors.phone}>
          <input {...props('phone')} type="tel" autoComplete="tel" required />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input {...props('email')} type="email" autoComplete="email" required />
        </Field>
        <Field name="doctor" label="Preferred doctor" error={errors.doctor}>
          <select {...props('doctor')} className="field select" defaultValue="" required>
            <option value="" disabled>
              Choose a doctor
            </option>
            {DOCTORS.map(({ name, specialty }) => (
              <option key={name} value={name}>
                {name} – {specialty}
              </option>
            ))}
          </select>
        </Field>
        <Field name="date" label="Preferred date" error={errors.date}>
          <input {...props('date')} type="date" min={minDate} required />
        </Field>
        <Field name="time" label="Preferred time" error={errors.time}>
          <input {...props('time')} type="time" required />
        </Field>
        <Field name="reason" label="Reason for visit" optional className="md:col-span-2">
          <textarea {...props('reason')} rows={3} />
        </Field>
      </div>

      <div className="mt-5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-0.5 h-6 w-6 shrink-0 accent-primary"
          />
          <div>
            <label htmlFor="consent">I agree to the clinic&apos;s </label>
            <PrivacyPolicy />
            <label htmlFor="consent">
              {' '}
              and the processing of my personal data in line with the Data Privacy Act of 2012.
            </label>
          </div>
        </div>
        <ErrorText id="consent-error">{errors.consent}</ErrorText>
      </div>

      <button
        type="submit"
        className={`${buttonBase} mt-6 min-h-[52px] w-full bg-primary text-white hover:bg-primary-hover`}
      >
        Request Appointment
        <Arrow />
      </button>

      <div role="status">
        {sent && (
          <p className="mt-4 flex items-start gap-3 rounded-card border border-sage bg-mint p-4 font-medium text-primary">
            <CircleCheck size={21} className="mt-[3px] shrink-0" aria-hidden />
            Thanks! This is a demo, so no request was sent.
          </p>
        )}
      </div>
    </form>
  );
}
