'use client';

import { ExternalLink, Mail, X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { buttonBase, buttonVariants } from './ui';

const OPEN_EVENT = 'open-demo-dialog';

/** Any phone, email, or booking action on the site: opens the shared demo popup. */
export function DemoButton({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) =>
        window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: event.currentTarget }))
      }
      className={className}
    >
      {children}
    </button>
  );
}

/** Rendered once per page. The native dialog keeps focus inside and closes on Escape. */
export default function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const open = (event: Event) => {
      trigger.current = (event as CustomEvent<HTMLElement>).detail;
      if (!ref.current?.open) ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="demo-dialog-title"
      aria-describedby="demo-dialog-text"
      // Set by hand because Safari does not focus buttons when they are clicked.
      onClose={() => trigger.current?.focus({ preventScroll: true })}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto w-[calc(100%-2.5rem)] max-w-[640px] bg-surface p-0 text-left text-ink shadow-lift backdrop:bg-ink/50"
    >
      <div className="border-t-4 border-primary p-6 sm:p-8">
        <h2 id="demo-dialog-title" className="text-2xl leading-tight">
          This is a demo website
        </h2>
        <p id="demo-dialog-text" className="mt-3 text-muted">
          This clinic is a concept, so appointments are not available. Want a website like this for
          your clinic? Let&apos;s talk.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="mailto:atibagos.camille10@gmail.com?subject=Clinic%20website%20inquiry"
            className={`${buttonBase} ${buttonVariants.solid}`}
          >
            <Mail size={18} aria-hidden />
            Contact Camille
          </a>
          <a
            href="https://who-is-cho.vercel.app/"
            target="_blank"
            rel="noopener"
            className={`${buttonBase} ${buttonVariants.outline}`}
          >
            View portfolio
            <ExternalLink size={17} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={close}
            className={`${buttonBase} text-ink hover:bg-mint hover:text-primary`}
          >
            <X size={18} aria-hidden />
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
