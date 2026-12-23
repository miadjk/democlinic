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
    <section id="stats" aria-labelledby="stats-title" className="bg-surface pb-16 md:pb-20 lg:pb-24">
      <div className="container-page">
        <h2 id="stats-title" className="sr-only">
          Our clinic in numbers
        </h2>
        <ul className="grid grid-cols-2 gap-y-10 rounded-panel bg-mint py-9 md:grid-cols-4 md:py-11">
          {stats.map(({ value, suffix, label, icon }) => (
            <li
              key={label}
              className="flex flex-col items-center border-[#B4D3C4] px-3 text-center odd:border-r md:border-r md:last:border-r-0"
            >
              <IconCircle icon={icon} className="bg-surface" />
              <p className="mt-4 font-heading text-[2.25rem] font-bold leading-none tracking-tight lg:text-5xl">
                <CountUp value={value} suffix={suffix} />
              </p>
              <p className="mt-2 text-muted">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
