import { CalendarDays, Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC, DOCTORS, HOURS } from '@/lib/site';
import Reveal from './Reveal';
import { ButtonLink, IconCircle, Pill } from './ui';

const contacts = [
  { label: 'Phone', value: CLINIC.phone, icon: Phone },
  { label: 'Email', value: CLINIC.email, icon: Mail },
  { label: 'Visit', value: CLINIC.address, icon: MapPin },
];

export default function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <Reveal>
          <Pill>Book an Appointment</Pill>
          <h2 id="book-title" className="h2 mt-4">
            Schedule your visit in minutes
          </h2>
          <p className="mt-5 max-w-[36rem] text-muted">
            Check your doctor&apos;s schedule, then call, email, or visit us to secure your
            appointment.
          </p>

          <ul className="mt-8 space-y-5">
            {contacts.map(({ label, value, icon }) => (
              <li key={label} className="flex items-start gap-4">
                <IconCircle icon={icon} />
                <div className="min-w-0">
                  <p className="font-heading font-bold">{label}</p>
                  <p className="text-muted [overflow-wrap:anywhere]">{value}</p>
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink href={CLINIC.phoneHref} arrow={false} className="mt-7 w-full sm:w-auto">
            <Phone size={18} aria-hidden />
            Call to Book
          </ButtonLink>
        </Reveal>

        <Reveal className="rounded-panel border border-sage bg-surface p-5 shadow-soft sm:p-8">
          <h3 className="flex items-center gap-2.5 text-xl">
            <CalendarDays size={22} className="shrink-0 text-primary" aria-hidden />
            Doctor schedules
          </h3>
          <ul className="mt-3 divide-y divide-sage">
            {DOCTORS.map(({ name, specialty, days, hours }) => (
              <li
                key={name}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="font-heading font-bold">{name}</p>
                  <p className="font-medium text-primary">{specialty}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-medium">{days}</p>
                  <p className="text-muted">{hours}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-3 rounded-card bg-mint p-5">
            <h3 className="flex items-center gap-2.5 text-lg">
              <Clock size={20} className="shrink-0 text-primary" aria-hidden />
              Clinic hours
            </h3>
            <dl className="mt-3 space-y-2.5 sm:space-y-1.5">
              {HOURS.map(({ day, time }) => (
                <div key={day} className="flex flex-col sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-muted">{day}</dt>
                  <dd className="font-medium">{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-5 flex items-start gap-3 text-muted">
            <Info size={20} className="mt-[3px] shrink-0 text-primary" aria-hidden />
            Demo only: schedules and contact details are samples. For emergencies, go to the nearest
            hospital or call 911.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
