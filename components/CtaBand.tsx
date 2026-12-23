import { Leaf } from 'lucide-react';
import Reveal from './Reveal';
import { ButtonLink } from './ui';

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="py-14 md:py-16">
      <Reveal className="container-page">
        <div className="on-dark flex flex-col items-start gap-6 rounded-panel bg-primary p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:gap-8 lg:px-12 lg:py-11">
          <div className="flex items-center gap-4 lg:shrink-0">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15">
              <Leaf size={23} aria-hidden />
            </span>
            <h2 id="cta-title" className="text-2xl leading-tight lg:max-w-[11rem]">
              Your Health, Our Mission
            </h2>
          </div>
          <div aria-hidden className="h-px w-full bg-white/30 lg:h-16 lg:w-px lg:shrink-0" />
          <p className="max-w-[34rem] lg:flex-1 lg:text-lg lg:leading-[1.6]">
            Take the first step towards a healthier you. Book your appointment today.
          </p>
          <ButtonLink href="#book" variant="white" className="w-full sm:w-auto lg:shrink-0">
            Book Appointment
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
