'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Reveal from './Reveal';
import { Pill } from './ui';

const items = [
  {
    q: 'What should I bring to my appointment?',
    a: 'Bring a valid ID, your HMO card if you have one, a list of your current medicines, and any previous lab results.',
  },
  {
    q: 'Do you accept walk-ins?',
    a: 'Yes, but patients with appointments are served first. Booking ahead saves you time.',
  },
  {
    q: 'Which HMOs do you accept?',
    a: 'We accept Maxicare, Intellicare, Medicard, PhilHealth, and Cocolife. Please bring your card.',
  },
  {
    q: 'What are your clinic hours?',
    a: 'Monday to Friday, 8:00 AM–5:00 PM, and Saturday, 8:00 AM–12:00 NN. Closed on Sundays and holidays.',
  },
  {
    q: 'How do I reschedule my appointment?',
    a: 'Call or message us at least 24 hours before your schedule and we’ll find a new time for you.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section border-t border-sage">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <Reveal>
          <Pill>FAQ</Pill>
          <h2 id="faq-title" className="h2 mt-4">
            Questions before your visit?
          </h2>
          <p className="mt-4 max-w-[30rem] text-muted">
            Can&apos;t find your answer? Call us and our staff will be glad to help.
          </p>
        </Reveal>
        <Reveal className="divide-y divide-sage border border-sage bg-surface">
          {items.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div
                key={q}
                className={`border-l-4 transition-colors duration-200 ${
                  isOpen ? 'border-l-primary bg-mint' : 'border-l-transparent'
                }`}
              >
                <h3 className="tracking-normal">
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[17px] leading-snug hover:text-primary sm:px-6"
                  >
                    {q}
                    <ChevronDown
                      size={22}
                      aria-hidden
                      className={`shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-200 ${
                    isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                  }`}
                >
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-muted sm:px-6">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
