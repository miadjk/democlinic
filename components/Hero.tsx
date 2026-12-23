import { HeartPulse, ShieldCheck, Star, Users, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { asset } from '@/lib/site';
import { ButtonLink, IconCircle, Pill, PlayLink } from './ui';

function FloatingCard({
  icon,
  title,
  text,
  className,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  className: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-3 rounded-card border border-sage bg-surface p-2.5 pr-4 shadow-lift sm:p-3 sm:pr-5 ${className}`}
    >
      <IconCircle icon={icon} />
      <p className="leading-snug">
        <span className="block font-heading font-bold">{title}</span>
        <span className="block text-[15px] text-muted">{text}</span>
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="container-page grid items-center gap-12 pb-16 sm:gap-20 pt-10 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div>
          <Pill icon={HeartPulse}>Better Health, Brighter Tomorrow</Pill>
          <h1
            id="hero-title"
            className="mt-5 text-[2.5rem] leading-[1.1] sm:text-5xl md:text-[3.5rem] xl:text-[4rem] xl:leading-[1.06]"
          >
            Advanced Care for a <span className="text-primary">Healthier</span> You
          </h1>
          <p className="mt-5 max-w-[34rem] text-muted md:text-lg md:leading-[1.65]">
            At Mati City Medical Clinic, we combine modern technology with caring doctors to give you
            treatment that fits your needs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#services" className="w-full sm:w-auto">
              Explore Our Services
            </ButtonLink>
            <PlayLink href="#about" className="w-full sm:w-auto">
              Watch Video
            </PlayLink>
          </div>
          <p className="mt-6 flex items-start gap-2 text-muted">
            <Star size={20} className="mt-[3px] shrink-0 fill-primary text-primary" aria-hidden />
            4.9 average rating from our patients (demo)
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <p className="relative z-10 mb-7 -rotate-3 text-center font-hand text-[2rem] font-bold leading-none text-primary sm:absolute sm:right-1 sm:top-2 sm:mb-0 sm:w-[6rem] sm:rotate-6 sm:text-left sm:text-[2rem]">
            Your Health, Our Priority
          </p>
          <div className="relative flex justify-center sm:justify-start sm:pl-[7%]">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 aspect-square w-[118%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint sm:w-full"
            />
            <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-[50%_50%_28px_28px/40%_40%_28px_28px] sm:w-[68%]">
              <Image
                src={asset('/images/hero-doctor.jpg')}
                alt="Smiling female doctor in a white coat standing outdoors among green trees"
                fill
                priority
                sizes="(min-width: 1024px) 390px, 78vw"
                className="object-cover"
              />
            </div>
            <FloatingCard
              icon={ShieldCheck}
              title="25+ Years"
              text="Trusted Healthcare"
              className="bottom-[30%] left-0 sm:bottom-[30%]"
            />
            <FloatingCard
              icon={Users}
              title="50+"
              text="Expert Doctors"
              className="-bottom-[2%] right-0 sm:bottom-[8%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
