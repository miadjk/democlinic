import { CalendarDays, HeartPulse, ShieldCheck, Users } from 'lucide-react';
import { DOCTORS, HMOS, SERVICES, WEEK } from '@/lib/site';
import { IconCircle } from './ui';

// Counted from the page's own content, so these always match what is shown.
const stats = [
  { value: SERVICES.length, label: 'Services', icon: HeartPulse },
  { value: DOCTORS.length, label: 'Sample Doctors', icon: Users },
  { value: WEEK.length, label: 'Days Open a Week', icon: CalendarDays },
  { value: HMOS.length, label: 'Sample HMOs', icon: ShieldCheck },
];

export default function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="border-y border-sage bg-mint">
      <h2 id="stats-title" className="sr-only">
        Our clinic at a glance
      </h2>
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 lg:grid-cols-4">
        {stats.map(({ value, label, icon }) => (
          <li
            key={label}
            className="flex flex-col items-start gap-3 border-[#B4D3C4] px-5 py-6 odd:border-r sm:flex-row sm:items-center sm:gap-4 sm:px-8 sm:py-8 lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <IconCircle icon={icon} className="bg-surface" />
            <div>
              <p className="font-heading text-[2rem] font-bold leading-none tracking-tight lg:text-[2.25rem]">
                {value}
              </p>
              <p className="mt-1.5 leading-snug text-muted">{label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
