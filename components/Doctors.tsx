'use client';

import { CalendarDays } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { asset, DOCTORS } from '@/lib/site';
import Reveal from './Reveal';
import { ButtonLink, Pill } from './ui';

export default function Doctors() {
  const listRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const [swipeable, setSwipeable] = useState(false);

  // Below the md breakpoint the list scrolls sideways, so it needs to be keyboard focusable.
  useEffect(() => {
    const query = window.matchMedia('(max-width: 767.98px)');
    const update = () => setSwipeable(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    if (max > 0) setCurrent(Math.round((list.scrollLeft / max) * (DOCTORS.length - 1)));
  };

  const goTo = (index: number) => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      left: (max * index) / (DOCTORS.length - 1),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="doctors" aria-labelledby="doctors-title" className="section bg-mint">
      <div className="container-page">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-sage bg-surface px-4 py-1.5 text-[15px] font-medium leading-6 text-primary">
              Our Doctors
            </p>
            <h2 id="doctors-title" className="h2 mt-4">
              Meet our specialists
            </h2>
          </div>
          <ButtonLink href="#book" variant="outline">
            View All Doctors
          </ButtonLink>
        </div>

        <Reveal className="mt-10">
          <ul
            ref={listRef}
            onScroll={onScroll}
            tabIndex={swipeable ? 0 : undefined}
            aria-label="Our doctors"
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:p-0 lg:gap-6"
          >
            {DOCTORS.map((doctor) => (
              <li
                key={doctor.name}
                className="w-[82%] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-panel border border-sage bg-surface shadow-soft transition duration-300 hover:shadow-lift md:w-auto md:max-w-none md:hover:-translate-y-1"
              >
                <Image
                  src={asset(doctor.image)}
                  alt={doctor.alt}
                  width={800}
                  height={880}
                  className="aspect-[10/11] w-full object-cover"
                />
                <div className="p-5 lg:p-6">
                  <h3 className="text-xl md:text-lg lg:text-xl">{doctor.name}</h3>
                  <p className="mt-1 font-medium text-primary">{doctor.specialty}</p>
                  <p className="mt-4 flex items-start gap-2.5 border-t border-sage pt-4 text-muted">
                    <CalendarDays size={20} className="mt-[3px] shrink-0 text-primary" aria-hidden />
                    <span>
                      {doctor.days} · <span className="whitespace-nowrap">{doctor.hours}</span>
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-1 flex justify-center md:hidden">
            {DOCTORS.map((doctor, i) => (
              <button
                key={doctor.name}
                type="button"
                aria-label={`Show ${doctor.name}`}
                aria-current={current === i ? 'true' : undefined}
                onClick={() => goTo(i)}
                className="grid h-11 w-11 place-items-center rounded-full"
              >
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    current === i ? 'w-6 bg-primary' : 'w-2.5 bg-[#7FA593]'
                  }`}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
