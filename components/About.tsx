import { Building2, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { asset } from '@/lib/site';
import Reveal from './Reveal';
import { ButtonLink, IconLink, Pill } from './ui';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-surface">
      <Reveal className="container-page">
        <div className="grid border border-sage lg:grid-cols-2">
          <div className="relative min-h-[260px] sm:min-h-[380px] lg:min-h-[500px]">
            <Image
              src={asset('/images/clinic-reception.jpg')}
              alt="Bright, clean clinic reception area with a curved white front desk"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 568px, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 flex max-w-[300px] items-center gap-3 bg-primary p-4 pr-6 text-white">
              <Building2 size={26} strokeWidth={1.8} className="shrink-0" aria-hidden />
              <p className="font-heading font-bold leading-snug">
                Modern Facilities &amp; Advanced Technology
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-center p-6 sm:p-10 lg:p-14">
            <Pill>About Us</Pill>
            <h2 id="about-title" className="h2 mt-4">
              Modern Care for a <span className="text-primary">Healthier Future</span>
            </h2>
            <p className="mt-5 text-muted">
              Cho Family Clinic puts patients first. Our experienced specialists use modern
              equipment to diagnose early, explain clearly, and create a care plan that fits your
              life.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="#services">Learn More</ButtonLink>
              <IconLink href="#why-us" icon={ShieldCheck}>
                Why Choose Us
              </IconLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
