import { ArrowUpRight, Brain, Heart, Stethoscope, Wind } from 'lucide-react';
import Reveal from './Reveal';
import { IconCircle, SectionHeader } from './ui';

const services = [
  { title: 'Neurology', text: 'Expert care for your brain and nervous system.', icon: Brain, tint: 'bg-mint' },
  { title: 'Cardiology', text: 'Keep your heart healthy and strong.', icon: Heart, tint: 'bg-tint-blue' },
  { title: 'Pulmonology', text: 'Breathe easier, live better.', icon: Wind, tint: 'bg-tint-green' },
  { title: 'General Medicine', text: 'Complete care for you and your family.', icon: Stethoscope, tint: 'bg-tint-warm' },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section border-t border-sage">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="services-title"
            pill="Our Services"
            title="Specialized care for you and your family"
          >
            <p>
              From routine check-ups to specialist consultations, find the care you need in one
              calm, friendly place.
            </p>
          </SectionHeader>
        </Reveal>

        <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-4 lg:mt-10 lg:grid-cols-4">
          {services.map(({ title, text, icon, tint }, i) => (
            <li key={title}>
              <Reveal delay={i * 70} className="h-full">
                <div
                  className={`group relative grid h-full grid-cols-[auto_1fr_auto] items-center gap-4 border border-sage p-4 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lift md:p-6 lg:grid-cols-[1fr_auto] lg:content-between lg:items-start lg:gap-y-14 ${tint}`}
                >
                  <IconCircle icon={icon} large className="bg-surface" />
                  <div className="lg:order-last lg:col-span-2 lg:min-h-[5.5rem]">
                    <h3 className="text-lg leading-snug md:text-xl">
                      {/* The link covers the whole card. */}
                      <a href="#book" className="after:absolute after:inset-0">
                        {title}
                        <span className="sr-only"> – see schedules and book</span>
                      </a>
                    </h3>
                    <p className="mt-1 leading-normal text-muted">{text}</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-hover">
                    <ArrowUpRight size={19} aria-hidden />
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
