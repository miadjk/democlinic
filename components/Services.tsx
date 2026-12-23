import { ArrowUpRight, Brain, Heart, Stethoscope, Wind } from 'lucide-react';
import Reveal from './Reveal';
import { IconCircle, Pill } from './ui';

const services = [
  { title: 'Neurology', text: 'Expert care for your brain and nervous system.', icon: Brain, tint: 'bg-mint' },
  { title: 'Cardiology', text: 'Keep your heart healthy and strong.', icon: Heart, tint: 'bg-tint-blue' },
  { title: 'Pulmonology', text: 'Breathe easier, live better.', icon: Wind, tint: 'bg-tint-green' },
  { title: 'General Medicine', text: 'Complete care for you and your family.', icon: Stethoscope, tint: 'bg-tint-warm' },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-page">
        <Reveal className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Pill>Our Services</Pill>
            <h2 id="services-title" className="h2 mt-4 max-w-[36rem]">
              Specialized care for you and your family
            </h2>
          </div>
          <p className="max-w-[34rem] text-muted">
            From routine check-ups to specialist consultations, find the care you need in one calm,
            friendly place.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {services.map(({ title, text, icon, tint }, i) => (
            <li key={title}>
              <Reveal delay={i * 70} className="h-full">
                <div
                  className={`group relative flex h-full flex-col rounded-panel border border-sage p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift lg:min-h-[270px] ${tint}`}
                >
                  <div className="flex items-start justify-between">
                    <IconCircle icon={icon} large className="bg-surface" />
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-hover">
                      <ArrowUpRight size={19} aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl lg:mt-auto lg:pt-10">
                    {/* The link covers the whole card. */}
                    <a href="#book" className="after:absolute after:inset-0 after:rounded-panel">
                      {title}
                      <span className="sr-only"> – book an appointment</span>
                    </a>
                  </h3>
                  <p className="mt-2 text-muted lg:min-h-[3.3em]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
