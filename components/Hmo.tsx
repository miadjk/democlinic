import { ShieldCheck } from 'lucide-react';
import { HMOS } from '@/lib/site';
import Reveal from './Reveal';
import { Pill } from './ui';

export default function Hmo() {
  return (
    <section
      id="hmo"
      aria-labelledby="hmo-title"
      className="section border-t border-sage bg-surface"
    >
      <Reveal className="container-page text-center">
        <Pill>Accepted HMOs &amp; Insurance</Pill>
        <h2 id="hmo-title" className="h2 mt-4">
          We work with your HMO
        </h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-muted">
          Bring your HMO card and a valid ID on your visit. Coverage depends on your plan.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-px border border-sage bg-sage md:grid-cols-5">
          {HMOS.map((name) => (
            <li
              key={name}
              className="flex min-h-[68px] items-center justify-center gap-2.5 bg-surface px-3 font-medium last:col-span-2 md:min-h-[84px] md:last:col-span-1"
            >
              <ShieldCheck size={20} className="shrink-0 text-primary" aria-hidden />
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
