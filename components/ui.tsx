import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Leaf } from 'lucide-react';
import type { ReactNode } from 'react';
import { CLINIC } from '@/lib/site';

export function Logo() {
  return (
    <a
      href="#home"
      className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-lg font-heading text-lg font-bold tracking-tight text-ink"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-white">
        <Leaf size={20} aria-hidden />
      </span>
      {CLINIC.name}
    </a>
  );
}

export function Pill({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-sage bg-surface px-4 py-1.5 text-[15px] font-medium leading-6 text-primary">
      {Icon && <Icon size={17} aria-hidden />}
      {children}
    </p>
  );
}

/** Shared section heading: label and title on the left, short text or a button on the right. */
export function SectionHeader({
  id,
  pill,
  title,
  children,
}: {
  id: string;
  pill: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
      <div>
        <Pill>{pill}</Pill>
        <h2 id={id} className="h2 mt-4 max-w-[38rem]">
          {title}
        </h2>
      </div>
      {children && <div className="max-w-[34rem] text-muted lg:justify-self-end">{children}</div>}
    </div>
  );
}

export function IconCircle({
  icon: Icon,
  className = 'bg-mint',
  large = false,
}: {
  icon: LucideIcon;
  className?: string;
  large?: boolean;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full text-primary ${large ? 'h-14 w-14' : 'h-12 w-12'} ${className}`}
    >
      <Icon size={22} strokeWidth={1.9} aria-hidden />
    </span>
  );
}

export const buttonBase =
  'group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-base font-medium transition-colors duration-200';

export const buttonVariants = {
  solid: 'bg-primary text-white hover:bg-primary-hover',
  outline: 'border border-primary bg-surface text-primary hover:bg-primary hover:text-white',
  white: 'bg-white text-primary hover:bg-mint',
};

export function ButtonLink({
  href,
  children,
  variant = 'solid',
  arrow = true,
  className = '',
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonVariants;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a href={href} onClick={onClick} className={`${buttonBase} ${buttonVariants[variant]} ${className}`}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

export function Arrow() {
  return (
    <ArrowRight
      size={18}
      aria-hidden
      className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
    />
  );
}

/** Quieter text link with an icon, used beside a solid button. */
export function IconLink({
  href,
  icon: Icon,
  children,
  className = '',
}: {
  href: string;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-4 py-2 font-medium text-ink transition-colors duration-200 hover:bg-mint hover:text-primary ${className}`}
    >
      <Icon size={24} strokeWidth={1.8} className="shrink-0 text-primary" aria-hidden />
      {children}
    </a>
  );
}
