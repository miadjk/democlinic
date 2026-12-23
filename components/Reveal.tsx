'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Gentle fade-up the first time an element scrolls into view.
 * Content is visible by default and is never hidden in advance: the animation only plays
 * on entry, so if JavaScript, the observer, or the animation fails, nothing stays blank.
 */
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
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already seen

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Skip it when a jump lands past the entry point, so visible content doesn't blink.
      if (entry.boundingClientRect.top < window.innerHeight * 0.6) return;
      el.style.animationDelay = `${delay}ms`;
      el.classList.add('fade-up');
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
