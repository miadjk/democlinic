import { ShieldCheck } from 'lucide-react';
import { HMOS } from '@/lib/site';
import Reveal from './Reveal';
import { Pill } from './ui';

export default function Hmo() {
  return (
    <section id="hmo" aria-labelledby="hmo-title" className="section bg-surface">
      <Reveal className="container-page text-center">
        <Pill>Accepted HMOs &amp; Insurance</Pill>
        <h2 id="hmo-title" className="h2 mt-4">
          We work with your HMO
        </h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-muted">
          Bring your HMO card and a valid ID on your visit. Coverage depends on your plan.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {HMOS.map((name) => (
            <li
              key={name}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-sage bg-background px-5 font-medium"
            >
              <ShieldCheck size={20} className="text-primary" aria-hidden />
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
