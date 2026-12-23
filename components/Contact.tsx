import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC, HOURS } from '@/lib/site';
import { DemoButton } from './DemoDialog';
import Reveal from './Reveal';
import { buttonBase, buttonVariants, IconCircle, SectionHeader } from './ui';

const rows = [
  { label: 'Address', value: CLINIC.address, icon: MapPin, action: false },
  { label: 'Phone', value: CLINIC.phone, icon: Phone, action: true },
  { label: 'Email', value: CLINIC.email, icon: Mail, action: true },
];

// Mati City proper, Davao Oriental: 6.9522° N, 126.2173° E
const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=126.1873%2C6.9282%2C126.2473%2C6.9762&layer=mapnik&marker=6.9522%2C126.2173';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section border-t border-sage bg-surface"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeader id="contact-title" pill="Contact &amp; Location" title="Visit us">
            <DemoButton className={`${buttonBase} ${buttonVariants.solid} w-full sm:w-auto`}>
              <Phone size={18} aria-hidden />
              Call the Clinic
            </DemoButton>
          </SectionHeader>
        </Reveal>

        <div className="mt-8 grid border border-sage lg:mt-10 lg:grid-cols-[440px_1fr]">
          <div className="divide-y divide-sage">
            <ul className="space-y-5 p-5 sm:p-7">
              {rows.map(({ label, value, icon, action }) => (
                <li key={label} className="flex items-start gap-4">
                  <IconCircle icon={icon} />
                  <div className="min-w-0">
                    <p className="font-heading font-bold">{label}</p>
                    {action ? (
                      <DemoButton className="-my-2 min-h-[44px] text-left text-muted underline decoration-sage underline-offset-4 [overflow-wrap:anywhere] hover:text-primary hover:decoration-primary">
                        {value}
                      </DemoButton>
                    ) : (
                      <p className="text-muted">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="bg-mint p-5 sm:p-7">
              <h3 className="flex items-center gap-2.5 text-lg">
                <Clock size={20} className="text-primary" aria-hidden />
                Clinic hours
              </h3>
              <dl className="mt-3 divide-y divide-[#B4D3C4]">
                {HOURS.map(({ day, time }) => (
                  <div key={day} className="flex flex-wrap justify-between gap-x-3 py-2.5 last:pb-0">
                    <dt className="text-muted">{day}</dt>
                    <dd className="font-medium">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <iframe
            title="Map of Mati City, Davao Oriental on OpenStreetMap"
            src={MAP_SRC}
            loading="lazy"
            className="block h-[320px] w-full border-t border-sage bg-mint md:h-[400px] lg:h-full lg:border-l lg:border-t-0"
          />
        </div>
      </div>
    </section>
  );
}
