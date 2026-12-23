import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC } from '@/lib/site';
import Reveal from './Reveal';
import { ButtonLink, IconCircle, Pill } from './ui';

const rows = [
  { label: 'Address', value: CLINIC.address, icon: MapPin },
  { label: 'Phone', value: CLINIC.phone, icon: Phone },
  { label: 'Email', value: CLINIC.email, icon: Mail },
];

const hours = [
  { day: 'Monday–Friday', time: '8:00 AM–5:00 PM' },
  { day: 'Saturday', time: '8:00 AM–12:00 NN' },
  { day: 'Sunday & Holidays', time: 'Closed' },
];

// Mati City proper, Davao Oriental: 6.9522° N, 126.2173° E
const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=126.1873%2C6.9282%2C126.2473%2C6.9762&layer=mapnik&marker=6.9522%2C126.2173';

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Pill>Contact &amp; Location</Pill>
          <h2 id="contact-title" className="h2 mt-4">
            Visit us
          </h2>
          <ul className="mt-7 space-y-5">
            {rows.map(({ label, value, icon }) => (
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
            Call the Clinic
          </ButtonLink>

          <div className="mt-8 rounded-card border border-sage bg-background p-5 sm:p-6">
            <h3 className="flex items-center gap-2.5 text-lg">
              <Clock size={20} className="text-primary" aria-hidden />
              Clinic hours
            </h3>
            <dl className="mt-3 divide-y divide-sage">
              {hours.map(({ day, time }) => (
                <div key={day} className="flex flex-wrap justify-between gap-x-4 py-2.5 last:pb-0">
                  <dt className="text-muted">{day}</dt>
                  <dd className="font-medium">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <iframe
          title="Map of Mati City, Davao Oriental on OpenStreetMap"
          src={MAP_SRC}
          loading="lazy"
          className="h-[340px] w-full rounded-panel border border-sage bg-mint md:h-[420px] lg:h-full lg:min-h-[520px]"
        />
      </div>
    </section>
  );
}
