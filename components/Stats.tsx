import { BedDouble, Smile, Stethoscope, Users } from 'lucide-react';
import CountUp from './CountUp';
import { IconCircle } from './ui';

const stats = [
  { value: 40, suffix: '+', label: 'Clinic Beds', icon: BedDouble },
  { value: 20, suffix: 'K+', label: 'Patients Served', icon: Users },
  { value: 99, suffix: '%', label: 'Satisfaction Rate', icon: Smile },
  { value: 50, suffix: '+', label: 'Expert Doctors', icon: Stethoscope },
];

export default function Stats() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="border-y border-sage bg-mint">
      <h2 id="stats-title" className="sr-only">
        Our clinic in numbers
      </h2>
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 lg:grid-cols-4">
        {stats.map(({ value, suffix, label, icon }) => (
          <li
            key={label}
            className="flex flex-col items-start gap-3 border-[#B4D3C4] px-5 py-6 odd:border-r sm:flex-row sm:items-center sm:gap-4 sm:px-8 sm:py-8 lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <IconCircle icon={icon} className="bg-surface" />
            <div>
              <p className="font-heading text-[2rem] font-bold leading-none tracking-tight lg:text-[2.25rem]">
                <CountUp value={value} suffix={suffix} />
              </p>
              <p className="mt-1.5 leading-snug text-muted">{label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
