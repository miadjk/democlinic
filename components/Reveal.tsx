'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Gentle fade-up the first time an element scrolls into view. */
export default function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on screen (or scrolled past): leave it alone, so nothing flashes.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add('reveal-pending');
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal when an anchor jump has carried the reader past it.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('reveal-in');
        el.classList.remove('reveal-pending');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove('reveal-pending');
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
