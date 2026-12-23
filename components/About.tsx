import { Building2 } from 'lucide-react';
import Image from 'next/image';
import { asset } from '@/lib/site';
import Reveal from './Reveal';
import { ButtonLink, IconCircle, Pill, PlayLink } from './ui';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-surface">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative pb-8">
          <Image
            src={asset('/images/clinic-reception.jpg')}
            alt="Bright, clean clinic reception area with a curved white front desk"
            width={1184}
            height={947}
            className="aspect-[5/4] w-full rounded-panel object-cover"
          />
          <div className="absolute bottom-0 left-4 right-4 flex items-center gap-3 rounded-card border border-sage bg-surface p-3 pr-5 shadow-lift sm:left-8 sm:right-auto sm:max-w-[290px]">
            <IconCircle icon={Building2} />
            <p className="font-heading font-bold leading-snug">
              Modern Facilities &amp; Advanced Technology
            </p>
          </div>
        </Reveal>

        <Reveal>
          <Pill>About Us</Pill>
          <h2 id="about-title" className="h2 mt-4">
            Modern Care for a <span className="text-primary">Healthier Future</span>
          </h2>
          <p className="mt-5 max-w-[36rem] text-muted md:text-lg md:leading-[1.65]">
            Mati City Medical Clinic puts patients first. Our experienced specialists use modern
            equipment to diagnose early, explain clearly, and create a care plan that fits your life.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#why-us">Learn More</ButtonLink>
            <PlayLink href="#stats">Our Story · Watch Video</PlayLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
